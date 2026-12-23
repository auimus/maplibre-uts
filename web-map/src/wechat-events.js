// Only share events with the enclosing mini-program when it is explicitly requested.
// WeChat's web-view message event is batched/delayed; this is not a live command bridge.
export function createWechatEventRelay(enabled) {
  const allowed=new Set(['mapready','styleload','click','error']);
  let active=false;
  const queue=[];
  const send=event=>{
    if(!enabled||!allowed.has(event.type))return;
    if(active){globalThis.wx?.miniProgram?.postMessage({data:event});return;}
    if(queue.length>=16)queue.shift();
    queue.push(event);
  };
  if(enabled){
    function connect(){
      globalThis.wx?.miniProgram?.getEnv(result=>{
        if(!result?.miniprogram)return;
        active=true;
        for(const event of queue.splice(0))send(event);
      });
    }
    if(globalThis.wx?.miniProgram)connect();
    else{
      const script=document.createElement('script');
      script.src='https://res.wx.qq.com/open/js/jweixin-1.6.0.js';
      script.async=true;
      script.onload=connect;
      document.head.appendChild(script);
    }
  }
  return send;
}
