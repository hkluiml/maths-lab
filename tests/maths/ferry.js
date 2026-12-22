for(let a=0;a<=18;a++)for(let b=0;b<=18;b++)for(const m of [true,false]){
 const v=voyageF(a,b,m);
 const groups=m?[b,a-b]:[a,b];
 const eligible=groups.every(v=>v>=0&&v<=9)||groups.includes(0);
 assert(v.ok===((m?b<=a:a+b<=18)&&eligible),'1N2 range');
 if(!v.ok)continue;
 assert(v.value===a+(m?-b:b),'transfer');
 assert(v.fixed===(m?a-b:a),'stationary passengers');
 assert(voyageF(v.value,b,!m).value===a,'inverse');
 if(!m)assert(voyageF(b,a,false).value===v.value,'commute');
 if(!b)assert(v.value===a,'add or remove nobody');
 if(m&&b===a)assert(v.value===0,'everyone leaves');
 for(let t=0;t<=12;t++){
  let count=v.fixed;
  for(let i=0;i<b;i++){
   const [x,y,q]=travellerF(v.fixed,b,i,m,t/12);
   assert(x>=36&&x<=1040&&y>=45&&y<317&&q<=1&&q>=0,'bounds');
   if(q>.999999)count++;
   if(!t||t===12){
    const boat=m?t===0:t===12;
    const [u,w]=boat?cabinF(v.fixed+i):pierF(i);
    assert(Math.abs(u-x)<1e-6&&Math.abs(w-y)<1e-6,'destination');
   }
  }
  if(t===0||t===12)assert(count===(t?v.value:a),'visible passengers');
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<550;i++){
 const r=passengerTaskF(l),v=voyageF(r.a,r.b,r.minus);
 if(l!==2)assert(r.b<=9&&v.fixed<=9&&r.b>0&&v.fixed>0,'one digit parts');
 assert(v.ok&&r.options.includes(v.value)&&r.options.length===3&&new Set(r.options).size===3,'one answer');
 assert(r.options.some(x=>Math.abs(x-v.value)===1),'one passenger error');
 assert(r.options.every(n=>n>=0&&n<=18),'choices in range');
 assert(l===2?[r.a,r.b,v.value].includes(0):r.minus===(l===1),'by level');
 cases++
}
