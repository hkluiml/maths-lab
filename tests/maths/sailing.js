for(let s=0;s<=11;s++)for(let e=s+1;e<=12;e++){
 const r=[s,e];
 assert(arrangeV(r,true).join()==='0,'+(e-s),'time strips');
 for(let t=0;t<=12;t++){
  assert(clockAtV(tickV(t))===t,'time tick');
  assert(boundV(r,0,t)>=0&&boundV(r,0,t)<e,'departure');
  assert(boundV(r,1,t)>s&&boundV(r,1,t)<=12,'arrival');
  const f=travelV(r,t,false);
  assert(f>=0&&f<=1&&f===travelV(r,t-s,true),'progress');
  assert((f===0)===(t<=s)&&(f===1)===(t>=e),'before and after');
  cases++
 }
 for(let h=1;h<=12;h++){
  const a=hourV(s,h),b=hourV(e,h);
  assert(a>0&&a<=12&&b>0&&b<=12&&((b-a+12)%12||12)===spanV(r),'cross twelve');cases++
 }
}
for(let l=0;l<3;l++){
 const results=new Set();
 for(let i=0;i<700;i++){
  ui.newRound(l,true);ui.reset();
  const [a,b]=legsV,d=spanV(a),f=spanV(b);
  assert(legsV.every(([s,e])=>s>=0&&e<=12&&s<e),'course');
  assert((l===0)===(a[0]===b[0]),'together');
  assert(taskV.x===(d===f?2:d<f?0:1),'fastest');
  assert(lastV()===Math.max(a[1],b[1]),'finish');
  alignV=true;assert(lastV()===Math.max(d,f),'aligned finish');
  assert(ui.solution().includes(summaryV(legsV)),'explain');
  if(l===2)assert((a[0]-b[0])*(a[1]-b[1])>0,'same arrival order');
  results.add(taskV.x);cases++
 }
 assert(results.size===3,'all outcomes')
}
