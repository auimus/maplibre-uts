import {Map,setWorkerUrl,addProtocol,removeProtocol} from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "maplibre-gl/dist/maplibre-gl.css";
setWorkerUrl(workerUrl);
import "./style.css";
import {readOptions} from "./options.js";
import {createMapController} from "./controller.js";
import {createPortableControls} from "./controls.js";
import {createWechatEventRelay} from "./wechat-events.js";
import {createLocationService} from "./location-service.js";
import {createWebResourceService} from "./web-resource-service.js";

const error = document.getElementById("error");
function showError(message) {
  error.hidden = false;
  error.textContent = message;
}
let map,locationService,resourceService;
const relay=createWechatEventRelay(new URLSearchParams(location.search).get("mp")==="1");
function onEvent(event){
    relay(event);
    window.dispatchEvent(new CustomEvent('maplibreEvent',{detail:event}));
    if (event.type === "error") showError("地图资源加载失败，请检查网络或样式服务。");
    if (event.type === "styleload") error.hidden = true;
}
const emit=(type,data)=>onEvent({type,json:JSON.stringify(data)});
try {
  resourceService=createWebResourceService({addProtocol,removeProtocol,emit});
  map = new Map({container:"map", ...readOptions(new URLSearchParams(location.search)),attributionControl:false,maplibreLogo:false,transformRequest:resourceService.transformRequest});
  resourceService.attachMap(map);
  locationService=createLocationService(map,{emit});
  const controls=createPortableControls(map);
  const controller = createMapController(map,onEvent,controls,{location:locationService,resources:resourceService});
  // Available to application code within this trusted page, including WeChat web-view.
  window.maplibreMap=controller.getMap();
  relay({type:"mapready",json:JSON.stringify({backend:"web"})});
  window.addEventListener("visibilitychange",()=>{if(document.hidden){locationService?.pause();resourceService?.pause();}});
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) controller.destroy();
  });
} catch {
  showError("地图初始化失败，请检查设备 WebGL2 及网络支持。");
}
