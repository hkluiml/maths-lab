
for(let level=0;level<3;level++)for(let j=0;j<460;j++){
 const {a}=meanTask(level),m=meanM(a);
 assert(a.every(k=>Number.isInteger(k)&&k>=0&&k<=10),'whole layers');
 assert(a.length>=4&&a.length<=5&&sumM(a)===a.reduce((x,y)=>x+y),'total');
 if(level===1)assert(a.includes(0)&&m!==sumM(a)/(a.length-1),'include 0');
 assert((level===2)!==Number.isInteger(m),'difficulty');
 for(let t of [0,.05,.25,.5,.75,1]){
  const v=movingHeights(a,t);assert(Math.abs(sumM(v)-sumM(a))<1e-7,'constant sum over time');
  if(t===1)assert(v.every(x=>Math.abs(x-m)<1e-7),'same final height')
 }
 if(level===0){
  let b=a;
  for(let i=0;i<8&&!b.every(k=>k===m);i++){
   const prev=b;
   b=transferM(b,b.indexOf(Math.max(...b)),b.indexOf(Math.min(...b)));
   assert(sumM(prev)===sumM(b)&&Math.max(...b)<=10&&Math.min(...b)>=0,'move only one')
  }
  assert(b.every(k=>k===m),'achievable')
 }
 cases++
}
assert(transferM([0,10,2,3],2,1).join()==='0,10,2,3','full');
assert(transferM([0,10,2,3],0,3).join()==='0,10,2,3','empty');

