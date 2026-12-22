for(let n=0;n<=100;n++)for(let t of [true,false]){
 const {a,pads,bands,s}=flowG(n,t);
 assert(a.length===n&&pads.length===Math.ceil(n/2),'one place per penguin');
 assert(pads.filter(p=>p.solo).length===n%2,'one unpaired iff odd');
 assert((symbolsG(n)==='單數')===(n%10%2!==0),'units predict');
 assert(bands.filter(b=>b.full).length===(t?Math.floor(n/10):0),'ten groups');
 for(let i=0;i<a.length;i++){
  const q=a[i],pad=pads[Math.floor(i/2)];
  assert(q.y===pad.y&&Math.abs(q.x-pad.x)<52*s,'pair align');
  assert(q.x>50*s&&q.x<1200-50*s&&q.y>50*s&&q.y<430-50*s,'within rink');
  for(let j=0;j<i;j++){
   const p=a[j];
   if(Math.abs(q.x-p.x)<99*s&&Math.abs(q.y-p.y)<99*s)throw Error('overlap '+[n,t,i,j])
  }
 }
 const people=Array.from({length:n},(_,i)=>i);
 for(let i=0;i<pads.length;i++){
  const after=cutG(people,i);
  assert(after.length===n-(pads[i].solo?1:2)&&!after.includes(i*2),'remove selected');
  assert(pads[i].solo?symbolsG(after.length)==='雙數':symbolsG(after.length)===symbolsG(n),'unchanged by pair')
 }
 cases++
}
for(let l=0;l<3;l++)for(let k=0;k<500;k++){
 ui.newRound(l,true);ui.reset();
 const {n,add,answer}=roundG;
 assert(n>=0&&n+add<=100&&totalG()===n,'range');
 assert((add>0)===(l===1)&&(n>20)===(l===2),'challenge type');
 assert(answer===(n+add)%2&&ui.solution().includes(symbolsG(n+add)),'parity');cases++
}
let h=[10];for(let n=9;n>=0;n--)h=traceG(h,n);assert(h.join()==='6,5,4,3,2,1,0','history')
