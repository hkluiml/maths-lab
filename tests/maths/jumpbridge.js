for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)for(let d of [-1,1]){
 const tri=tripleK(a,b,d);
 setupK(tri);
 assert(startK===tri.start&&jumpEndK()===tri.end,'endpoints');
 assert(Math.min(startK,jumpEndK())===a&&Math.max(startK,jumpEndK())===a+b&&Math.abs(tri.start-tri.end)===b,'intervals');
 assert(tri.start===tri.end-d*b,'undo');
 for(let i=0;i<=b;i++){
  const pos=jumpPoseK(startK,d,i);
  assert((pos.x-80)/60===startK+i*d&&pos.y===122,'landing');
  if(i<b)assert(jumpPoseK(startK,d,i+.5).y<pos.y,'arc')
 }
 for(let index of [0,1]){
  const [lo,hi]=rangeK(d,startK,b,index);
  for(let n=0;n<=18;n++){
   const start=index?startK:n,steps=index?n:b,lower=d===1?start:start-steps;
   assert((lo<=n&&n<=hi)===(steps>=0&&steps<=9&&lower>=0&&lower<=9),'one-digit decompositions')
  }
 }
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<360;i++){
 ui.newRound(l,true);ui.reset();
 const {start,end,d,amount,options}=specK;
 assert(start>=0&&start<=18&&end>=0&&end<=18&&end===start+d*amount,'within bridge');
 assert(Math.min(start,end)<10&&amount>=1&&amount<=9,'P1 combinations');
 if(l===2)assert(options.includes(amount)&&new Set(options).size===3&&options.every(x=>x>=0&&x<10),'unique');
 else assert(d===1-2*l,'direction');
 cases++
}
