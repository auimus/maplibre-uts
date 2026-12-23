import {createPortableMapApi} from "./portable-api.js";

/** Browser lifecycle/event adapter. getMap() is portable; getRawMap() exposes GL JS. */
export function createMapController(map, listener = () => {}, controls = null, services = {}) {
  let disposed = false;
  const emit = (type, payload = {}) => {
    if (!disposed) listener({type, json: JSON.stringify(payload)});
  };
  const handlers = {
    'style.load': () => emit('styleload'),
    error: event => emit('error', {message: event.error?.message ?? 'Map loading error'}),
    click: event => emit('click', {longitude: event.lngLat.lng, latitude: event.lngLat.lat}),
    moveend: () => {
      const center = map.getCenter();
      emit('cameraidle', {
        longitude: center.lng, latitude: center.lat, zoom: map.getZoom(),
        bearing: map.getBearing(), pitch: map.getPitch()
      });
    }
  };
  for (const [name, handler] of Object.entries(handlers)) map.on(name, handler);
  const portable = createPortableMapApi(map,{controls,...services,isDisposed:()=>disposed});
  function applyStyleObject(style) {
    if (disposed) return;
    if (style?.version !== 8 || !style.sources || typeof style.sources !== 'object' || Array.isArray(style.sources) || !Array.isArray(style.layers)) {
      emit('error', {message:'Invalid style JSON'});
      return;
    }
    portable.setStyleObject(style);
  }
  return {
    getRawMap() { return disposed ? null : map; },
    getMap() { return disposed ? null : portable; },
    getPortableMap() { return disposed ? null : portable; },
    setCamera(lng, lat, zoom) {
      if (disposed || ![lng, lat, zoom].every(Number.isFinite)) return;
      map.jumpTo({center:[lng, Math.min(85.051129, Math.max(-85.051129, lat))],
        zoom:Math.min(22, Math.max(0, zoom))});
    },
    setStyle(url) {
      if (disposed || typeof url !== 'string' || !url.trim()) return;
      portable.setStyle(url);
    },
    setStyleObject: applyStyleObject,
    setStyleJSON(json) {
      if (disposed) return;
      let style;
      try { style = JSON.parse(json); }
      catch { emit('error', {message:'Invalid style JSON'}); return; }
      applyStyleObject(style);
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      portable.dispose();
      for (const [name, handler] of Object.entries(handlers)) map.off(name, handler);
      map.remove();
    }
  };
}
