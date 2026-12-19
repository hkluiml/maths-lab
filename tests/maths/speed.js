for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let w of [0,4,8]){
 const p=journey(a,b,w);
 assert(totalTime(p)===16+w&&stopEnd(p)===8+w,'times');
 let d=0;
 for(let i=0;i<=totalTime(p);i++){
  const s=i===16+w?0:i<8?a:i<8+w?0:b;
  assert(speedAt(p,i)===s&&distanceAt(p,i)===d,'accumulated distance');
  assert(roadX(d)>=79&&roadX(d)<=1121&&X(i)<=600&&Y(d)>=46,'range');
  if(i<totalTime(p))assert(distanceAt(p,i+.5)===d+s/2,'linear motion');
  d+=s;cases++
 }
 assert(question(p,0).value===w&&question(p,1).value===d-a*8&&question(p,2).value===(d-a*8)/8,'units')
}
for(let i=0;i<500;i++){const p=newTrip();assert(p.a!==p.b&&p.wait>0&&totalTime(p)<=24,'nontrivial');cases++}
