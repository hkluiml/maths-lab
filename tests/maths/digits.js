function readChinese(s){
 let part=0,n=0;
 for(let c of s){
  const v='零一二三四五六七八九'.indexOf(c);
  if(v>=0){part=v;continue}
  n+=(part||1)*({十:10,百:100,千:1000,萬:10000})[c];
  part=0
 }
 return n+part
}
for(let n=0;n<=99999;n+=7){
 const s=wordsT(n);
 assert(readChinese(s)===n&&!s.includes('零零')&&(!n||!s.endsWith('零')),'word '+s);
 assert([0,1,2,3,4].reduce((sum,i)=>sum+atT(n,i),0)===n,'expanded form');
 const i=rand(0,4),j=rand(0,4),v=swapT(n,i,j);
 assert(swapT(v,i,j)===n&&digitT(v,i)===digitT(n,j),'swap digits');
 cases++
}
for(const [n,s] of [[0,'零'],[10,'十'],[11,'十一'],[19,'十九'],[20,'二十'],[24,'二十四'],[100,'一百'],[101,'一百零一'],[110,'一百一十'],[1001,'一千零一'],[1010,'一千零一十'],[1100,'一千一百'],[10000,'一萬'],[10010,'一萬零一十'],[12003,'一萬二千零三'],[50000,'五萬']]){
 assert(wordsT(n)===s,'standard reading');cases++
}
for(let a=0;a<=100;a++)for(let b=0;b<=100;b++){
 const p=leadT(a,b);
 assert(a===b?p===-1:digitT(a,p)!==digitT(b,p)&&Math.sign(digitT(a,p)-digitT(b,p))===Math.sign(a-b),'compare from higher place');
 assert(!/[＜＞<>]/.test(relationT(Math.sign(a-b),0)),'no formal symbols for P1');cases++
}
for(let l=0;l<4;l++)for(let i=0;i<900;i++){
 const q=questionT(l);
 assert(q.a<=limitsT[q.r]&&q.options.length===3&&new Set(q.options).size===3&&q.options.includes(q.answer),'valid question');
 if(l===2)assert(q.a>=10000&&q.options.every(n=>n>=10000&&n<=99999),'five digits');
 if(l===3)assert(q.b<=limitsT[q.r]&&q.answer===Math.sign(q.a-q.b),'comparison');
 if(l<2)assert(q.answer===+String(q.a).at(-q.p-1)*10**q.p,'place value');
 cases++
}
