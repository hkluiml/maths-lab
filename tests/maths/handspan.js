for(let size=12;size<=60;size++){
 const w=scaleV(size,1).width;
 for(let unit=1;unit<=25;unit++){
  const {scale,limit,extent,gap,width,full,left}=scaleV(size,unit);
  assert(width===w,'same ribbon at the same scale');
  assert(limit*gap<=880.001&&width<=880.001,'reference fits');
  assert(limit===Math.ceil(size/unit)&&full*unit+left===size&&left>=0&&left<unit,'last segment');
  assert(Math.abs(gap/width-unit/size)<.000001,'scale ratio');
  assert((limit-1)*unit<size&&limit*unit>=size,'last measure');
  for(let n=1;n<=limit;n++)assert(movementV(105+gap*(n-.5),size,unit)===n,'snapped position');
  assert(movementV(-500,size,unit)===1&&movementV(1300,size,unit)===limit,'clamp');
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<1300;i++){
 const q=questV(l);
 assert(q.size>=12&&q.size<=60&&q.unit>=loV[q.kind]&&q.unit<=hiV[q.kind],'range');
 assert(q.options.length===3&&new Set(q.options).size===3&&q.options.includes(q.answer),'choice');
 if(!l)assert(q.options.every(x=>x>0&&(x===q.answer||Math.abs(x-q.size)>Math.abs(q.answer-q.size))),'strictly closest');
 if(l===1)assert(q.options.every(x=>x>=0&&x<q.unit)&&q.answer>0&&q.answer===q.size%q.unit,'remainder');
 if(l===2)assert(q.answer===Math.sign(q.guess-q.size)&&q.guess>0,'direction');
 cases++
}
