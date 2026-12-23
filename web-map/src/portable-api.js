import {API_CONTRACT} from './api-contract.js';
import {LOCATION_METHODS} from './location-service.js';
import {RESOURCE_METHODS} from './web-resource-service.js';

const CONTROL_METHODS = new Set(['setCompassEnabled','isCompassEnabled','setLogoEnabled','isLogoEnabled','setAttributionEnabled','isAttributionEnabled']);
const STYLE_METHODS = new Set([
  'addSource','addLayer','removeSource','removeLayer','getSources','getLayers','setGeoJSON','setGeoJSONURL','updateImageSource',
  'setPaintProperty','setLayoutProperty','setFilter','addImage','removeImage','queryRenderedFeatures','querySourceFeatures',
  'getStyleJSON','getStyleURL','hasSource','hasLayer','hasImage','getSource','getLayer','getFilter','setLayerZoomRange',
  'getPaintProperty','getLayoutProperty','queryRenderedFeaturesInBounds','setFeatureState','getFeatureState',
  'removeFeatureState','resetFeatureStates','getClusterChildren','getClusterExpansionZoom','getClusterLeaves'
]);
const ok = data => ({ok:true,data:data===undefined?null:data});
const fail = (code,message) => ({ok:false,code,message});
class ApiError extends Error { constructor(code,message){super(message);this.code=code;} }
function required(condition,message){ if(!condition) throw new ApiError('INVALID_ARGUMENT',message); }
function object(value,name){required(value && typeof value==='object'&&!Array.isArray(value),name+' must be an object');return value;}
function number(value,name){required(typeof value==='number'&&Number.isFinite(value),name+' must be a finite number');return value;}
function string(value,name){required(typeof value==='string'&&value.trim(),name+' must be a nonempty string');return value;}
function pair(value,name){required(Array.isArray(value)&&value.length===2,name+' must contain two numbers');return value.map(v=>number(v,name));}
function bounds(value,name){required(Array.isArray(value)&&value.length===2,name+' must contain two points');return [pair(value[0],name),pair(value[1],name)];}
function boolean(value,name){required(typeof value==='boolean',name+' must be boolean');return value;}
function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function features(raw){return {type:'FeatureCollection',features:raw.filter(f=>!f.layer?.id?.startsWith('org.maplibre.annotations')).map(f=>({type:'Feature',geometry:f.geometry,properties:f.properties??{},...(f.id==null?{}:{id:f.id})}))};}
function id(value){const name=string(value,'id');required(!name.startsWith('org.maplibre.annotations'),'Reserved id');return name;}
function featureTarget(value,withId=true){
  const target=object(value,'target');
  const result={source:id(target.source)};
  if(target.sourceLayer!=null)result.sourceLayer=string(target.sourceLayer,'sourceLayer');
  if(withId){required(typeof target.id==='string'&&target.id.length>0||typeof target.id==='number'&&Number.isFinite(target.id),'Feature id required');result.id=target.id;}
  return result;
}
function options(value){return value==null?{}:object(value,'options');}
function cameraOptions(a,map){
  const o={...a};
  // Previous native JSON command used longitude/latitude fields.
  if(o.center==null&&(o.longitude!=null||o.latitude!=null)){
    const p=map.getCenter();o.center=[o.longitude??p.lng,o.latitude??p.lat];
  }
  if(o.center!=null){o.center=pair(o.center,'center');required(o.center[0]>=-180&&o.center[0]<=180,'Invalid longitude');o.center[1]=clamp(o.center[1],-85.051129,85.051129);}
  if(o.zoom!=null)o.zoom=clamp(number(o.zoom,'zoom'),map.getMinZoom(),map.getMaxZoom());
  if(o.pitch!=null)o.pitch=clamp(number(o.pitch,'pitch'),map.getMinPitch(),map.getMaxPitch());
  if(o.bearing!=null)number(o.bearing,'bearing');
  if(o.duration!=null)required(number(o.duration,'duration')>=0&&o.duration<=10000,'duration must be 0...10000 ms');
  return o;
}
function normalizeLegacy(command,a){
  switch(command){
    case 'addSource':{const {id,...source}=a;return {id,source};}
    case 'addLayer':{const {before,...layer}=a;return {layer,beforeId:before};}
    case 'jumpTo':case 'easeTo':case 'setGestures':return {options:a};
    case 'fitBounds':return {bounds:[[a.west,a.south],[a.east,a.north]],options:a};
    case 'project':return {lngLat:[a.longitude,a.latitude]};
    case 'unproject':return {point:[a.x,a.y]};
    case 'queryRenderedFeatures':return {point:a.longitude!=null?[a.longitude,a.latitude]:[a.x,a.y],options:a,legacyCoordinate:a.longitude!=null};
    case 'querySourceFeatures':return {id:a.id,options:{...a,sourceLayer:a.sourceLayer??a.sourceLayers?.[0]}};
    case 'addImage':return {id:a.id,base64:a.base64,options:a};
    default:return a;
  }
}
async function decodeImage(base64){
  string(base64,'base64'); required(base64.length<=2_800_000,'Image must be at most 2 MB');
  const body=base64.includes('base64,')?base64.split('base64,').at(-1):base64;
  const binary=atob(body); required(binary.length<=2_097_152,'Image must be at most 2 MB');
  const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
  const png=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71;
  const jpeg=bytes[0]===255&&bytes[1]===216;
  const webp=binary.startsWith('RIFF')&&binary.slice(8,12)==='WEBP';
  required(png||jpeg||webp,'Expected PNG, JPEG or WebP');
  const bitmap=await createImageBitmap(new Blob([bytes],{type:png?'image/png':jpeg?'image/jpeg':'image/webp'}));
  try {
    required(bitmap.width>0&&bitmap.height>0&&bitmap.width<=2048&&bitmap.height<=2048,'Image size exceeds 2048x2048');
    const canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;
    const ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0);
    return ctx.getImageData(0,0,bitmap.width,bitmap.height);
  }finally{bitmap.close();}
}

/** Portable contract: every method returns Promise<{ok,data|code,message}>.
 * Web-specific unsupported capabilities are explicit, never simulated.
 * Coordinates passed to project/unproject/query/padding use physical pixels, as Native does.
 */
export function createPortableMapApi(map,{scale=()=>globalThis.devicePixelRatio||1, controls=null, location=null, resources=null, isDisposed=()=>false}={}){
  const platformUnsupported=new Set();
  if(!location?.available)for(const name of LOCATION_METHODS)platformUnsupported.add(name);
  for(const name of RESOURCE_METHODS)if(!resources?.supports(name))platformUnsupported.add(name);
  if(!controls)for(const name of CONTROL_METHODS)platformUnsupported.add(name);
  const source=value=>{const s=map.getSource(id(value));if(!s)throw new ApiError('INVALID_OPERATION','Source not found: '+value);return s;};
  const layer=value=>{const l=map.getLayer(id(value));if(!l)throw new ApiError('INVALID_OPERATION','Layer not found: '+value);return l;};
  const screen=value=>pair(value,'point').map(v=>v/scale());
  const pad=value=>{const p=object(value,'padding');return Object.fromEntries(['top','left','bottom','right'].map(k=>{const x=number(p[k]??0,k);required(x>=0&&x<=8192,'Invalid padding');return [k,x/scale()]}));};
  // Some GL JS validation failures are emitted synchronously instead of thrown.
  const mutate=fn=>{
    let error=null;
    const listener=e=>{error=e.error??new Error(e.message??'Invalid map operation');};
    map.on('error',listener);
    try{const value=fn();if(error)throw error;return value;}
    finally{map.off('error',listener);}
  };
  const camera=()=>{const p=map.getCenter();return {longitude:p.lng,latitude:p.lat,zoom:map.getZoom(),bearing:map.getBearing(),pitch:map.getPitch()};};
  const gestures={scroll:'dragPan',zoom:'scrollZoom',rotate:'dragRotate',pitch:'touchPitch',doubleTap:'doubleClickZoom'};
  const gestureEnabled=key=>!!map[gestures[key]]?.isEnabled();
  function setGesture(key,enabled){const handler=map[gestures[key]];if(!handler)throw new ApiError('UNSUPPORTED_ARGUMENT','Gesture unavailable: '+key);handler[enabled?'enable':'disable']();if(key==='zoom'&&map.touchZoomRotate)map.touchZoomRotate[enabled?'enable':'disable']();}
  let disposed=false, styleReady=map.isStyleLoaded?.()===true;
  const onStyleLoad=()=>{styleReady=true;};
  map.on?.('style.load',onStyleLoad);
  const resultCapabilities=()=>({backend:'web',supported:Object.keys(API_CONTRACT).filter(n=>!platformUnsupported.has(n)),unsupported:[...platformUnsupported].sort()});
  const api={
    getBackend:async()=>ok('web'),
    getCapabilities:async()=>ok(resultCapabilities()),
    dispose(){if(!disposed){disposed=true;location?.dispose();resources?.dispose();map.off?.('style.load',onStyleLoad)}},
    async invoke(command,input={},direct=true){
      if(disposed||isDisposed())return fail('MAP_DISPOSED','Map was disposed');
      try{
        if(command==='getBackend')return ok('web');
        if(command==='getCapabilities')return ok(resultCapabilities());
        if(!Object.hasOwn(API_CONTRACT,command))return fail('UNSUPPORTED_COMMAND','Unknown command: '+command);
        if(platformUnsupported.has(command))return fail('UNSUPPORTED_PLATFORM','The current environment lacks this platform service: '+command);
        const a=direct?object(input,'arguments'):normalizeLegacy(command,object(input,'arguments'));
        if(LOCATION_METHODS.includes(command))return ok(await location.call(command,a));
        if(RESOURCE_METHODS.includes(command))return ok(await resources.call(command,a));
        if(STYLE_METHODS.has(command)&&!styleReady)return fail('STYLE_NOT_READY','Wait for styleload');
        let v=true;
        if(CONTROL_METHODS.has(command)){
          const key=command.toLowerCase().includes('compass')?'compass':command.toLowerCase().includes('logo')?'logo':'attribution';
          if(command.startsWith('set'))controls.set(key,boolean(a.enabled,'enabled'));else v=controls.get(key);
          return ok(v);
        }
        switch(command){
          case 'setStyle':styleReady=false;map.setStyle(string(a.url,'url'));break;
          case 'setStyleObject':{const s=object(a.style,'style');required(s.version===8&&s.sources&&Array.isArray(s.layers),'Invalid Style Spec v8');styleReady=false;map.setStyle(s);break;}
          case 'setCamera':map.jumpTo(cameraOptions({center:[a.lng,a.lat],zoom:a.zoom},map));break;
          case 'addSource':{
            required(!map.getSource(id(a.id)),'Source already exists');const spec=object(a.source,'source');
            required(['geojson','vector','raster','raster-dem','image'].includes(spec.type),'Unsupported portable source type');
            mutate(()=>map.addSource(a.id,spec));required(!!map.getSource(a.id),'Source creation failed');break;
          }
          case 'addLayer':{
            const l=object(a.layer,'layer');required(!map.getLayer(id(l.id)),'Layer already exists');
            required(['background','circle','line','fill','symbol','raster','fill-extrusion','heatmap','hillshade'].includes(l.type),'Unsupported portable layer type');
            if(l.type!=='background')source(l.source);if(a.beforeId!=null)layer(a.beforeId);
            mutate(()=>map.addLayer(l,a.beforeId??undefined));required(!!map.getLayer(l.id),'Layer creation failed');break;
          }
          case 'removeSource':source(a.id);required(!(map.getStyle().layers??[]).some(l=>l.source===a.id),'Source still referenced by a layer');mutate(()=>map.removeSource(a.id));break;
          case 'removeLayer':layer(a.id);mutate(()=>map.removeLayer(a.id));break;
          case 'getSources':v=Object.keys(map.getStyle().sources??{}).filter(id=>!id.startsWith('org.maplibre.annotations'));break;
          case 'getLayers':v=(map.getStyle().layers??[]).map(l=>l.id).filter(id=>!id.startsWith('org.maplibre.annotations'));break;
          case 'getSource':{const s=source(a.id);const spec=map.getStyle().sources[a.id];v={id:a.id,type:spec?.type??s.type,url:spec?.url??(typeof spec?.data==='string'?spec.data:null)};break;}
          case 'getLayer':{layer(a.id);const l=map.getStyle().layers.find(x=>x.id===a.id);v={id:l.id,type:l.type,source:l.source??null,'source-layer':l['source-layer']??null,minzoom:l.minzoom??0,maxzoom:l.maxzoom??24,visibility:l.layout?.visibility??'visible'};break;}
          case 'hasSource':v=!!map.getSource(id(a.id));break;
          case 'hasLayer':v=!!map.getLayer(id(a.id));break;
          case 'hasImage':v=map.hasImage(id(a.id));break;
          case 'setGeoJSON':{const s=source(a.id);required(s.type==='geojson','GeoJSON source required');await s.setData(object(a.data,'data'));break;}
          case 'setGeoJSONURL':{const s=source(a.id);required(s.type==='geojson','GeoJSON source required');await s.setData(string(a.url,'url'));break;}
          case 'updateImageSource':{const s=source(a.id);required(s.type==='image','Image source required');const o={url:string(a.url,'url')};if(a.coordinates!=null){required(Array.isArray(a.coordinates)&&a.coordinates.length===4,'Four image corners required');o.coordinates=a.coordinates.map(p=>pair(p,'corner'));}s.updateImage(o);break;}
          case 'setPaintProperty':layer(a.id);mutate(()=>map.setPaintProperty(a.id,string(a.name,'name'),a.value));break;
          case 'setLayoutProperty':layer(a.id);mutate(()=>map.setLayoutProperty(a.id,string(a.name,'name'),a.value));break;
          case 'getPaintProperty':layer(a.id);v=map.getPaintProperty(a.id,string(a.name,'name'))??null;break;
          case 'getLayoutProperty':layer(a.id);v=map.getLayoutProperty(a.id,string(a.name,'name'))??null;break;
          case 'setFilter':layer(a.id);mutate(()=>map.setFilter(a.id,a.filter));break;
          case 'getFilter':layer(a.id);v=map.getFilter(a.id)??null;break;
          case 'setLayerZoomRange':layer(a.id);required(number(a.minzoom,'minzoom')>=0&&number(a.maxzoom,'maxzoom')>=a.minzoom&&a.maxzoom<=25,'Invalid zoom range');map.setLayerZoomRange(a.id,a.minzoom,a.maxzoom);break;
          case 'getStyleJSON':{
            const style=map.getStyle();
            v={...style,sources:Object.fromEntries(Object.entries(style.sources??{}).filter(([id])=>!id.startsWith('org.maplibre.annotations'))),layers:(style.layers??[]).filter(l=>!l.id.startsWith('org.maplibre.annotations'))};break;
          }
          case 'getStyleURL':v=map.getStyleUrl?.()??null;break;
          case 'isStyleLoaded':v=styleReady;break;
          case 'getCamera':v=camera();break;
          case 'getCenter':{const p=map.getCenter();v=[p.lng,p.lat];break;}
          case 'getZoom':v=map.getZoom();break;
          case 'getBearing':v=map.getBearing();break;
          case 'getPitch':v=map.getPitch();break;
          case 'setCenter':map.jumpTo(cameraOptions({center:a.center},map));break;
          case 'setZoom':map.jumpTo(cameraOptions({zoom:a.value},map));break;
          case 'setBearing':map.jumpTo(cameraOptions({bearing:a.value},map));break;
          case 'setPitch':map.jumpTo(cameraOptions({pitch:a.value},map));break;
          case 'jumpTo':case 'easeTo':case 'flyTo':map[command](cameraOptions(options(a.options),map));break;
          case 'zoomIn':case 'zoomOut':map.easeTo(cameraOptions({...options(a.options),zoom:map.getZoom()+(command==='zoomIn'?1:-1)},map));break;
          case 'panTo':map.easeTo(cameraOptions({...options(a.options),center:a.center},map));break;
          case 'stop':map.stop();break;
          case 'resetNorth':map.resetNorth();break;
          case 'getMinZoom':v=map.getMinZoom();break;
          case 'getMaxZoom':v=map.getMaxZoom();break;
          case 'getMinPitch':v=map.getMinPitch();break;
          case 'getMaxPitch':v=map.getMaxPitch();break;
          case 'setMinZoom':required(number(a.value,'min zoom')>=0&&a.value<=map.getMaxZoom(),'Invalid minZoom');map.setMinZoom(a.value);break;
          case 'setMaxZoom':required(number(a.value,'max zoom')>=map.getMinZoom()&&a.value<=22,'Invalid maxZoom');map.setMaxZoom(a.value);break;
          case 'setMinPitch':required(number(a.value,'min pitch')>=0&&a.value<=map.getMaxPitch(),'Invalid minPitch');map.setMinPitch(a.value);break;
          case 'setMaxPitch':required(number(a.value,'max pitch')>=map.getMinPitch()&&a.value<=60,'Invalid maxPitch');map.setMaxPitch(a.value);break;
          case 'getBounds':{const b=map.getBounds();v={west:b.getWest(),south:b.getSouth(),east:b.getEast(),north:b.getNorth()};break;}
          case 'fitBounds':{const b=bounds(a.bounds,'bounds'),o={...options(a.options)};required(b[0][0]<b[1][0]&&b[0][1]<b[1][1],'Invalid bounds');if(typeof o.padding==='number')o.padding=o.padding/scale();else if(o.padding)o.padding=pad(o.padding);map.fitBounds(b,o);break;}
          case 'setPadding':map.setPadding(pad(a.padding));break;
          case 'getPadding':v=Object.fromEntries(Object.entries(map.getPadding()).map(([k,n])=>[k,n*scale()]));break;
          case 'project':{const p=map.project(pair(a.lngLat,'lngLat'));v={x:p.x*scale(),y:p.y*scale()};break;}
          case 'unproject':{const p=map.unproject(screen(a.point));v={longitude:p.lng,latitude:p.lat};break;}
          case 'setGestures':for(const [key,value] of Object.entries(options(a.options)))if(Object.hasOwn(gestures,key))setGesture(key,boolean(value,key));break;
          case 'getGestures':v=Object.fromEntries(Object.keys(gestures).map(k=>[k,gestureEnabled(k)]));break;
          case 'addImage':{const name=id(a.id);required(!map.hasImage(name),'Image already exists');const image=await decodeImage(a.base64);if(disposed||isDisposed())return fail('MAP_DISPOSED','Map was disposed');map.addImage(name,image,{sdf:options(a.options).sdf===true});break;}
          case 'removeImage':required(map.hasImage(id(a.id)),'Image not found');map.removeImage(a.id);break;
          case 'queryRenderedFeatures':{const p=a.legacyCoordinate?map.project(pair(a.point,'lngLat')):screen(a.point);const o=options(a.options);v=features(map.queryRenderedFeatures(p,{layers:o.layers,filter:o.filter}));break;}
          case 'queryRenderedFeaturesInBounds':{const b=bounds(a.bounds,'bounds').map(screen);v=features(map.queryRenderedFeatures(b,options(a.options)));break;}
          case 'querySourceFeatures':source(a.id);v=features(map.querySourceFeatures(a.id,options(a.options)));break;
          case 'setFeatureState':{const t=featureTarget(a.target);source(t.source);mutate(()=>map.setFeatureState(t,object(a.state,'state')));break;}
          case 'getFeatureState':{const t=featureTarget(a.target);source(t.source);v=map.getFeatureState(t)??{};break;}
          case 'removeFeatureState':{const t=featureTarget(a.target);source(t.source);mutate(()=>map.removeFeatureState(t,a.key??undefined));break;}
          case 'resetFeatureStates':source(a.id);map.removeFeatureState(featureTarget({source:a.id,sourceLayer:a.sourceLayer},false));break;
          case 'getClusterChildren':case 'getClusterLeaves':case 'getClusterExpansionZoom':{
            const s=source(a.id);required(s.type==='geojson','GeoJSON source required');const clusterId=number(a.clusterId,'clusterId');required(Number.isInteger(clusterId)&&clusterId>=0&&clusterId<=4294967295,'Invalid cluster ID');
            if(command==='getClusterExpansionZoom')v=await s.getClusterExpansionZoom(clusterId);
            else if(command==='getClusterChildren')v=features(await s.getClusterChildren(clusterId));
            else{const limit=number(a.limit??100,'limit'),offset=number(a.offset??0,'offset');required(Number.isInteger(limit)&&limit>=1&&limit<=1000&&Number.isInteger(offset)&&offset>=0&&offset<=2147483647,'Invalid cluster pagination');v=features(await s.getClusterLeaves(clusterId,limit,offset));}
            break;
          }
          default:return fail('UNSUPPORTED_COMMAND','Unimplemented command: '+command);
        }
        return ok(v);
      }catch(error){return fail(error.code??'INVALID_OPERATION',error.message??String(error));}
    }
  };
  for(const [name,params] of Object.entries(API_CONTRACT)){
    api[name]=(...args)=>api.invoke(name,Object.fromEntries(params.map((p,i)=>[p.name,args[i]===undefined?p.default:args[i]])));
  }
  return api;
}
