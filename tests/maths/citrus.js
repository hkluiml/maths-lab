
for(let r=2;r<=10;r++) {
 let prev=0;
 for(let n of cuts){
  let d=sectorData(n,r);
  assert(d.h<r&&d.edge<pi*r&&d.edge>prev,'converging from below');
  prev=d.edge;
  assert(Math.abs(pi*r*r-n*d.alpha*r*r)<1e-9,'total area');
  let ends=[];
  for(let i=0;i<n;i++){
   let p=sectorPose(n,r,i,0),q=sectorPose(n,r,i,1);
   assert(p.x===0&&p.y===0&&Math.abs(p.turn-((i+.5)*360/n-90))<1e-7,'common centre');
   assert(q.turn===(q.up?0:180),'rotation');
   assert(Math.abs(Math.abs(q.y)-d.h/2)<1e-7,'height');
   ends.push(q);
   cases++
  }
  ends.sort((a,b)=>a.x-b.x);
  for(let i=1;i<ends.length;i++){
   const a=ends[i-1],b=ends[i];
   assert(a.up!==b.up&&Math.abs(Math.hypot(a.x-b.x,a.y-b.y)-r)<1e-8,'successive pieces share an exact radius');
  }
 }
}
for(let l=0;l<3;l++)for(let j=0;j<300;j++){
 const t=fruitProblem(l);
 assert(t.r>=2&&t.r<=10&&t.r>t.small&&((l===2)===(t.small>0)),'input limits');
 assert(Math.abs(3.14*t.r*t.r-3.14*t.small*t.small-fruitArea(t))<1e-9,'decimal area');cases++
}
