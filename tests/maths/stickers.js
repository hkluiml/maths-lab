for(let a=0;a<=18;a++)for(let b=0;b<=18;b++)for(let k=0;k<3;k++)for(let f=0;f<2;f++){
 const m=modelS([a,b],k,f),y=[a,b,Math.abs(a-b)][k];
 assert(m.answer===y,'unknown volume');
 assert((m.op==='+'?m.left+m.right:m.left-m.right)===y,'arithmetic');
 assert(m.hi===m.lo+m.diff&&m.lo===Math.min(a,b),'correspondence');
 assert(m.sign===(a===b?'相差':(f===0?a>b:a<b)?'多':'少'),'comparative');
 assert(modelS([a,b],k,1-f).sign===m.other,'swap');
 if(m.op==='−')assert((m.left%10>=m.right%10)||m.right<=9&&y<=9,'no regrouping outside basic facts');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<800;i++){
 ui.newRound(l,true);ui.reset();
 const q=taskS,m=nowS();
 assert(m.lo>=1&&m.lo<=9&&m.diff>=1&&m.diff<=9&&m.hi<=18,'one digit parts');
 assert(new Set(q.options).size===q.options.length&&q.options.includes(q.correct),'answers');
 assert(l===2?['多','少'][q.correct]===m.other:q.correct===[q.v[0],q.v[1],m.diff][q.k],'single correct');
 assert((l===1)===(q.k<2),'target');
 pairAllS();assert(pairsS.size===m.lo&&!pairsS.has(m.lo),'pairing');
 assert(ui.solution().length>8,'solution');cases++
}
