const area=(v)=>Math.abs(v.reduce((a,[x,y],i)=>{const [u,w]=v[(i+1)%v.length];return a+x*w-y*u},0))/2;
function safe(p){
 return p.every(([x,y],i)=>{
  const [u,v]=p[(i+1)%p.length];
  return Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<=16&&y>=0&&y<=8&&(x!==u||y!==v)&&(x===u||y===v||Math.abs(x-u)===Math.abs(y-v))
 })
}
function align(p){const b=rectM(p);return shiftM(p,-b.x,-b.y).map(q=>q.join(',')).sort().join('/')}
function equivalent(a,b){
 return [false,true].some(f=>[0,1,2,3].some(r=>align(rotateM(a,r,f))===align(b)))
}
for(let k=0;k<4;k++)for(let r=0;r<4;r++){
 const p=tileM(k,5,3,r).p,v=boundaryM(p);
 for(let i=0;i<v.length;i++)for(let j=0;j<v.length;j++){
  const pair=chopM(p,i,j);
  if(pair){
   assert(pair.every(t=>t.length>=3&&safe(t)&&area(t)>0),'valid convex pieces');
   assert(area(pair[0])+area(pair[1])===area(p),'conserves area');
   assert(checkM(pair.map(p=>({p})),[{p}])==='ok','exact reassembly');
   assert(pair.every(t=>maskM([{p:t}]).keys.size===4*area(t)),'exact coverage')
  }
  cases++
 }
}
for(let l=0;l<3;l++)for(let n=l===2?1:0;n<3;n++)for(let t=0;t<4;t++)for(let tw=0;tw<4;tw++){
 const q=composeM(l,n,t,tw),a=q.solution,b=q.pieces;
 assert(a.concat(b).every(z=>safe(z.p)),'in board');
 const u=maskM(a),v=maskM(b);
 assert(!u.overlap&&!v.overlap&&u.keys.size===v.keys.size,'no overlap, equal areas');
 assert(checkM(a,a)==='ok'&&checkM(b,a)==='outside'&&checkM(a.concat(a),a)==='overlap','diagnose');
 const parts=l===2?chopM(b[0].p,0,4):b.map(z=>z.p);
 assert(parts.every((p,i)=>equivalent(p,a[i].p)),'solvable by allowed moves');
 assert(area(a[0].p)*4===maskM([a[0]]).keys.size,'mask area');
 cases++
}
const a=tileM(0,0,0),b=tileM(0,0,0,2);
assert(checkM([tileM(0,0,0,1),tileM(0,0,0,3)],[a,b])==='ok','alternative diagonal');
assert(checkM([b,b],[a,b])==='overlap','same area, wrong overlap');
assert(checkM([a],[a,b])==='outside','gap');
for(let i=0;i<240;i++){
 const l=i%3,q=puzzleM(l);
 assert(q.l===l&&q.pieces.length===[2,3,1][l]&&q.solution.length===[2,3,2][l],'levels');
 cases++
}
