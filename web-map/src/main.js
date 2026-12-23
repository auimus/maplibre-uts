import {Map,setWorkerUrl} from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "maplibre-gl/dist/maplibre-gl.css";
setWorkerUrl(workerUrl);
import "./style.css";
import {readOptions} from "./options.js";
import {createMapController} from "./controller.js";
import {createPortableControls} from "./controls.js";
import {createWechatEventRelay} from "./wechat-events.js";

const error = document.getElementById("error");
function showError(message) {
  error.hidden = false;
  error.textContent = message;
}
let map;
const relay=createWechatEventRelay(new URLSearchParams(location.search).get("mp")==="1");
try {
  map = new Map({container:"map", ...readOptions(new URLSearchParams(location.search)),attributionControl:false,maplibreLogo:false});
  const controls=createPortableControls(map);
  const controller = createMapController(map, (event) => {
    relay(event);
    if (event.type === "error") showError("地图资源加载失败，请检查网络或样式服务。");
    if (event.type === "styleload") error.hidden = true;
  }, controls);
  // Available to application code within this trusted page, including WeChat web-view.
  window.maplibreMap=controller.getMap();
  relay({type:"mapready",json:JSON.stringify({backend:"web"})});
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) controller.destroy();
  });
} catch {
  showError("地图初始化失败，请检查设备 WebGL2 及网络支持。");
}
