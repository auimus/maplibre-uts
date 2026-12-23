import {Map,setWorkerUrl,addProtocol,removeProtocol} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
setWorkerUrl(workerUrl);
import './style.css';
import {createPortableMapApi} from './portable-api.js';
import {createPortableControls} from './controls.js';
import {createLocationService} from './location-service.js';
import {createWebResourceService} from './web-resource-service.js';

// No addJavascriptInterface or native capability is exposed to web content. Native polls this queue.
// Request results cannot be dropped; noisy camera events may be coalesced.
const queue=[];
const post=message=>{
  if(message.kind==='event'&&message.type==='cameraidle'){
    const i=queue.findIndex(x=>x.kind==='event'&&x.type==='cameraidle');
    if(i>=0)queue.splice(i,1);
  }
  // Prevent unbounded event accumulation in a detached WebView.
  if(message.kind==='event'&&queue.length>1024)return;
  queue.push(message);
};
window.__maplibreDrain=()=>JSON.stringify(queue.splice(0,32));
let api,map,locationService,resourceService,configured=false,failed=false,requests=0;
const emit=(type,data={})=>post({kind:'event',type,data});
window.__maplibreDispatch=(requestId,command,args,direct=true)=>{
  if(!api){post({kind:'result',requestId,response:{ok:false,code:failed?'WEBGL_UNAVAILABLE':'MAP_NOT_READY',message:'Web renderer unavailable'}});return;}
  if(requests>=128){post({kind:'result',requestId,response:{ok:false,code:'TOO_MANY_REQUESTS',message:'Too many pending requests'}});return;}
  requests++;
  if(command==='setStyle'||command==='setStyleObject')configured=true;
  api.invoke(command,args,direct).then(response=>post({kind:'result',requestId,response})).catch(error=>post({kind:'result',requestId,response:{ok:false,code:'INVALID_OPERATION',message:String(error)}})).finally(()=>requests--);
};
try{
  resourceService=createWebResourceService({addProtocol,removeProtocol,emit});
  map=new Map({container:'map',style:{version:8,sources:{},layers:[]},center:[0,0],zoom:1,attributionControl:false,maplibreLogo:false,transformRequest:resourceService.transformRequest});
  resourceService.attachMap(map);
  locationService=createLocationService(map,{emit});
  api=createPortableMapApi(map,{controls:createPortableControls(map),location:locationService,resources:resourceService});
  map.on('style.load',()=>{if(configured)emit('styleload')});
  map.on('error',event=>emit('error',{message:event.error?.message??'Map loading error'}));
  map.on('click',e=>emit('click',{longitude:e.lngLat.lng,latitude:e.lngLat.lat,x:e.point.x*devicePixelRatio,y:e.point.y*devicePixelRatio}));
  map.on('contextmenu',e=>emit('longclick',{longitude:e.lngLat.lng,latitude:e.lngLat.lat,x:e.point.x*devicePixelRatio,y:e.point.y*devicePixelRatio}));
  map.on('movestart',()=>emit('cameramovestart',{reason:0}));
  map.on('moveend',()=>{const c=map.getCenter();emit('cameraidle',{longitude:c.lng,latitude:c.lat,zoom:map.getZoom(),bearing:map.getBearing(),pitch:map.getPitch()})});
  post({kind:'ready'});
}catch(error){
  failed=true;document.getElementById('error').hidden=false;document.getElementById('error').textContent='WebGL2 地图初始化失败：'+(error.message??String(error));
  post({kind:'fatal',message:error.message??String(error)});
}
window.__maplibrePause=()=>{locationService?.pause();resourceService?.pause();};
window.addEventListener('visibilitychange',()=>{if(document.hidden)window.__maplibrePause();});
window.addEventListener('pagehide',()=>{api?.dispose();map?.remove();});
