import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {normalizeRegion,planRegion,tileUrl,tileBox} from './offline-plan.js';
const base='https://tiles.example.com/style.json';
test('offline region validates bounds, estimated count and byte limits',()=>{
  const args={name:'fixture',styleURL:base,bounds:[[114,22],[114.2,22.2]],minZoom:0,maxZoom:3};
  assert.equal(normalizeRegion(args).maxBytes,536870912);
  assert.throws(()=>normalizeRegion({...args,bounds:[[0,0],[-1,1]]}),/bounds/);
  assert.throws(()=>normalizeRegion({...args,bounds:[[-180,-80],[180,80]],maxZoom:22}),/100,000/);
  assert.throws(()=>normalizeRegion({...args,styleURL:'file:///secret'}),/HTTPS/);
  assert.throws(()=>normalizeRegion({...args,maxBytes:999}),/MiB/);
});
test('tile URLs match XYZ/TMS and MapLibre quadkey/prefix/ratio substitutions',()=>{
  assert.equal(tileUrl(['https://x.test/{z}/{x}/{y}{ratio}.png'],2,1,2,'tms',2,base),'https://x.test/2/1/1@2x.png');
  assert.equal(tileUrl(['https://x.test/{quadkey}/{prefix}'],2,1,1,'xyz',1,base),'https://x.test/03/11');
  assert.deepEqual(tileBox([[-180,-85],[180,85]],0),{x1:0,x2:0,y1:0,y2:0});
});
test('offline plan counts unique metadata, tiles, sprite and explicit glyph range',async()=>{
  const region=normalizeRegion({name:'test',styleURL:base,bounds:[[114,22],[114.2,22.2]],minZoom:0,maxZoom:1,glyphRanges:[0],pixelRatio:1});
  const style={version:8,sources:{raster:{type:'raster',url:'https://tiles.example.com/tilejson.json',tileSize:512}},sprite:'https://tiles.example.com/sprite',glyphs:'https://tiles.example.com/fonts/{fontstack}/{range}.pbf',layers:[{type:'symbol',layout:{'text-field':'ABC','text-font':['Open Sans Regular']}}]};
  const metadata={tiles:['https://tiles.example.com/{z}/{x}/{y}.png'],minzoom:0,maxzoom:1};
  const plan=await planRegion(region,async(url)=>url===base?style:metadata);
  assert.equal(plan.tileURLs.size,2);
  assert.ok(plan.resources.includes('https://tiles.example.com/sprite.png'));
  assert.ok(plan.resources.includes('https://tiles.example.com/fonts/Open%20Sans%20Regular/0-255.pbf'));
  assert.equal(plan.requiredResources,7);
  assert.equal(plan.coverage.glyphs,'specified-ranges');
});
