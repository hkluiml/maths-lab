const close=(x,y)=>Math.abs(x-y)<1e-6;
for(let v=30;v<=120;v+=10){
 for(let w=180;w<=320;w+=10){
  let last=0;
  for(let b=HIGH;b>=LOW;b-=7){
   let z=waterAt(w,v,b);
   assert(z>=last-1e-6&&z<=w+v+1e-6&&z>=w-1e-6&&z<500,'monotone');
   assert(close(z-immersed(v,b,z),w),'water conservation');
   last=z;
   cases++
  }
  assert(waterAt(w,v,HIGH)===w&&waterAt(w,v,LOW)===w+v,'whole stone');
  const mid=spillAt({w,v},w+v*.45-crystalH(v)*.5);
  assert(!mid.full&&mid.inside>0&&mid.inside<v,'partial');
 }
 let prior=0;
 for(let b of [HIGH,330,280,340,200,LOW,HIGH,LOW]){
  const r=spillAt({w:SPILL,spout:true,v},b,prior);
  assert(r.d>=prior&&r.z<=SPILL+1e-6&&close(r.z-r.inside+r.d,SPILL),'outflow');
  if(b===LOW)assert(r.full&&r.d===v,'full displacement');
  prior=r.d;cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<240;i++){
 const q=tideTask(l);
 assert(q.v>=30&&q.v<=120&&q.v%10===0&&q.w%10===0&&q.w+q.v<=500,'readable');
 assert(q.spout===(l===2)&&(!q.spout||q.w===SPILL),'mode');
 cases++
}
