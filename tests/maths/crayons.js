for(let k=0;k<3;k++)for(let a=1;a<100;a++)for(let b=1;b<100;b++){
 const v=dataU(k,a,b);
 const allowed=k?Math.floor(a/10)>=Math.floor(b/10)&&a%10>=b%10:a+b<100;
 assert(v.valid===allowed,'two numbers and no borrow');
 if(!allowed)continue;
 assert(v.v===(k?a-b:a+b)&&v.v<100&&v.v>=0,'operation');
 assert(v.na+v.nb===(k===1?a:a+b),'physical pens invariant');
 const [p,q]=planU(k,a,b,1);
 if(k===0)assert(q[0]===p[0]+v.width*a&&q[1]===p[1],'concatenate');
 if(k===1)assert(v.na===v.v&&q[1]>p[1],'remove group');
 if(k===2)assert(p[0]===q[0]&&Math.abs((a*v.width-b*v.width)-v.v*v.width)<1e-5,'aligned difference');
 for(let t of [0,.55,1]){
  const positions=planU(k,a,b,t);
  for(let i=0;i<2;i++)assert(positions[i][0]+[v.na,v.nb][i]*v.width<=1016.001&&positions[i][0]>=131.99,'paper bounds')
 }
 cases++
}
for(let k=0;k<3;k++)for(let i=0;i<500;i++){
 const q=scenarioU(k),m=dataU(k,q.a,q.b);
 assert(m.valid&&q.options.length===3&&new Set(q.options).size===3&&q.options.includes(m.v),'valid question');
 assert(q.options.some(x=>Math.abs(x-m.v)===1),'miscount');
 assert(q.options.every(x=>[0,1,10].includes(Math.abs(x-m.v))||x===(k?q.a+q.b:Math.abs(q.a-q.b))),'plausible distractors');
 assert(q.options.every(x=>Number.isInteger(x)&&x>=0&&x<100),'choices');
 cases++
}
