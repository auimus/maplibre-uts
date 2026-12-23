import {AttributionControl,LogoControl,NavigationControl} from 'maplibre-gl';

// These are owned by this adapter; applications may still add their own controls.
export function createPortableControls(map){
  const values={compass:true,logo:false,attribution:true};
  const instances={};
  function install(key){
    if(instances[key])map.removeControl(instances[key]);
    delete instances[key];
    if(key==='compass')instances[key]=new NavigationControl({showCompass:values.compass,showZoom:true});
    else if(key==='logo'&&values.logo)instances[key]=new LogoControl();
    else if(key==='attribution'&&values.attribution)instances[key]=new AttributionControl({compact:true});
    if(instances[key])map.addControl(instances[key]);
  }
  for(const key of Object.keys(values))install(key);
  return {get:key=>values[key],set(key,value){if(values[key]!==value){values[key]=value;install(key)}}};
}
