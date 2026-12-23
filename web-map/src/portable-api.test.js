import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {createPortableMapApi} from './portable-api.js';
import {API_CONTRACT} from './api-contract.js';
import {createNvuePortableMap} from '../../uni_modules/maplibre-map/js_sdk/portable-nvue.js';

test('portable contract exposes every native method; unsupported native-only methods are explicit', async()=>{
  const map={isStyleLoaded:()=>false,on(){},off(){}};
  const portable=createPortableMapApi(map);
  for(const name of Object.keys(API_CONTRACT))assert.equal(typeof portable[name],'function',name);
  assert.equal(Object.keys(API_CONTRACT).length,93);
  const caps=await portable.getCapabilities();
  assert.equal(caps.data.supported.length+caps.data.unsupported.length,93);
  assert.equal((await portable.createOfflineRegion({name:'test'})).code,'UNSUPPORTED_PLATFORM');
  assert.equal((await portable.addSource('s',{type:'geojson',data:{}})).code,'STYLE_NOT_READY');
  portable.dispose();
  assert.equal((await portable.getZoom()).code,'MAP_DISPOSED');
});

test('nvue promise wrapper correlates replies and uses positional parameter contract',async()=>{
  const calls=[];const component={executePortableAsync(command,args){calls.push({command,args:JSON.parse(args)});return String(calls.length);}};
  const api=createNvuePortableMap(component,100);
  const a=api.addSource('points',{type:'geojson',data:{}});
  const b=api.setZoom(9);
  assert.deepEqual(calls,[{command:'addSource',args:{id:'points',source:{type:'geojson',data:{}}}},{command:'setZoom',args:{value:9}}]);
  api.handleMapEvent({detail:{type:'commandresult',json:JSON.stringify({requestId:'2',response:{ok:true,data:true}})}});
  api.handleMapEvent({type:'commandresult',json:JSON.stringify({requestId:'1',response:{ok:true,data:true}})});
  assert.deepEqual(await a,{ok:true,data:true});assert.deepEqual(await b,{ok:true,data:true});
  const pending=api.getZoom();api.dispose();
  assert.equal((await pending).code,'MAP_DISPOSED');
});
