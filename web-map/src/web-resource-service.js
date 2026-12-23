import {error,publicURL,normalizeRegion,planRegion,tiledSource,tileResources} from './offline-plan.js';

export const RESOURCE_METHODS=[
  'createOfflineRegion','listOfflineRegions','getOfflineRegionStatus','resumeOfflineRegion','pauseOfflineRegion','deleteOfflineRegion',
  'setTileCacheEnabled','getTileCacheEnabled','setPrefetchesTiles','getPrefetchesTiles'
];
const DB='maplibre-uts-offline-v1',STORE='regions';
const PREFIX='maplibre-uts-region-v1:',AMBIENT='maplibre-uts-ambient-v1';
const MAX_ITEM=16*1024*1024,AMBIENT_MAX=64*1024*1024,AMBIENT_COUNT=256,LEASE=45000;
const safeValue=read=>{try{return read()}catch{return undefined;}};
const uid=()=>globalThis.crypto?.randomUUID?.()??(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
const responseError=e=>({ok:false,code:e.code??'INVALID_OPERATION',message:e.message??String(e)});
const byteSize=response=>Number(response.headers.get('x-maplibre-uts-size')??response.headers.get('content-length')??0);
const noStore=response=>/(?:^|[,\s])(?:no-store|private|no-cache|must-revalidate)(?:$|[,\s=])/i.test(response.headers.get('cache-control')??'');
function isFresh(response){
  if(!response||noStore(response))return false;
  const time=Number(response.headers.get('x-maplibre-uts-fetched-at'));
  if(!Number.isFinite(time)||time<=0)return false;
  const cc=response.headers.get('cache-control')??'';
  const age=cc.match(/(?:^|[,\s])max-age=(\d+)/i);
  const expiry=age?time+Number(age[1])*1000:Date.parse(response.headers.get('expires')??'');
  return Date.now()<(Number.isFinite(expiry)?expiry:time+300000);
}
const hasAuth=params=>params?.credentials==='include'||Object.keys(params?.headers??{}).some(k=>/^(authorization|cookie)$/i.test(k));
const checkAbort=signal=>{if(signal?.aborted)throw error('ABORTED','Operation cancelled');};
function required(v,name){if(typeof v!=='string'||!v.trim())throw error('INVALID_ARGUMENT',name+' required');return v;}
function bool(v){if(typeof v!=='boolean')throw error('INVALID_ARGUMENT','enabled must be boolean');return v;}
function requestPromise(request){return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}

function absoluteTemplate(value,base){
  if(typeof value!=='string'||/^(data|blob):/i.test(value))return value;
  try{
    const url=new URL(value,base);
    if(!['http:','https:'].includes(url.protocol))return value;
    return url.href.replace(/%7B([a-z0-9_-]+)%7D/gi,'{$1}');
  }catch{return value;}
}
function normalizeDocument(value,kind,url){
  if(!value||typeof value!=='object')return value;
  if(kind==='Style'&&value.version===8){
    const result=structuredClone(value);
    for(const spec of Object.values(result.sources??{})){
      if(spec.url)spec.url=absoluteTemplate(spec.url,url);
      if(Array.isArray(spec.tiles))spec.tiles=spec.tiles.map(v=>absoluteTemplate(v,url));
      if(spec.type==='geojson'&&typeof spec.data==='string')spec.data=absoluteTemplate(spec.data,url);
    }
    if(typeof result.sprite==='string')result.sprite=absoluteTemplate(result.sprite,url);
    else if(Array.isArray(result.sprite))result.sprite=result.sprite.map(v=>({...v,url:absoluteTemplate(v.url,url)}));
    if(typeof result.glyphs==='string')result.glyphs=absoluteTemplate(result.glyphs,url);
    return result;
  }
  if(kind==='Source'&&Array.isArray(value.tiles))return {...value,tiles:value.tiles.map(v=>absoluteTemplate(v,url))};
  return value;
}

function makeStore(idb){
  let promise;
  function open(){
    if(!idb)throw error('STORAGE_UNAVAILABLE','IndexedDB is unavailable');
    if(!promise)promise=new Promise((resolve,reject)=>{
      const request=idb.open(DB,1);
      request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE,{keyPath:'id'})};
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(error('STORAGE_UNAVAILABLE','Offline database is blocked'));
    }).catch(e=>{promise=null;throw e;});
    return promise;
  }
  async function transact(mode,work){
    const db=await open();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(STORE,mode);let result;
      tx.oncomplete=()=>resolve(result);
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error??error('STORAGE_UNAVAILABLE','Offline metadata transaction aborted'));
      try{work(tx.objectStore(STORE),value=>{result=value;},tx);}
      catch(e){try{tx.abort()}catch{};reject(e);}
    });
  }
  return {
    list:()=>transact('readonly',(store,done)=>{const r=store.getAll();r.onsuccess=()=>done(r.result)}),
    get:id=>transact('readonly',(store,done)=>{const r=store.get(id);r.onsuccess=()=>done(r.result)}),
    put:region=>transact('readwrite',(store,done)=>{store.put(region);done(region);}),
    remove:id=>transact('readwrite',(store,done)=>{store.delete(id);done(true)}),
    update:(id,fn)=>transact('readwrite',(store,done,tx)=>{
      const r=store.get(id);
      r.onsuccess=()=>{try{
        if(!r.result)throw error('INVALID_OPERATION','Offline region not found');
        const value=fn(r.result);store.put(value);done(value);
      }catch(e){done({__error:responseError(e)});/* no mutation committed */}}
    }).then(value=>{if(value?.__error)throw error(value.__error.code,value.__error.message);return value;}),
    close:async()=>{try{(await promise)?.close()}catch{};promise=null;}
  };
}
async function boundedFetch(fetcher,url,signal,max=MAX_ITEM,params={}){
  checkAbort(signal);
  const abort=new AbortController();
  const cancel=()=>abort.abort();
  signal?.addEventListener('abort',cancel,{once:true});
  const timer=setTimeout(()=>abort.abort(),18000);
  try{
    const response=await fetcher(url,{method:'GET',mode:'cors',credentials:hasAuth(params)?params.credentials??'same-origin':'omit',
      headers:params.headers,signal:abort.signal,cache:'no-store'});
    if(!response.ok)throw error('NETWORK_ERROR','Resource HTTP '+response.status);
    if(Number(response.headers.get('content-length'))>max)throw error('RESOURCE_TOO_LARGE','Resource exceeds allowed size');
    let bytes;
    if(response.body?.getReader){
      const reader=response.body.getReader(),chunks=[];let length=0;
      try{
        for(;;){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;
          if(length>max){await reader.cancel();throw error('RESOURCE_TOO_LARGE','Resource exceeds allowed size');}chunks.push(value);}
      }finally{reader.releaseLock();}
      bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    }else{
      bytes=new Uint8Array(await response.arrayBuffer());
      if(bytes.byteLength>max)throw error('RESOURCE_TOO_LARGE','Resource exceeds allowed size');
    }
    const headers=new Headers({ 'x-maplibre-uts-size':String(bytes.byteLength),'x-maplibre-uts-url':response.url??url,'x-maplibre-uts-fetched-at':String(Date.now()) });
    for(const key of ['content-type','cache-control','expires','etag']){const v=response.headers.get(key);if(v)headers.set(key,v);}
    return new Response(bytes,{status:200,headers});
  }catch(e){
    if(signal?.aborted)throw error('ABORTED','Operation cancelled');
    if(abort.signal.aborted)throw error('TIMEOUT','Resource fetch timed out');
    throw e;
  }finally{clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
}

export function createWebResourceService({
  addProtocol,removeProtocol,cacheStorage=safeValue(()=>globalThis.caches),idb=safeValue(()=>globalThis.indexedDB),
  fetcher=globalThis.fetch?.bind(globalThis),base=globalThis.location?.href,emit=()=>{}
}={}){
  const protocol='maplibre-uts-cache-'+uid().replace(/[^a-z0-9-]/gi,'').toLowerCase();
  const store=makeStore(idb),owner=uid(),active=new Map(),starting=new Set();
  let disposed=false,cacheEnabled=false,prefetchEnabled=false,map=null,prefetchTimer=null,prefetchAbort=null;
  let ambientWrites=Promise.resolve();
  const cacheAvailable=()=>!!cacheStorage&&!!fetcher&&globalThis.isSecureContext!==false;
  const offlineAvailable=()=>cacheAvailable()&&!!idb;
  const requireStorage=(offline=false)=>{if(!(offline?offlineAvailable():cacheAvailable()))throw error('STORAGE_UNAVAILABLE','Secure browser persistent storage is unavailable');};
  const regionCache=id=>PREFIX+id;
  const safeEmit=(type,data)=>{if(!disposed)emit(type,data);};
  const finish=(op,data)=>safeEmit('offlineresult',{operationId:op,response:{ok:true,data}});
  const fail=(op,e)=>safeEmit('offlineresult',{operationId:op,response:responseError(e)});
  const publicRegion=r=>{
    const {leaseOwner,leaseUntil,namespace,...rest}=r;
    return {...rest,active:!!r.active&&leaseUntil>Date.now()};
  };
  const regionStatus=r=>({id:r.id,active:!!r.active&&r.leaseUntil>Date.now(),complete:!!r.complete,
    completedResources:r.completedResources??0,requiredResources:r.requiredResources??0,
    completedBytes:r.completedBytes??0,completedTiles:r.completedTiles??0,
    requiredResourcesPrecise:!!r.requiredResourcesPrecise,coverage:r.coverage??null,
    ...(r.limitReached?{limitReached:true}:{}),...(r.lastError?{message:r.lastError}:{})});
  function transformRequest(url,resourceType){
    if(!cacheAvailable())return {url};
    try{
      // Do not intercept local data/blob or custom protocols.
      const resolved=publicURL(url,base);
      return {url:protocol+'://'+encodeURIComponent(resolved)+'/'+encodeURIComponent(resourceType??'Unknown')};
    }catch{return {url};}
  }
  function decode(url){
    const raw=url.slice((protocol+'://').length);
    const i=raw.lastIndexOf('/');
    return {url:decodeURIComponent(raw.slice(0,i)),kind:decodeURIComponent(raw.slice(i+1))};
  }
  async function regionHit(url){
    if(!offlineAvailable())return null;
    // Do not consult caches belonging to another application on this origin.
    let regions;
    try{regions=await store.list()}catch{return null;}
    for(const r of regions){
      try{if(!await cacheStorage.has(regionCache(r.id)))continue;const hit=await (await cacheStorage.open(regionCache(r.id))).match(url);if(hit)return hit;}catch{/* eviction / quota */}
    }
    return null;
  }
  async function ambientHit(url){
    if(!cacheEnabled||!cacheAvailable())return null;
    try{return await (await cacheStorage.open(AMBIENT)).match(url)??null;}catch{return null;}
  }
  async function putAmbient(url,response){
    if(!cacheEnabled||!cacheAvailable()||noStore(response))return;
    const size=byteSize(response);if(!size||size>MAX_ITEM)return;
    try{
      const cache=await cacheStorage.open(AMBIENT);
      await cache.delete(url);
      const keys=await cache.keys();let total=0;
      const entries=[];
      for(const key of keys){const r=await cache.match(key);const n=r?byteSize(r):0;entries.push([key,n]);total+=n;}
      while(entries.length>=AMBIENT_COUNT||total+size>AMBIENT_MAX){
        const [key,n]=entries.shift()??[];if(!key)break;
        await cache.delete(key);total-=n;
      }
      if(cacheEnabled&&!disposed)await cache.put(url,response);
    }catch{/* Ambient cache is best effort; do not break online rendering on quota errors. */}
  }
  function enqueueAmbient(url,response){
    if(cacheEnabled&&!disposed){
      ambientWrites=ambientWrites.then(()=>putAmbient(url,response)).catch(()=>{});
      // Deliberately await in prefetch path so storage remains bounded even for rapid requests.
      return ambientWrites;
    }
    return Promise.resolve();
  }
  async function loadResource(params,abortController){
    if(disposed)throw error('MAP_DISPOSED','Map was disposed');
    const {url,kind}=decode(params.url);
    const signal=abortController?.signal;
    checkAbort(signal);
    let response=hasAuth(params)?null:await regionHit(url);
    let stale=null;
    if(!response&&!hasAuth(params)){
      const ambient=await ambientHit(url);
      if(isFresh(ambient))response=ambient;
      else if(ambient&&!noStore(ambient))stale=ambient;
    }
    let cached=!!response;
    if(!response){
      try{
        response=await boundedFetch(fetcher,url,signal,MAX_ITEM,params);
        if(cacheEnabled&&!hasAuth(params)&&!noStore(response))enqueueAmbient(url,response.clone());
      }catch(e){
        if(!stale||signal?.aborted)throw e;
        response=stale;cached=true;
      }
    }
    checkAbort(signal);
    const data=params.type==='json'?normalizeDocument(await response.json(),kind,response.headers.get('x-maplibre-uts-url')||url):params.type==='string'?await response.text():await response.arrayBuffer();
    return {data,cacheControl:cached?'max-age=3600':response.headers.get('cache-control'),expires:response.headers.get('expires'),etag:response.headers.get('etag')??undefined};
  }
  if(addProtocol)addProtocol(protocol,loadResource);
  async function acquire(id){
    requireStorage(true);
    return store.update(id,r=>{
      if(r.leaseOwner&&r.leaseOwner!==owner&&r.leaseUntil>Date.now())throw error('REGION_IN_USE','Offline region is being operated by another page');
      return {...r,leaseOwner:owner,leaseUntil:Date.now()+LEASE};
    });
  }
  async function persist(id,patch,release=false){
    return store.update(id,r=>{
      if(r.leaseOwner!==owner)throw error('REGION_IN_USE','Offline region lease lost');
      return {...r,...patch,leaseOwner:release?null:owner,leaseUntil:release?0:Date.now()+LEASE};
    });
  }
  async function download(initial,signal){
    const id=initial.id,cache=await cacheStorage.open(regionCache(id));
    let completedResources=0,completedBytes=0,completedTiles=0,requiredResources=0,precise=false,coverage=null;
    const counted=new Set();let lastReport=0;
    async function report(extra={},force=false){
      const current=await persist(id,{active:true,complete:false,completedResources,completedBytes,completedTiles,
        requiredResources,requiredResourcesPrecise:precise,coverage,...extra});
      if(force||Date.now()-lastReport>120){safeEmit('offlineprogress',regionStatus(current));lastReport=Date.now();}
    }
    async function downloadOne(url,isTile=false){
      checkAbort(signal);
      let response=await cache.match(url);
      if(!response){
        const remaining=initial.maxBytes-completedBytes;
        if(remaining<=0)throw error('OFFLINE_LIMIT_REACHED','Region storage limit reached');
        try{response=await boundedFetch(fetcher,url,signal,Math.min(MAX_ITEM,remaining));}
        catch(e){if(e.code==='RESOURCE_TOO_LARGE'&&remaining<=MAX_ITEM)throw error('OFFLINE_LIMIT_REACHED','Region storage limit reached');throw e;}
        if(noStore(response))throw error('CACHE_FORBIDDEN','Resource provider disallows persistent caching');
        checkAbort(signal);
        await cache.put(url,response.clone());
      }
      if(!counted.has(url)){
        const size=byteSize(response);
        if(completedBytes+size>initial.maxBytes)throw error('OFFLINE_LIMIT_REACHED','Region storage limit reached');
        counted.add(url);completedResources++;completedBytes+=size;if(isTile)completedTiles++;
        await report();
      }
      return response;
    }
    try{
      await report({},true);
      const plan=await planRegion(initial,async url=>{
        const response=await downloadOne(url);
        const data=await response.json();
        return normalizeDocument(data,data?.version===8?'Style':'Source',response.headers.get('x-maplibre-uts-url')||url);
      });
      requiredResources=plan.requiredResources;precise=true;coverage=plan.coverage;
      await report({},true);
      // Counts here include metadata and assets. For a precise tile count use tile URL membership collected from sources.
      for(const url of plan.resources)await downloadOne(url,plan.tileURLs?.has(url)??false);
      checkAbort(signal);
      if(completedResources!==requiredResources)throw error('INCOMPLETE_REGION','Offline resource count mismatch');
      const complete=await persist(id,{active:false,complete:true,completedResources,completedBytes,completedTiles,requiredResources,requiredResourcesPrecise:true,coverage,lastError:null,limitReached:false},true);
      safeEmit('offlineprogress',regionStatus(complete));
    }catch(e){
      const stopped=e.code==='ABORTED';
      const status=await persist(id,{active:false,complete:false,completedResources,completedBytes,completedTiles,requiredResources,requiredResourcesPrecise:precise,coverage,
        lastError:stopped?null:e.message,limitReached:e.code==='OFFLINE_LIMIT_REACHED'},true).catch(()=>null);
      if(status)safeEmit('offlineprogress',regionStatus(status));
      if(!stopped)safeEmit('offlineerror',{id,code:e.code??'INVALID_OPERATION',message:e.message});
    }finally{active.delete(id);}
  }
  async function resume(op,id){
    if(active.has(id)){finish(op,true);return;}
    if(starting.has(id))throw error('REGION_IN_USE','Offline region is starting');
    starting.add(id);
    let owned=false,startedTask=false;
    try{
      const region=await acquire(id);owned=true;
      if(disposed)throw error('MAP_DISPOSED','Map was disposed');
      if(region.complete){
        const exists=await cacheStorage.has(regionCache(id));
        const count=exists?(await (await cacheStorage.open(regionCache(id))).keys()).length:0;
        if(count===(region.requiredResources??-1)){
          await persist(id,{active:false},true);owned=false;finish(op,true);safeEmit('offlineprogress',regionStatus(region));return;
        }
      }
      const abort=new AbortController();
      const started=await persist(id,{active:true,complete:false,lastError:null,limitReached:false});
      if(disposed)throw error('MAP_DISPOSED','Map was disposed');
      const task={abort,promise:null};active.set(id,task);startedTask=true;
      task.promise=download(started,abort.signal).catch(async e=>{
        active.delete(id);
        await persist(id,{active:false,lastError:e.message},true).catch(()=>{});
        safeEmit('offlineerror',{id,code:e.code??'INVALID_OPERATION',message:e.message});
      });
      finish(op,true);
    }finally{
      starting.delete(id);
      if(owned&&!startedTask)await persist(id,{active:false},true).catch(()=>{});
      if(disposed&&!starting.size&&!active.size)store.close();
    }
  }
  async function pause(id){
    if(starting.has(id))throw error("REGION_IN_USE","Offline region is starting; retry after the result");
    const task=active.get(id);
    if(task){task.abort.abort();await task.promise;return true;}
    await acquire(id);await persist(id,{active:false},true);return true;
  }
  async function remove(id){
    await pause(id);
    await acquire(id);
    try{await cacheStorage.delete(regionCache(id));await store.remove(id);return true;}
    catch(e){await persist(id,{active:false,lastError:e.message},true).catch(()=>{});throw e;}
  }
  function schedule(command,args){
    requireStorage(true);
    // Validate creation synchronously, like the Native API, before issuing an operation ID.
    const region=command==='createOfflineRegion'?normalizeRegion(args.options,base):null;
    const id=command==='createOfflineRegion'||command==='listOfflineRegions'?null:required(args.id,'id');
    const operationId=uid();
    setTimeout(async()=>{
      if(disposed)return;
      try{
        if(region){const r={...region,id:uid(),namespace:'maplibre-uts-web-v1',active:false,complete:false,createdAt:Date.now(),leaseOwner:null,leaseUntil:0};
          await store.put(r);finish(operationId,publicRegion(r));}
        else if(command==='listOfflineRegions')finish(operationId,(await store.list()).map(publicRegion));
        else if(command==='getOfflineRegionStatus'){
          const r=await store.get(id);if(!r)throw error('INVALID_OPERATION','Offline region not found');
          const status=regionStatus(r);
          if(status.complete){
            const exists=await cacheStorage.has(regionCache(id));
            const count=exists?(await (await cacheStorage.open(regionCache(id))).keys()).length:0;
            if(count!==status.requiredResources){status.complete=false;status.evicted=true;}
          }
          finish(operationId,status);
        }else if(command==='resumeOfflineRegion')await resume(operationId,id);
        else if(command==='pauseOfflineRegion')finish(operationId,await pause(id));
        else if(command==='deleteOfflineRegion')finish(operationId,await remove(id));
      }catch(e){fail(operationId,e);}
    },0);
    return {operationId};
  }
  async function prefetch(){
    if(!prefetchEnabled||!cacheEnabled||!map||disposed||!map.isStyleLoaded())return;
    prefetchAbort?.abort();
    const abort=new AbortController();prefetchAbort=abort;
    try{
      const b=map.getBounds(),zoom=Math.max(0,Math.floor(map.getZoom())-1);
      const region={bounds:[[Math.max(-180,b.getWest()),Math.max(-85.051129,b.getSouth())],[Math.min(180,b.getEast()),Math.min(85.051129,b.getNorth())]],
        minZoom:zoom,maxZoom:zoom,pixelRatio:globalThis.devicePixelRatio||1};
      if(region.bounds[0][0]>=region.bounds[1][0]||region.bounds[0][1]>=region.bounds[1][1])return;
      const style=map.getStyle();let count=0;
      for(const source of Object.values(style.sources??{})){
        if(count>=64||abort.signal.aborted)break;
        if(!['vector','raster','raster-dem'].includes(source.type))continue;
        try{
          const spec=await tiledSource(source,map.getStyleUrl?.()??base,async url=>{
            const hit=await ambientHit(url)??await regionHit(url);
            if(hit)return hit.json();
            const response=await boundedFetch(fetcher,url,abort.signal);
            if(!noStore(response))await enqueueAmbient(url,response.clone());
            return response.json();
          });
          for(const url of tileResources(spec,region,{limit:64-count,prefetch:true})){
            if(abort.signal.aborted||!prefetchEnabled||!cacheEnabled)break;
            count++;
            if(await regionHit(url)||isFresh(await ambientHit(url)))continue;
            const response=await boundedFetch(fetcher,url,abort.signal);
            if(!noStore(response))await enqueueAmbient(url,response);
          }
        }catch{/* Prefetch is optional; failures never obstruct actual map rendering. */}
      }
    }finally{if(prefetchAbort===abort)prefetchAbort=null;}
  }
  const onMove=()=>{if(prefetchEnabled&&cacheEnabled){clearTimeout(prefetchTimer);prefetchTimer=setTimeout(()=>{if(!disposed)prefetch().catch(()=>{})},500);}};
  function stopPrefetch(){prefetchEnabled=false;clearTimeout(prefetchTimer);prefetchAbort?.abort();}
  return {
    transformRequest,
    supports(command){return RESOURCE_METHODS.includes(command)&&(command.includes('OfflineRegion')?offlineAvailable():cacheAvailable());},
    attachMap(value){map=value;map.on('moveend',onMove);},
    async call(command,args){
      if(disposed)throw error('MAP_DISPOSED','Map was disposed');
      switch(command){
        case 'getTileCacheEnabled':return cacheEnabled;
        case 'setTileCacheEnabled':requireStorage();cacheEnabled=bool(args.enabled);if(!cacheEnabled)stopPrefetch();return true;
        case 'getPrefetchesTiles':return prefetchEnabled;
        case 'setPrefetchesTiles':
          requireStorage();if(!bool(args.enabled)){stopPrefetch();return true;}
          if(!cacheEnabled)throw error('CACHE_DISABLED','Enable tile cache before prefetch');
          prefetchEnabled=true;onMove();return true;
        default:return schedule(command,args);
      }
    },
    pause(){stopPrefetch();for(const task of active.values())task.abort.abort();},
    dispose(){
      if(disposed)return;disposed=true;stopPrefetch();map?.off('moveend',onMove);map=null;
      const tasks=[...active.values()];for(const task of tasks)task.abort.abort();
      Promise.allSettled(tasks.map(task=>task.promise)).finally(()=>{if(!starting.size)store.close();});
      removeProtocol?.(protocol);
    }
  };
}
