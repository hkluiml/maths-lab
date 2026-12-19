const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=10;c++){
 const s=[a,b,c],r=classify(s),ok=a+b>c&&b+c>a&&a+c>b;
 assert(ok===r.possible,'strict');
 for(let f of [0,.37,.88,1]){
  const [L,R,P,Q]=hinge(s,f);
  assert(Math.abs(dist(L,P)-r.a)<1e-6&&Math.abs(dist(R,Q)-r.b)<1e-6,'hinge lengths');
  if(f===1)assert((dist(P,Q)<1e-6&&P[1]<-1e-6)===ok,'closed and non-collinear')
 }
 if(ok)assert(r.names.includes(0)===(new Set(s).size<=2)&&r.names.includes(1)===(a===b&&b===c),'inclusive');
 cases++
}
for(let i=0;i<400;i++){
 const {sides:[x,b,c],target}=campTask(1);
 assert([1,2,3,4,5,6,7,8,9,10].filter(x=>x+b>c&&b+c>x&&x+c>b)[0]===target,'smallest');
 cases++
}
assert(classify(casesT[3]).names.join(',')==='0,2,3','isosceles right');
assert(classify(casesT[0]).names.join(',')==='0,1','equilateral');
