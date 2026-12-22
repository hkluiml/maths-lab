const w='零一二三四五六七八九';
for(let n=0;n<=100;n++){
 const rows=beadRowsY(n),x=linesY(n);
 assert(rows.reduce((s,v)=>s+v,0)===n,'counter total');
 assert(rows.filter(v=>v===10).length===Math.floor(n/10),'ten rows');
 assert(rows.every(v=>v>=1&&v<=10)&&rows.length<=10,'within frame');
 assert(x.map(t=>t.c).join('')===String(n),'position');
 assert(x.every((t,i)=>t.x>0&&t.x<272&&(!i||t.x-x[i-1].x>100)),'slots');
 const s=wordY(n);
 const decode=s==='一百'?100:s.includes('十')?10*(s[0]==='十'?1:w.indexOf(s[0]))+(s.endsWith('十')?0:w.indexOf(s.slice(-1))):w.indexOf(s);
 assert(decode===n,'read n');
 assert(n<10||!s.includes('零'),'trailing zeros');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<700;i++){
 ui.newRound(l,true);ui.reset();
 const q=taskY,n=q.n;
 assert(l===2?n%10===0&&n<=100:l===1?n>20&&n<100:n>0&&n<=20,'level');
 assert(q.x===(l===1?+String(n)[q.gap]:n),'goal');
 assert(new Set(q.options).size===3&&q.options.includes(q.x)&&q.options.every(k=>k>=0&&k<=100),'options');
 assert(ui.solution().includes(String(n)),'model');cases++
}
