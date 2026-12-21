function stopAnimation(){}
for(let a=0;a<100;a++)for(let b=0;b<100;b++)for(const m of [false,true]){
 const r=modelC(a,b,m),valid=m?a%10>=b%10&&a-b>=0:a+b<=99;
 assert(r.ok===valid,'correct domain');
 if(!valid)continue;
 const expect=m?a-b:a+b;
 assert(r.answer===expect&&10*r.afterT+r.afterU===expect,'value');
 assert(10*r.n+r.k===(m?a:expect),'before exchange');
 assert(r.afterT>=0&&r.afterT<=9&&r.afterU>=0&&r.afterU<10,'digits');
 if(!m)assert(r.k-r.afterU===10*Number(r.carry),'conservation');
 if(m)assert(r.n-r.x===r.afterT&&r.k-r.y===r.afterU,'columns');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<800;i++){
 const {a,b,m}=candyQuestion(l),r=modelC(a,b,m);
 assert(r.ok&&m===(l===2)&&r.carry===(l===1),'difficulty');
 setCandy(a,b,m);
 assert(markC.length===3&&new Set(markC).size===3&&markC.includes(r.answer),'possible');
 cases++
}
