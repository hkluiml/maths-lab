for(let w=10;w<=200;w+=10)for(let k=0;k<3;k++)for(let t=0;t<=[150,50,100][k];t+=5){
 const s=percentS(w,k,t);
 const part=w*t/100;
 assert(s.amount===[part,w+part,w-part][k]&&s.change===part,'quantity and difference');
 assert(s.end*w===s.amount*100,'aligned scales');
 assert(positionS(100)-positionS(0)===640,'whole');
 assert(fromPointS(80+s.end*32/5,k)===t,'inverse');
 assert(fromPointS(-500,k)===(k===2?100:0)&&fromPointS(10000,k)===[150,50,0][k],'clamp');
 const {n,d}=simpleS(s.end);
 assert(n*100===s.end*d&&d>0,'fraction equivalence');
 for(let i=2;i<=d;i++)assert(n%i!==0||d%i!==0,'simplest');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<750;i++){
 const s=makeSummit(l);
 assert(s.l===l&&(l<2?s.kind===0:s.kind===1||s.kind===2),'level');
 assert(s.rate>0&&s.rate<=limitS(s.kind)&&!(s.rate%5)&&s.amount%1===0,'attainable');
 assert(s.whole*(s.kind===0?s.rate:(100+(s.kind===2?-s.rate:s.rate)))===s.amount*100,'value');
 cases++
}
