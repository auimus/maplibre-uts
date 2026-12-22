import {test} from 'node:test';
import {deepEqual, equal} from 'node:assert/strict';
import {createMapController} from './controller.js';

class FixtureMap {
  handlers = new Map();
  removed = 0;
  on(name, fn) { this.handlers.set(name, fn); }
  off(name, fn) { equal(this.handlers.get(name), fn); this.handlers.delete(name); }
  getCenter() { return {lng:114.1,lat:22.5}; }
  getZoom() { return 9; }
  getBearing() { return 20; }
  getPitch() { return 10; }
  jumpTo(options) { this.camera = options; }
  setStyle(style) { this.style = style; }
  remove() { this.removed++; }
}
test('camera, style and GeoJSON style objects use the same controller', () => {
  const m = new FixtureMap(), events=[];
  const controller = createMapController(m, e => events.push(e));
  controller.setCamera(114.1, 22.5, 9);
  deepEqual(m.camera, {center:[114.1,22.5],zoom:9});
  const style = {version:8,sources:{test:{type:'geojson',data:{type:'FeatureCollection',features:[]}}},layers:[]};
  controller.setStyleJSON(JSON.stringify(style));
  deepEqual(m.style, style);
  controller.setStyleJSON('{"version":7}');
  controller.setStyleJSON('{"version":8}');
  deepEqual(m.style, style);
  equal(events.at(-1).type, 'error');
  controller.setCamera(NaN, 0, 1);
  deepEqual(m.camera, {center:[114.1,22.5],zoom:9});
});
test('events normalize payloads and destroy removes listeners once', () => {
  const m=new FixtureMap(), events=[];
  const controller=createMapController(m,e=>events.push(e));
  m.handlers.get('style.load')();
  m.handlers.get('click')({lngLat:{lng:1,lat:2}});
  m.handlers.get('moveend')();
  deepEqual(events.map(e=>[e.type,JSON.parse(e.json)]), [
    ['styleload',{}],['click',{longitude:1,latitude:2}],
    ['cameraidle',{longitude:114.1,latitude:22.5,zoom:9,bearing:20,pitch:10}]
  ]);
  controller.destroy(); controller.destroy();
  equal(m.removed,1); equal(m.handlers.size,0);
  controller.setStyle('https://example.com/style.json');
  equal(m.style,undefined);
});

test('getMap returns the real GL JS object and style objects require no manual JSON', () => {
  const m = new FixtureMap();
  const controller = createMapController(m);
  equal(controller.getMap(), m);
  const style = {version:8,sources:{},layers:[]};
  controller.setStyleObject(style);
  equal(m.style, style);
  controller.destroy();
  equal(controller.getMap(), null);
});
