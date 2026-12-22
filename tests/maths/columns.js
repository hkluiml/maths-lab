for(let a=10;a<=99;a++)for(let d=1;d<=9;d++)for(let minus of [true,false]){
 const one=exampleP(a,d,minus,1),ten=exampleP(a,d,minus,0);
 const valid=minus?String(a).split('').every(s=>+s>=d):a+10*d<=99;
 assert(valid===one.valid&&valid===ten.valid,'both fit, no regrouping subtraction');
 assert(one.b===d&&ten.b===d*10,'one versus ten');
 if(valid){
  assert(Math.abs(ten.answer-one.answer)===9*d,'difference');
  assert(ten.answer%10===a%10,'ones unchanged');
  assert(one.answer===(minus?a-d:a+d)&&one.answer<100&&one.answer>=0,'ones operation');
  assert(one.carry===(!minus&&a%10+d>9)&&!ten.carry,'carry')
 }
 cases++
}
for(let l=0;l<3;l++)for(let j=0;j<750;j++){
 const q=challengeP(l),v=exampleP(q.a,q.d,q.minus,q.p);
 assert(v.valid&&v.answer===q.x,'answer');
 assert(q.options.every(n=>n>=0&&n<100)&&q.options.includes(q.x)&&new Set(q.options).size===3,'unique choices');
 assert(l===2||q.minus===(l===1),'operation');cases++
}
