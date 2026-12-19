for(let l=0;l<3;l++)for(let i=0;i<300;i++){
 let s=cubeTask(l),{w,d,h}=s,n=Math.max(...h);
 let v=0;
 for(let k=0;k<d;k++)for(let j=0;j<w;j++){
  const a=l===0?n:l===1?Math.min(n,w-j):j<Math.ceil(w/2)||k<Math.floor(d/2)?n:0;
  v+=a;assert(a===s.h[k*w+j],'height')
 }
 assert(v===volumeOf(s)&&layerCounts(s).reduce((a,b)=>a+b)===v,'volume');
 for(let angle of [0,Math.PI*.5,i*.17]){
  const r=boxPlan(s,angle,false,.69,0);
  assert(r.box.every(Number.isFinite)&&r.box[2]>0&&r.box[3]>0,'finite bounds');
  assert(r.shapes.filter(f=>f.z>=0&&!f.face).length===v,'separated layers');
  const k=rand(1,n),l=boxPlan(s,angle,false,0,k);
  assert(l.shapes.filter(f=>f.z>=0&&!f.face).length===layerCounts(s)[k-1],'one level')
 }
 cases++
}
