for(let n=0;n<=10;n++){
 const a=slotsW(n);
 assert(a.length===n,'slot count');
 a.forEach((p,j)=>{
  assert(p.x-p.r>=38&&p.x+p.r<=482&&p.y-p.r>92&&p.y+p.r<306,'inside');
  for(let i=0;i<j;i++){
   const u=a[i];
   assert(Math.hypot(u.x-p.x,u.y-p.y)>u.r+p.r,'no overlap')
  }
 });cases++
}
function produceW(a){
 for(let u of [1,10]){
  const sum=a.reduce((s,v)=>s+u*v,0);
  assert(sumW(a)*u===sum&&expandW(a).length*u===sum,'unchanged amount');
  assert(expandW(a).every(j=>j>=0&&j<a.length),'coin origins');
  assert(valueW(sumW(a),u)===(sum===0?(u===1?'0 角':'0 元'):sum>=10?sum/10+' 元':sum+' 角'),'notation');
  cases++
 }
 for(let v of unitsW){
  const b=insertW(a,v);
  assert(b.length===a.length+(sumW(a)+v<=10?1:0),'cap');
  if(b.length>a.length)produceW(b)
 }
}
produceW([]);
for(let l=0;l<3;l++){
 let trials=new Set();
 for(let i=0;i<900;i++){
  ui.newRound(l,true);ui.reset();
  const q=questionW,b=q.boxes,x=q.x;
  assert(q.u===10||q.u===1,'two groups');
  assert(b.every(a=>sumW(a)<=10&&a.length&&a.every(v=>unitsW.includes(v))),'valid');
  const [left,right]=b.map(a=>l?a.reduce((s,n)=>s+n*q.u,0):a.length);
  assert(x===(left===right?2:left>right?0:1),'compare');
  spreadW=true;
  assert(winnerW(currentW(),false)===winnerW(b,true),'same units');
  assert(ui.solution().includes(ownersW[x]),'solution');
  trials.add(x);cases++
 }
 assert(trials.size===3,'all three outcomes')
}
