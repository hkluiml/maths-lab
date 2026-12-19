for(let l=0;l<3;l++)for(let i=0;i<360;i++){
 const p=rulerTask(l),{n,s,cut,answers}=p;
 assert(2<=n&&n<=8&&s>=cut&&s+n<=12,'limits');
 assert((l===0&&s===0)||(l===1&&s>=1&&!cut)||(l===2&&cut>=2),'level');
 assert(answers.length===3&&new Set(answers).size===3&&answers.includes(n),'one valid');
 for(let j=cut;j<=12-n;j++)assert((tick(j+n)-tick(j))/74===n,'constant length');
 cases++
}
