for(let i=0;i<=1440;i++){
 const [h,m]=clockAngle(i);
 assert(m===(i%60)*6&&h===((Math.floor(i/60)%12)*30+(i%60)/2),'hands');
 assert(digital(i,true)===Math.floor(i/60).toString().padStart(2,'0')+':'+(i%60).toString().padStart(2,'0'),'24-hour');
 assert(clockNumber(i)>=1&&clockNumber(i)<=12,'twelve');
 assert(zone(i)===([0,1440].includes(i)?'午夜':i===720?'正午':i<720?'上午':'下午'),'zone');
 cases++
}
assert(clampClock(1450,null)===10&&clampClock(-1,null)===1439,'midnight');
assert(clampClock(601,530)===590&&timeDelta(-354)===6&&timeDelta(354)===-6,'drag');
for(let l=0;l<=3;l++)for(let i=0;i<500;i++){
 const q=makeTime(l);
 assert(q.choices.includes(q.correct)&&new Set(q.choices).size===3,'unique');
 if(l===0)assert(q.t%30===0,'half');
 if(l===2)assert(q.t-q.s<=60&&q.t>q.s&&q.correct===(q.t-q.s)+' 分鐘','elapsed');
 if(l===3)assert(q.correct===digital(q.t,true),'format');cases++
}
