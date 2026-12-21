for(let i=2;i<=25;i++)for(let d=1;d<=12;d++){
 const start=i/2,end=((i-2+2*d)%24+2)/2;
 assert(hourH(start+d)===Math.floor(end),'hour after travel');
 assert(gapH(start,end)===d,'elapsed time');
 assert(d===12?start===end:end!==start,'one full circle');
 assert(labelH(start+d)===Math.floor(end)+' 時'+(i%2?'半':''),'half-hour preserved');
 assert(closestH(positionH(d))===d,'track position');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<1200;i++){
 const q=problemH(l);
 assert(q.start>=1&&q.start<=12.5&&Number.isInteger(q.start*2),'start time');
 assert(q.span>=1&&q.span<=12&&Number.isInteger(q.span),'whole hours');
 const val=q.mode===1?q.span:(Math.floor(q.start)+q.span-1)%12+1;
 assert(q.options.length===3&&new Set(q.options).size===3&&q.options.includes(val),'one answer');
 assert(q.options.every(x=>x>=1&&x<=12&&Number.isInteger(x)),'answers in range');
 assert(l===0?q.mode===2&&q.span<=6&&q.start%1===0:l===1?q.mode===1:q.start+q.span>=13,'level');
 cases++
}
