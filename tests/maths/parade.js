for(let n=1;n<=20;n++)for(let k=1;k<=n;k++)for(const right of [false,true]){
 const {w,left}=layoutQ(n);
 assert(left>=30&&left+w*n<=1082&&w>=52,'all on one row');
 for(let i=0;i<n;i++)assert(findQ(n,left+w*(i+.51))===i,'probe');
 const only=markQ(n,right,k,false);
 assert(only.length===1&&only[0]===positionQ(n,right,k)&&placeQ(n,right,only[0])===k,'inverse');
 const set=markQ(n,right,k,true);
 assert(set.length===k&&set.includes(only[0]),'group');
 assert(markQ(n,!right,rebasedQ(n,k,false),false)[0]===only[0],'same animal');
 assert(markQ(n,!right,rebasedQ(n,k,true),true).length===k,'same quantity');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<600;i++){
 const {n,k,right,group,answer}=requestQ(l);
 assert(n<=20&&k>=1&&k<=n&&(l===2||!group),'P1 range');
 assert(l===2||right===(l===1),'direction');
 assert(answer.length===(group?k:1)&&new Set(answer).size===answer.length,'correct number');
 assert(answer.every(i=>i>=0&&i<n)&&(right?answer[0]===n-k:answer.at(-1)===k-1),'correct end');
 cases++
}
