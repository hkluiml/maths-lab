function areaP(v){
 return Math.abs(v.reduce((s,[x,y],i)=>{const [u,w]=v[(i+1)%v.length];return s+x*w-y*u},0))
}
function simpleP(v){
 let edges=v.map((p,i)=>[p,v[(i+1)%v.length]]);
 function linear(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){
  if((i+1)%v.length===j||(j+1)%v.length===i)continue;
  const [a,b]=edges[i],[c,d]=edges[j];
  const f=detP(a,b,c),g=detP(a,b,d);
  if(f===g)continue;
  const t=f/(f-g);if(t<0||t>1)continue;
  const m=linear(c,d,t);
  if([0,1].every(k=>m[k]>=Math.min(a[k],b[k])-1e-6&&m[k]<=Math.max(a[k],b[k])+1e-6))return false
 }
 return true
}
assert(!legalP([[0,0],[2,2],[-2,2],[2,-2]]),'self touch');
assert(!legalP([[-3,-3],[3,3],[-3,3],[3,-3]]),'cross');
assert(!legalP([[-2,0],[0,0],[2,0],[2,2],[-2,2]]),'middle point is not a vertex');
assert(!legalP([[-3,1],[0,1],[0,1],[3,1]]),'zero side');
for(let k=0;k<4;k++)for(let v of samplesP[k]){
 assert(legalP(v),'default '+JSON.stringify(v));
 assert(areaP(v)>0&&simpleP(v)&&v.length===k+3,'shape');
 for(let i=0;i<v.length;i++)for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
  let w=v.map((p,j)=>j===i?[x,y]:p);
  const good=legalP(w);
  if(good){
   assert(areaP(w)>0&&simpleP(w),'no crossings');
   assert(w.every((a,j)=>detP(a,w[(j+1)%w.length],w[(j+2)%w.length])!==0),'no straight angle')
  }
  assert(snapP(posP(x))===x,'snap');
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<400;i++){
 const q=taskP(l);
 restoreP(q.kind,q.variant,q.points,q.open);
 assert(!q.open||l===2,'closed or open');
 assert(answerP()===(q.open?5:q.kind),'classification');
 if(q.kind===4)assert(sidesP()===0&&ptsP[0][0]>=1&&ptsP[0][0]<=3,'circle');
 else{
  assert(sidesP()===3+q.kind-Number(q.open),'sides');
  assert(legalP(q.points)&&areaP(q.points)===areaP(samplesP[q.kind][q.variant]),'rigid motion');
  assert(JSON.stringify(q.points.map(rotateP).map(rotateP).map(rotateP).map(rotateP))===JSON.stringify(q.points),'rotation identity')
 }
 cases++
}
