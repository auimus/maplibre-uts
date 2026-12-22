/** Browser lifecycle/event adapter. getMap() returns the actual GL JS Map. */
export function createMapController(map, listener = () => {}) {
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
  function applyStyleObject(style) {
    if (disposed) return;
    if (style?.version !== 8 || !style.sources || typeof style.sources !== 'object' || Array.isArray(style.sources) || !Array.isArray(style.layers)) {
      emit('error', {message:'Invalid style JSON'});
      return;
    }
    map.setStyle(style);
  }
  return {
    getMap() { return disposed ? null : map; },
    setCamera(lng, lat, zoom) {
      if (disposed || ![lng, lat, zoom].every(Number.isFinite)) return;
      map.jumpTo({center:[lng, Math.min(85.051129, Math.max(-85.051129, lat))],
        zoom:Math.min(22, Math.max(0, zoom))});
    },
    setStyle(url) {
      if (disposed || typeof url !== 'string' || !url.trim()) return;
      map.setStyle(url);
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
      for (const [name, handler] of Object.entries(handlers)) map.off(name, handler);
      map.remove();
    }
  };
}
