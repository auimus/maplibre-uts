import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {createLocationService} from './location-service.js';
test('location does not watch before explicit opt-in, returns real provider data, tracks and clears on disable',async()=>{
  let watches=0,clears=0,callback;
  const sources=new Map(),layers=new Map();
  const map={on(){},off(){},isStyleLoaded:()=>true,getSource:id=>sources.get(id),
    addSource:(id,data)=>sources.set(id,{data,setData(data){this.data=data}}),removeSource:id=>sources.delete(id),
    getLayer:id=>layers.get(id),addLayer:l=>layers.set(l.id,l),removeLayer:id=>layers.delete(id),jumpTo(o){this.camera=o}};
  const provider={watchPosition(cb){watches++;callback=cb;queueMicrotask(()=>cb({coords:{longitude:114.1,latitude:22.5,accuracy:8,heading:45},timestamp:1234}));return 1},clearWatch(){clears++}};
  const service=createLocationService(map,{geolocation:provider,permissions:null,orientation:null,target:null});
  assert.equal(watches,0);
  assert.equal(await service.call('getUserLocation',{}),null);
  assert.equal(await service.call('setUserLocationEnabled',{enabled:true}),true);
  assert.deepEqual(await service.call('getUserLocation',{}),{longitude:114.1,latitude:22.5,accuracy:8,timestamp:1234});
  await service.call('setUserTrackingMode',{mode:'course'});
  assert.deepEqual(map.camera,{center:[114.1,22.5],bearing:45});
  callback({coords:{longitude:114.2,latitude:22.6,accuracy:9,heading:90},timestamp:5678});
  assert.deepEqual(map.camera,{center:[114.2,22.6],bearing:90});
  assert.equal(await service.call('isUserLocationEnabled',{}),true);
  await service.call('setUserLocationEnabled',{enabled:false});
  assert.equal(await service.call('getUserLocation',{}),null);
  assert.equal(clears,1);assert.equal(layers.size,0);assert.equal(sources.size,0);
  service.dispose();
});
test('location respects denied permission and does not touch provider',async()=>{
  const map={on(){},off(){},getLayer(){},getSource(){}};
  const service=createLocationService(map,{geolocation:{watchPosition(){throw Error('should not call')}},permissions:{query:async()=>({state:'denied'})}});
  await assert.rejects(service.call('setUserLocationEnabled',{enabled:true}),{code:'PERMISSION_REQUIRED'});
  service.dispose();
});
