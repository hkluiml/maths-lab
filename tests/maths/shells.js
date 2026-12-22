for(let a=1;a<=18;a++)for(let b=lowK(a);b<=highK(a);b++){
 assert(b>=1&&b<=9&&a-b>=0&&a-b<=9,'two one-digit parts');
 for(let loose of [true,false]){
  const take=selectionsK(a,b,loose);
  assert(take.length===b&&new Set(take).size===b&&take.every(i=>i>=0&&i<a),'take each once');
  const larger=take.filter(i=>i>=10).length;
  assert(larger===(loose?Math.max(a-10,0):0),'strategy');
  assert(Math.min(a,10)-(b-larger)+(a>10?a-10:0)-larger===a-b,'same difference');
  for(let i=0;i<a;i++){
   const [x,y]=onMatK(i,take);
   assert(x>=50&&x<=1035&&y<397&&y>43,'all pieces in bounds');
   assert(take.includes(i)===(y>280),'correct tray')
  }
  cases++
 }
}
for(let l=0;l<3;l++)for(let j=0;j<600;j++){
 const q=taskMakerK(l);
 assert(q.a<=18&&q.b<=9&&q.a>=q.b&&q.a-q.b<=9,'P1 range');
 assert(q.solution===(l===2?q.b:q.a-q.b),'result');
 assert(new Set(q.options).size===3&&q.options.includes(q.solution),'one choice');
 assert(q.options.every(x=>x>=0&&x<=9),'possible values');
 cases++
}

