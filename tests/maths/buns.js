
for(let t=0;t<=10;t++)for(let s=0;s<=20;s++){
 const total=10*t+s;
 if(total>100)continue;
 for(let k of ['wrap','unwrap','oneUp','oneDown','trayUp','trayDown']){
  const q=nextBuns(t,s,k);
  const feasible={wrap:s>=10,unwrap:t>0&&s<=10,oneUp:s<20&&total<100,oneDown:s>0,trayUp:total<=90,trayDown:t>0};
  assert(!!q===feasible[k],'boundary');
  if(q){
   assert(bunTotal(...q)===total+({wrap:0,unwrap:0,oneUp:1,oneDown:-1,trayUp:10,trayDown:-10})[k],'conservation');
   if(k==='wrap')assert(nextBuns(...q,'unwrap').join(',')===[t,s].join(','),'reversible')
  }
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<360;i++){
 ui.newRound(l,true);ui.reset();
 assert(bunQ.n>=1&&bunQ.n<=(l?99:20),'age range');
 assert(bunTotal(bunBoxes,bunSingles)===(l===1?0:bunQ.n)&&bunSingles<=20,'valid starting counts');
 if(l===2)assert(bunSingles>=10&&nextBuns(bunBoxes,bunSingles,'wrap')[1]<10,'requires regrouping');cases++
}
