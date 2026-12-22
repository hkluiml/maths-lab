for(let l=6;l<=12;l++)for(let i=0;i<=100;i++){
 const c=l-(l-minZ(l))*i/100;
 const q=shapeZ(l,c),[a,ya]=bendPointZ(q,0),[b,yb]=bendPointZ(q,1);
 assert(Math.abs(b-a-c*70)<1e-6&&Math.abs(ya-yZ)+Math.abs(yb-yZ)<1e-6,'anchor distance');
 assert(Math.abs(toGapZ(l,q.rise)-c)<.00003,'inverse drag');
 let measured=0;
 for(let j=0;j<240;j++){
  const [x,y]=bendPointZ(q,j/240),[u,v]=bendPointZ(q,(j+1)/240);
  measured+=Math.hypot(x-u,y-v);
  assert(x>0&&x<1200&&y>61&&y<=yZ+.0001,'inside canvas')
 }
 assert(Math.abs(measured/70-l)<.0002,'same rope length');
 for(let k=0;k<l;k++){
  const [x,y]=bendPointZ(q,k/l),[u,v]=bendPointZ(q,(k+1)/l);
  const d=Math.hypot(x-u,y-v),arc=q.curve?2*q.r*Math.asin(d/(2*q.r)):d;
  assert(Math.abs(arc-scaleZ)<1e-6,'one-centimetre intervals');
 }
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<480;i++){
 const q=taskMakerZ(l);
 assert(q.gap>=minZ(q.total)&&q.gap<q.total,'valid interval');
 assert(q.answer===[q.total,q.gap,+q.askingGap][l],'correct answer');
 assert(q.options.includes(q.answer)&&new Set(q.options).size===3,'one answer');cases++
}
