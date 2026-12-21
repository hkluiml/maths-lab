const complete=[];
for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)complete.push([a,b]);
for(let t=2;t<=18;t++){
 const pairs=pairsD(t),all=complete.filter(([a,b])=>a+b===t);
 assert(JSON.stringify(pairs)===JSON.stringify(all),'ordered splits exactly');
 totalD=t;
 for(const [a,b] of pairs){
  assert(a+b===t&&t-a===b&&t-b===a,'inverse');
  leftD=a;
  assert(transferD(0)===(a>1&&b<9?a-1:null),'can move to right');
  assert(transferD(1)===(b>1&&a<9?a+1:null),'can move to left');
  for(let side of [0,1]){
   const count=side?b:a,spots=spotsD(side,count);
   assert(spots.length===count,'one bird per slot');
   spots.forEach(([x,y,s],i)=>{
    assert(y-45*s>13&&y+39*s<347&&Math.abs(x-whereD(side))+58*s<230,'in pool');
    for(let [p,q,z] of spots.slice(i+1)){
     assert(Math.abs(x-p)>=(s+z)*56||Math.abs(y-q)>=(s+z)*42,'separate targets')
    }
   })
  }
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<800;i++){
 const q=splitD(l);
 const allowed=pairsD(q.total).map(p=>p[0]);
 assert(allowed.includes(q.left)&&allowed.includes(q.answer)&&q.answer!==q.left,'move needed and possible');
 if(l===2)assert(q.notes.length===allowed.length-1&&q.notes.every(a=>a!==q.answer&&allowed.includes(a)),'one missing');
 else assert(l===0?q.total<=10:q.total>=11,'difficulty');
 cases++
}
