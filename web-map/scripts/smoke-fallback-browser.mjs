/** Real browser smoke test through the exact bundled WebView command protocol.
 * Requires puppeteer-core and @sparticuz/chromium in an external test directory
 * or set CHROMIUM_EXECUTABLE to your installed Chrome.
 */
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {strict as assert} from 'node:assert';
const deps=process.env.BROWSER_SMOKE_NODE_MODULES;
if(!deps)throw new Error('Set BROWSER_SMOKE_NODE_MODULES to the external node_modules parent');
const require=createRequire(resolve(deps,'package.json'));
const {default:puppeteer}=await import(require.resolve('puppeteer-core'));
const {default:chromium}=await import(require.resolve('@sparticuz/chromium'));
const dist=resolve(import.meta.dirname,'../dist-fallback');
let fixtureOnline=true,fixtureRequests=[];
const tilePNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAA9SURBVDhPzYy5EQAwCMPYf2lSR4FgOutOlZ8IUzJ7RziobGHx5wMLikYHDFQvGCqaHWxPWlisHOFgNd5xANVwIuy0okGvAAAAAElFTkSuQmCC','base64');
const server=createServer(async(req,res)=>{
  if(req.url.startsWith('/fixture/')){
    fixtureRequests.push(req.url);
    res.setHeader('Cache-Control','public, max-age=3600');
    if(!fixtureOnline){res.statusCode=503;res.end('offline');return;}
    if(req.url==='/fixture/ambient-style.json'){
      res.setHeader('Content-Type','application/json');
      res.end(JSON.stringify({version:8,sources:{raster:{type:'raster',tiles:['./ambient/{z}/{x}/{y}.png'],tileSize:512,minzoom:0,maxzoom:5}},layers:[{id:'ambient',type:'raster',source:'raster'}]}));return;
    }
    if(req.url==='/fixture/style.json'){
      res.setHeader('Content-Type','application/json');
      res.end(JSON.stringify({version:8,sources:{raster:{type:'raster',url:'./tilejson.json',tileSize:512}},layers:[{id:'raster',type:'raster',source:'raster'}]}));return;
    }
    if(req.url==='/fixture/tilejson.json'){
      res.setHeader('Content-Type','application/json');res.end(JSON.stringify({tilejson:'2.2.0',tiles:['./tiles/{z}/{x}/{y}.png'],minzoom:0,maxzoom:3}));return;
    }
    if(/^\/fixture\/(tiles|ambient)\/\d+\/\d+\/\d+\.png$/.test(req.url)){
      await new Promise(r=>setTimeout(r,150));res.setHeader('Content-Type','image/png');res.end(tilePNG);return;
    }
    res.statusCode=404;res.end('fixture not found');return;
  }
  try{
    const path=resolve(dist,'.'+new URL(req.url,'http://localhost').pathname);
    if(!path.startsWith(dist+'/'))throw Error('invalid path');
    const bytes=await readFile(path);
    res.setHeader('Content-Type',{'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css'}[extname(path)]??'application/octet-stream');
    res.end(bytes);
  }catch{res.statusCode=404;res.end('not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await puppeteer.launch({executablePath:process.env.CHROMIUM_EXECUTABLE??await chromium.executablePath(),args:chromium.args,headless:true});
try{
  const page=await browser.newPage();
  await page.setViewport({width:800,height:600,deviceScaleFactor:2});
  page.on('console',m=>{if(m.type()==='error')console.log('BROWSER',m.text())});
  page.on('pageerror',e=>console.log('PAGE_ERROR',e.message));
  const origin='http://127.0.0.1:'+server.address().port;
  await browser.defaultBrowserContext().overridePermissions(origin,['geolocation']);
  await page.setGeolocation({latitude:22.52,longitude:114.12,accuracy:5});
  await page.goto(origin+'/fallback.html',{waitUntil:'networkidle0'});
  await page.waitForFunction(()=>typeof window.__maplibreDrain==='function');
  let passed=0;let serial=0;
  const inbox=[];
  async function collect(predicate,timeout=8000){
    const deadline=Date.now()+timeout;
    while(Date.now()<deadline){
      inbox.push(...JSON.parse(await page.evaluate(()=>window.__maplibreDrain())));
      const i=inbox.findIndex(predicate);if(i>=0)return inbox.splice(i,1)[0];
      const fatal=inbox.find(x=>x.kind==='fatal');if(fatal)throw new Error('WebGL init failed: '+fatal.message);
      await new Promise(r=>setTimeout(r,60));
    }
    throw Error('Timed out: '+JSON.stringify(inbox.slice(-10)));
  }
  const invoke=async(command,args={})=>{
    const requestId=String(++serial);
    await page.evaluate((requestId,command,args)=>window.__maplibreDispatch(requestId,command,args,true),requestId,command,args);
    return (await collect(x=>x.kind==='result'&&x.requestId===requestId)).response;
  };
  async function check(command,args={},validate=()=>true){
    const result=await invoke(command,args);
    assert.equal(result.ok,true,command+': '+JSON.stringify(result));
    assert(validate(result.data),command+': '+JSON.stringify(result));
    passed++;
    return result.data;
  }
  await collect(x=>x.kind==='ready');
  await check('getBackend',{},d=>d==='web');
  const caps=await check('getCapabilities',{},d=>d.supported.length+d.unsupported.length===93);
  console.log('Capabilities',caps.supported.length,'supported;',caps.unsupported.length,'explicitly unsupported');
  assert.equal(caps.supported.length,93);
  const style={version:8,sources:{},layers:[{id:'background',type:'background',paint:{'background-color':'#f0f4f8'}}]};
  await check('setStyleObject',{style});
  await collect(x=>x.kind==='event'&&x.type==='styleload');
  await check('setCamera',{lng:114.1,lat:22.5,zoom:9});
  await check('getCamera',{},c=>Math.abs(c.zoom-9)<.1);
  await check('isStyleLoaded',{},d=>d===true);
  const feature={type:'Feature',id:'a',properties:{name:'Direct point'},geometry:{type:'Point',coordinates:[114.1,22.5]}};
  const data={type:'FeatureCollection',features:[feature]};
  await check('addSource',{id:'points',source:{type:'geojson',data}});
  await check('addLayer',{layer:{id:'dot',type:'circle',source:'points',paint:{'circle-radius':8,'circle-color':'#d35439'}}});
  await check('hasSource',{id:'points'},d=>d===true);
  await check('getSources',{},d=>d.includes('points'));
  await check('getLayers',{},d=>d.includes('dot'));
  await check('getLayer',{id:'dot'},d=>d.source==='points');
  await check('getSource',{id:'points'},d=>d.type==='geojson');
  await check('setPaintProperty',{id:'dot',name:'circle-color',value:'#2563eb'});
  await check('getPaintProperty',{id:'dot',name:'circle-color'},d=>d==='#2563eb');
  await check('setLayoutProperty',{id:'dot',name:'visibility',value:'visible'});
  await check('getLayoutProperty',{id:'dot',name:'visibility'},d=>d==='visible');
  await check('setFilter',{id:'dot',filter:['==',['geometry-type'],'Point']});
  await check('getFilter',{id:'dot'},d=>Array.isArray(d));
  await check('setLayerZoomRange',{id:'dot',minzoom:0,maxzoom:18});
  await check('setZoom',{value:9});
  await check('getZoom',{},d=>Math.abs(d-9)<.1);
  await check('setBearing',{value:0});
  await check('setPitch',{value:0});
  const point=await check('project',{lngLat:[114.1,22.5]},d=>Math.abs(d.x-800)<5&&Math.abs(d.y-600)<5);
  await check('unproject',{point:[point.x,point.y]},d=>Math.abs(d.longitude-114.1)<.001);
  // Rendering/source updates happen asynchronously; poll for real features.
  async function waitFeatures(command,args,expected){
    for(let i=0;i<20;i++){const r=await invoke(command,args);if(r.ok&&r.data.features.some(expected)){passed++;return r.data;}await new Promise(r=>setTimeout(r,125));}
    throw Error('No expected features: '+command);
  }
  await waitFeatures('querySourceFeatures',{id:'points'},f=>f.properties.name==='Direct point');
  await waitFeatures('queryRenderedFeatures',{point:[point.x,point.y],options:{layers:['dot']}},f=>f.properties.name==='Direct point');
  await check('queryRenderedFeaturesInBounds',{bounds:[[point.x-30,point.y-30],[point.x+30,point.y+30]],options:{layers:['dot']}},d=>d.features.length>0);
  await check('setFeatureState',{target:{source:'points',id:'a'},state:{selected:true}});
  await check('getFeatureState',{target:{source:'points',id:'a'}},d=>d.selected===true);
  await check('removeFeatureState',{target:{source:'points',id:'a'},key:'selected'});
  await check('resetFeatureStates',{id:'points'});
  await check('setGeoJSON',{id:'points',data:{...data,features:[{...feature,properties:{name:'Updated point'}}]}});
  await waitFeatures('queryRenderedFeatures',{point:[point.x,point.y],options:{layers:['dot']}},f=>f.properties.name==='Updated point');
  await check('setGestures',{options:{scroll:false,zoom:false,rotate:false,pitch:false,doubleTap:false}});
  await check('getGestures',{},d=>!d.scroll&&!d.zoom&&!d.rotate&&!d.doubleTap);
  await check('setGestures',{options:{scroll:true,zoom:true,rotate:true,pitch:true,doubleTap:true}});
  await check('setPadding',{padding:{left:20,right:20,top:10,bottom:10}});
  await check('getPadding',{},d=>d.left===20&&d.top===10);
  await check('setPadding',{padding:{}});
  await check('setCompassEnabled',{enabled:false});
  await check('isCompassEnabled',{},d=>d===false);
  const duplicate=await invoke('addSource',{id:'points',source:{type:'geojson',data}});
  assert.equal(duplicate.ok,false);passed++;
  const unavailable=await invoke('createOfflineRegion',{options:{}});
  assert.equal(unavailable.code,'INVALID_ARGUMENT');passed++;
  const invalid=await invoke('project',{lngLat:[114.1]});
  assert.equal(invalid.ok,false);passed++;
  await check('addImage',{id:'test-icon',base64:'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAA9SURBVDhPzYy5EQAwCMPYf2lSR4FgOutOlZ8IUzJ7RziobGHx5wMLikYHDFQvGCqaHWxPWlisHOFgNd5xANVwIuy0okGvAAAAAElFTkSuQmCC'});
  await check('hasImage',{id:'test-icon'},d=>d===true);
  await check('removeImage',{id:'test-icon'});
  const nearby={...feature,id:'b',geometry:{type:'Point',coordinates:[114.10001,22.50001]}};
  await check('addSource',{id:'clusters',source:{type:'geojson',cluster:true,clusterRadius:40,data:{type:'FeatureCollection',features:[feature,nearby]}}});
  await check('addLayer',{layer:{id:'cluster',type:'circle',source:'clusters',filter:['has','point_count'],paint:{'circle-radius':20,'circle-color':'#a14f43'}}});
  const clusters=await waitFeatures('queryRenderedFeatures',{point:[point.x,point.y],options:{layers:['cluster']}},f=>f.properties.cluster_id!=null);
  const clusterId=clusters.features[0].properties.cluster_id;
  await check('getClusterChildren',{id:'clusters',clusterId},d=>d.features.length===2);
  await check('getClusterLeaves',{id:'clusters',clusterId,limit:100,offset:0},d=>d.features.length===2);
  await check('getClusterExpansionZoom',{id:'clusters',clusterId},d=>typeof d==='number');
  await check('removeLayer',{id:'cluster'});
  await check('removeSource',{id:'clusters'});
  await check('removeLayer',{id:'dot'});
  await check('removeSource',{id:'points'});
  // Exercise real browser geolocation using an isolated, CDP-authorized test coordinate.
  await check('setUserLocationEnabled',{enabled:true});
  await check('isUserLocationEnabled',{},d=>d===true);
  await check('getUserLocation',{},d=>Math.abs(d.longitude-114.12)<0.001&&Math.abs(d.latitude-22.52)<0.001&&d.accuracy>0);
  await check('setUserTrackingMode',{mode:'follow'});
  await check('getUserTrackingMode',{},d=>d==='follow');
  await check('getCenter',{},d=>Math.abs(d[0]-114.12)<.001);
  await check('setUserLocationEnabled',{enabled:false});
  await check('isUserLocationEnabled',{},d=>d===false);
  await check('getUserLocation',{},d=>d===null);
  async function offlineOperation(command,args={}){
    const r=await check(command,args,d=>typeof d.operationId==='string');
    const event=await collect(x=>x.kind==='event'&&x.type==='offlineresult'&&x.data.operationId===r.operationId,15000);
    assert.equal(event.data.response.ok,true,JSON.stringify(event.data.response));
    passed++;
    return event.data.response.data;
  }
  const region=await offlineOperation('createOfflineRegion',{options:{
    name:'local fixture region',styleURL:origin+'/fixture/style.json',
    bounds:[[65,-15],[165,65]],minZoom:0,maxZoom:3,maxBytes:1048576,pixelRatio:2
  }});
  assert.equal(fixtureRequests.length,0,'Creation must not download');
  assert.equal(region.complete,false);
  await offlineOperation('listOfflineRegions');
  await offlineOperation('getOfflineRegionStatus',{id:region.id});
  await offlineOperation('resumeOfflineRegion',{id:region.id});
  // Wait for metadata or first tile to be cached, then pause.
  await collect(x=>x.kind==='event'&&x.type==='offlineprogress'&&x.data.id===region.id&&x.data.completedResources>=1);
  await offlineOperation('pauseOfflineRegion',{id:region.id});
  const paused=await offlineOperation('getOfflineRegionStatus',{id:region.id});
  assert.equal(paused.active,false);assert.equal(paused.complete,false);
  await offlineOperation('resumeOfflineRegion',{id:region.id});
  const completed=await collect(x=>x.kind==='event'&&x.type==='offlineprogress'&&x.data.id===region.id&&x.data.complete,20000);
  assert.equal(completed.data.completedResources,completed.data.requiredResources);
  assert.ok(completed.data.completedBytes>0&&completed.data.completedTiles>0);
  passed++;
  const beforeOffline=fixtureRequests.length;
  fixtureOnline=false;
  // New WebView/page: persistent IndexedDB/CacheStorage must reconstruct the offline map.
  await page.reload({waitUntil:'networkidle0'});inbox.length=0;
  await collect(x=>x.kind==='ready');
  await check('setCamera',{lng:114.1,lat:22.5,zoom:3});
  await check('setStyle',{url:origin+'/fixture/style.json'});
  await collect(x=>x.kind==='event'&&x.type==='styleload',12000);
  await check('getStyleJSON',{},d=>d.sources.raster.type==='raster');
  await new Promise(r=>setTimeout(r,1200));
  // A viewport at zoom 2 can request neighboring tiles outside the region. At least style, TileJSON and
  // the center tile must be served from the region, never fetched again. Verify these requests stayed absent.
  const unexpected=fixtureRequests.slice(beforeOffline);
  assert.ok(!unexpected.includes('/fixture/style.json')&&!unexpected.includes('/fixture/tilejson.json'),JSON.stringify(unexpected));
  const centerTile='/fixture/tiles/3/6/3.png';
  assert.ok(!unexpected.includes(centerTile),'Cached center tile fetched again: '+JSON.stringify(unexpected));
  assert.deepEqual(unexpected,[],'Covered viewport should render entirely from region cache');
  const status=await offlineOperation('getOfflineRegionStatus',{id:region.id});
  assert.equal(status.complete,true);passed++;
  await offlineOperation('deleteOfflineRegion',{id:region.id});
  const afterDelete=await offlineOperation('listOfflineRegions');assert.ok(!afterDelete.some(r=>r.id===region.id));passed++;
  const cacheKeys=await page.evaluate(()=>caches.keys());assert.ok(!cacheKeys.includes('maplibre-uts-region-v1:'+region.id));passed++;
  // Ambient cache and actual lower-zoom prefetch, independently of the offline region.
  fixtureOnline=true;
  await check('setTileCacheEnabled',{enabled:true});
  await check('getTileCacheEnabled',{},d=>d===true);
  await check('setCamera',{lng:114.1,lat:22.5,zoom:4});
  await check('setStyle',{url:origin+'/fixture/ambient-style.json'});
  await collect(x=>x.kind==='event'&&x.type==='styleload',12000);
  await new Promise(r=>setTimeout(r,1800));
  const prefetchStart=fixtureRequests.length;
  await check('setPrefetchesTiles',{enabled:true});
  await check('getPrefetchesTiles',{},d=>d===true);
  await new Promise(r=>setTimeout(r,2500));
  const prefetched=fixtureRequests.slice(prefetchStart);
  assert.ok(prefetched.some(url=>url.startsWith('/fixture/ambient/3/')),'No lower zoom tiles prefetched: '+JSON.stringify(prefetched));
  passed++;
  await check('setPrefetchesTiles',{enabled:false});
  const ambientBefore=fixtureRequests.length;
  fixtureOnline=false;
  // The standalone page can use persisted ambient cache after reinitialization as well.
  await page.reload({waitUntil:'networkidle0'});inbox.length=0;await collect(x=>x.kind==='ready');
  await check('setTileCacheEnabled',{enabled:true});
  await check('setCamera',{lng:114.1,lat:22.5,zoom:4});
  await check('setStyle',{url:origin+'/fixture/ambient-style.json'});
  await collect(x=>x.kind==='event'&&x.type==='styleload',12000);
  await new Promise(r=>setTimeout(r,1300));
  assert.deepEqual(fixtureRequests.slice(ambientBefore),[],'Ambient cached viewport should work without network');
  passed++;
  await check('setTileCacheEnabled',{enabled:false});
  console.log('WEBGL FALLBACK PASS',passed);
}finally{await browser.close();server.close();}
