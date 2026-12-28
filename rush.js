// Shared rush reports, stored in Supabase through two database functions (see setup.sql).
{
const {url,key}=window.GLB_CONFIG||{};
if(url&&key){
  let me;
  try{me=localStorage.getItem('glb-device');if(!me){me=crypto.randomUUID();localStorage.setItem('glb-device',me)}}catch(e){me=crypto.randomUUID()}
  const call=async(fn,body)=>{
    const r=await fetch(url.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!r.ok)throw new Error('rush '+r.status);
    return r.status===204?null:r.json();
  };
  let tell=null;
  const load=async()=>{
    const rows=await call('get_rush',{p_id:me});
    tell({docs:rows.map((x,i)=>({id:x.mine?me:'other'+i,data:()=>({day:x.day,meal:x.meal,level:x.level,at:Number(x.at),count:x.count})}))});
  };
  window.GLB_RUSH={me,db:{
    collection:()=>({onSnapshot:(ok,bad)=>{tell=ok;load().catch(bad);setInterval(()=>{if(!document.hidden)load().catch(()=>{})},15000)}}),
    doc:()=>({set:async v=>{await call('report_rush',{p_id:me,p_day:v.day,p_meal:v.meal,p_level:v.level});load().catch(()=>{})}})
  }};
}
}
