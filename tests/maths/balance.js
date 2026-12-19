for(let l=0;l<3;l++)for(let j=0;j<400;j++){
 let z=makeBalance(l),p=z;
 assert(p.x>=2&&p.x<=9&&p.a>=1&&p.a<=4&&p.b>=0&&p.b<=6,'bounds');
 assert(l===0?p.a===1&&p.b>0:l===1?p.a>1&&p.b===0:p.a>1&&p.b>0,'form');
 assert((p.c-p.b)/p.a===p.x&&diff(p)===0,'unique solution');
 if(p.b){
  assert(diff(take(0,p))===-1&&diff(take(1,p))===1,'which pan is down');
  assert(diff(take(1,take(0,p)))===0,'restore');
 }
 while(p.b){p=take(2,p);assert(!diff(p),'subtract both')}
 assert(!take(2,p)&&p.c/p.a===z.x,'divide');
 origin=z;assert(subline(p.x).includes(' = ')&&subline(0).includes(' < ')&&subline(99).includes(' > '),'substitution');
 cases++
}
