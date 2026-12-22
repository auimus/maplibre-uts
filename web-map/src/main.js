import {Map, NavigationControl} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import "./style.css";
import {readOptions} from "./options.js";
import {createMapController} from "./controller.js";

const error = document.getElementById("error");
function showError(message) {
  error.hidden = false;
  error.textContent = message;
}
let map;
try {
  map = new Map({container:"map", ...readOptions(new URLSearchParams(location.search))});
  map.addControl(new NavigationControl());
  const controller = createMapController(map, (event) => {
    if (event.type === "error") showError("地图资源加载失败，请检查网络或样式服务。");
    if (event.type === "styleload") error.hidden = true;
  });
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) controller.destroy();
  });
} catch {
  showError("地图初始化失败，请检查设备 WebGL2 及网络支持。");
}
