import { API_CONTRACT } from './api-contract.js';

/** Pass the nvue component ref after mount, and forward its mapEvent to handleMapEvent.
 * Every named method returns a Promise<Result>, identical to the UTS/H5 portable API.
 */
export function createNvuePortableMap(component, timeoutMs = 25000) {
  const pending = new Map();
  let disposed=false;
  const failure=(code,message)=>({ok:false,code,message});
  const api={
    invoke(command,args={}) {
      if(disposed)return Promise.resolve(failure('MAP_DISPOSED','Map was disposed'));
      return new Promise(resolve=>{
        let id;
        try{id=component.executePortableAsync(command,JSON.stringify(args));}
        catch(error){resolve(failure('INVALID_OPERATION',String(error)));return;}
        if(typeof id!=='string'||!id){resolve(failure('MAP_NOT_READY','Wait for mapready'));return;}
        const timer=setTimeout(()=>{pending.delete(id);resolve(failure('TIMEOUT','Map command timed out'))},timeoutMs);
        pending.set(id,{resolve,timer});
      });
    },
    handleMapEvent(event){
      const detail=event?.detail??event;
      if(detail?.type!=='commandresult')return false;
      let data;
      try{data=JSON.parse(detail.json)}catch{return false;}
      const entry=pending.get(data.requestId);
      if(!entry)return false;
      pending.delete(data.requestId);clearTimeout(entry.timer);
      entry.resolve(data.response??failure('INVALID_OPERATION','Invalid renderer response'));
      return true;
    },
    dispose(){
      disposed=true;
      for(const entry of pending.values()){
        clearTimeout(entry.timer);entry.resolve(failure('MAP_DISPOSED','Map was disposed'));
      }
      pending.clear();
    },
    getBackend(){return api.invoke('getBackend');},
    getCapabilities(){return api.invoke('getCapabilities');}
  };
  for(const [name,params] of Object.entries(API_CONTRACT)){
    api[name]=(...args)=>api.invoke(name,Object.fromEntries(params.map((p,i)=>[p.name,args[i]===undefined?p.default:args[i]])));
  }
  return api;
}
