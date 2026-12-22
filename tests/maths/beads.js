for(let a=0;a<100;a++)for(let b=0;b<100;b++)for(const c of [0,Math.max(0,99-a-b),Math.max(0,100-a-b)]){
 const v=[a,b,c],n=a+b+c;
 assert(legalQ(v)===(n<100),'two-digit sum');
 if(n<100){
  assert(partsQ(v,1)[0]===a+b&&partsQ(v,2)[1]===b+c,'subtotals');
  assert(partsQ(v,1).reduce((x,y)=>x+y)===n&&partsQ(v,2).reduce((x,y)=>x+y)===n,'associativity')
 }
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<280;i++){
 const t=taskForQ(l),v=t.v,n=addQ(v);
 assert(legalQ(v)&&t.options.length===3&&new Set(t.options).size===3&&t.options.includes(t.answer),'valid question');
 assert(t.answer===[v[0]+v[1],v[1]+v[2],n][l],'answer');
 if(l===1)assert(t.answer%10===0,'make ten');
 for(let m=0;m<=4;m++){
  const {slots,rack}=planQ(v,m);
  assert(slots.length===n*(m===4?2:1)&&new Set(slots.map(p=>p.key)).size===slots.length,'conservation');
  assert(slots.every(p=>p.x-p.r>=237&&p.x+p.r<=1088&&p.y>=68&&p.y<348),'in frame');
  assert(rack.every(r=>slots.filter(q=>q.y===r.y).length===r.size),'labels match each row')
 }
 cases++
}
