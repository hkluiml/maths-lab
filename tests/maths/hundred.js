const signs='〇一二三四五六七八九';
for(let n=1;n<=100;n++){
 const said=sayH(n);
 const [t,u]=said.split('十');
 const value=said==='一百'?100:!said.includes('十')?signs.indexOf(said):(t?signs.indexOf(t):1)*10+(u?signs.indexOf(u):0);
 assert(value===n,'name and value');
 for(let d of [-10,-5,-2,-1,1,2,5,10]){
  const a=pathH(n,d,100,110);
  assert(a[0]===n&&a.every((k,j)=>k>=1&&k<=100&&k===n+j*d),'range and spacing');
  assert(a.at(-1)+d>100||a.at(-1)+d<1,'does not wrap');
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<800;i++){
 const q=taskH(l);
 assert(q.l===l&&q.limit===(l===0?20:100),'limits');
 assert(q.seq.every(v=>v>=1&&v<=q.limit),'sequence domain');
 if(l===2)assert(q.answer===(q.seq[0]%2),'parity');
 else{
  const a=[...q.seq,q.answer];
  assert(a.length===4&&q.answer>=1&&q.answer<=q.limit,'next valid');
  assert((l===0?[1]:[2,5,10]).includes(Math.abs(q.delta)),'curriculum interval');
  assert(a.every((v,i)=>v===a[0]+q.delta*i),'uniform hops')
 }
 cases++
}
