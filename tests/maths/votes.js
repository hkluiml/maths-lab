
for(let l=0;l<3;l++)for(let j=0;j<450;j++){
 const q=votingTask(l),k=stepGraph(q.count,q.unit);
 assert(voteAnswer(q)===q.count[q.ask]&&q.count.length===3,'read category');
 assert(l===2||k.step===1,'one symbol per vote');
 assert(k.values.every((v,i)=>v*k.step===q.count[i]&&v<=k.n&&Number.isInteger(v)),'whole-step exercise');
 for(const a of q.count)assert(marksV(a).reduce((a,b)=>a+b,0)===a,'tally');
 cases++
}
for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let unit=0;unit<3;unit++){
 const k=stepGraph([a,b,0],unit);
 assert(k.axis>=Math.max(a,b)&&k.values[0]*k.step===a&&k.values[1]*k.step===b,'zero and partial bar');
 assert(marksV(a).every((n,i)=>i<Math.floor(a/5)?n===5:n===a%5),'stroke order');
 cases++
}
