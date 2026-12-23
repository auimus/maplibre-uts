/** A genuine browser/Android WebView foreground location provider; no simulated coordinates. */
export const LOCATION_METHODS = [
  'setUserLocationEnabled','isUserLocationEnabled','getUserLocation','setUserTrackingMode','getUserTrackingMode'
];
const SOURCE='org.maplibre.annotations.uts-location';
const LAYER='org.maplibre.annotations.uts-location-dot';
const failure=(code,message)=>Object.assign(new Error(message),{code});
const safeValue=read=>{try{return read()}catch{return undefined;}}

export function createLocationService(map,{
  geolocation=safeValue(()=>globalThis.navigator?.geolocation),
  permissions=safeValue(()=>globalThis.navigator?.permissions),
  orientation=safeValue(()=>globalThis.DeviceOrientationEvent),
  target=globalThis.window,
  emit=()=>{}
}={}){
  let watch=null, enabled=false, disposed=false, position=null, mode='none', heading=null, generation=0, waiting=null,startPromise=null;
  let styleReady=map.isStyleLoaded?.()===true;
  const ensure=()=>{if(disposed)throw failure('MAP_DISPOSED','Map was disposed');};
  function updateMarker(){
    if(!enabled||!position||!styleReady)return;
    try{
    const data={type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry:{type:'Point',coordinates:[position.longitude,position.latitude]}}]};
    if(!map.getSource(SOURCE))map.addSource(SOURCE,{type:'geojson',data});
    else map.getSource(SOURCE).setData(data);
    if(!map.getLayer(LAYER))map.addLayer({id:LAYER,type:'circle',source:SOURCE,paint:{
      'circle-radius':8,'circle-color':'#1976d2','circle-stroke-width':3,'circle-stroke-color':'#ffffff'
    }});
    }catch{/* A style swap can temporarily invalidate the overlay; style.load will restore it. */}
  }
  function removeMarker(){
    try{
      if(map.getLayer(LAYER))map.removeLayer(LAYER);
      if(map.getSource(SOURCE))map.removeSource(SOURCE);
    }catch{/* style may already have been destroyed/replaced */}
  }
  function follow(){
    if(!enabled||!position||mode==='none')return;
    const opts={center:[position.longitude,position.latitude]};
    if(mode==='heading'&&heading!=null)opts.bearing=heading;
    if(mode==='course'&&position.course!=null)opts.bearing=position.course;
    map.jumpTo(opts);
  }
  function onOrientation(e){
    let value=Number.isFinite(e.webkitCompassHeading)?e.webkitCompassHeading:
      (e.absolute===true&&Number.isFinite(e.alpha)?(360-e.alpha)%360:null);
    if(value==null)return;
    heading=(value+360)%360;
    if(mode==='heading')follow();
  }
  function removeOrientation(){
    target?.removeEventListener('deviceorientationabsolute',onOrientation);
    target?.removeEventListener('deviceorientation',onOrientation);
    heading=null;
  }
  const onStyle=()=>{styleReady=true;updateMarker();};
  const onDrag=()=>{if(mode!=='none'){mode='none';removeOrientation();}};
  map.on('style.load',onStyle);
  map.on('dragstart',onDrag);

  function stop(){
    generation++;
    if(watch!=null){geolocation?.clearWatch(watch);watch=null;}
    if(waiting){const cancel=waiting;waiting=null;cancel();}
    enabled=false;position=null;mode='none';removeOrientation();removeMarker();
  }
  function start(){
    ensure();
    if(enabled&&watch!=null)return Promise.resolve(true);
    if(startPromise)return startPromise;
    const version=++generation;
    const task=startInternal(version);
    startPromise=task.finally(()=>{startPromise=null;});
    return startPromise;
  }
  async function startInternal(version){
    ensure();
    if(!geolocation)throw failure('LOCATION_UNAVAILABLE','Browser geolocation is unavailable');
    if(globalThis.isSecureContext===false)throw failure('PERMISSION_REQUIRED','Location requires HTTPS or a secure local origin');
    // Only check/request after the application explicitly invokes setUserLocationEnabled(true).
    if(permissions?.query){
      const permission=await permissions.query({name:'geolocation'}).catch(()=>null);
      if(permission?.state==='denied')throw failure('PERMISSION_REQUIRED','Foreground location permission is denied');
    }
    ensure();
    if(version!==generation)throw failure('LOCATION_UNAVAILABLE','Location request cancelled');
    return new Promise((resolve,reject)=>{
      let settled=false;
      const finish=(error)=>{
        if(settled)return;settled=true;clearTimeout(timer);waiting=null;
        if(error)reject(error);else resolve(true);
      };
      const timer=setTimeout(()=>{
        if(version!==generation)return finish(failure('MAP_DISPOSED','Location request cancelled'));
        finish(failure('LOCATION_UNAVAILABLE','No location fix within 15 seconds'));
        stop();
      },15000);
      waiting=()=>finish(failure('LOCATION_UNAVAILABLE','Location request cancelled'));
      try{
        watch=geolocation.watchPosition(value=>{
          if(disposed||version!==generation)return;
          const c=value.coords;
          if(!Number.isFinite(c.longitude)||!Number.isFinite(c.latitude)||!Number.isFinite(c.accuracy))return;
          const timestamp=Number.isFinite(value.timestamp)?value.timestamp:Date.now();
          position={longitude:c.longitude,latitude:c.latitude,accuracy:c.accuracy,timestamp,
            course:Number.isFinite(c.heading)?c.heading:null};
          enabled=true;finish();updateMarker();follow();
        },error=>{
          if(disposed||version!==generation)return;
          const code=error.code===1?'PERMISSION_REQUIRED':'LOCATION_UNAVAILABLE';
          finish(failure(code,error.code===1?'Foreground location permission denied':'Unable to get location'));
          stop();emit('error',{code,message:'Location is unavailable'});
        },{enableHighAccuracy:true,maximumAge:5000,timeout:12000});
      }catch(error){finish(failure('LOCATION_UNAVAILABLE',error.message));stop();}
    });
  }
  async function setMode(value){
    ensure();
    if(!['none','follow','heading','course'].includes(value))throw failure('INVALID_ARGUMENT','Unknown tracking mode');
    if(value!=='none'&&!enabled)throw failure('PERMISSION_REQUIRED','Enable user location first');
    removeOrientation();
    if(value==='heading'){
      if(!orientation||!target)throw failure('SENSOR_UNAVAILABLE','Absolute device heading is unavailable');
      if(typeof orientation.requestPermission==='function'){
        const permission=await orientation.requestPermission().catch(()=>null);
        if(permission!=='granted')throw failure('PERMISSION_REQUIRED','Heading sensor permission required');
      }
      ensure();
      target.addEventListener('deviceorientationabsolute',onOrientation);
      target.addEventListener('deviceorientation',onOrientation);
      // On hardware without an absolute compass, follow position until heading data arrives.
    }
    mode=value;follow();return true;
  }
  return {
    available:!!geolocation,
    async call(command,args){
      ensure();
      switch(command){
        case 'setUserLocationEnabled':
          if(typeof args.enabled!=='boolean')throw failure('INVALID_ARGUMENT','enabled must be boolean');
          if(!args.enabled){stop();return true;}return start();
        case 'isUserLocationEnabled':return enabled;
        case 'getUserLocation':return position?{longitude:position.longitude,latitude:position.latitude,accuracy:position.accuracy,timestamp:position.timestamp}:null;
        case 'setUserTrackingMode':return setMode(args.mode);
        case 'getUserTrackingMode':return mode;
        default:throw failure('UNSUPPORTED_COMMAND',command);
      }
    },
    pause(){if(!disposed)stop();},
    dispose(){if(!disposed){stop();disposed=true;map.off('style.load',onStyle);map.off('dragstart',onDrag);}}
  };
}
