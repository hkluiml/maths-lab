for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)for(const minus of [false,true]){
 if(a+b>10&&!minus)continue;
 const r=storyL(a,b,minus);
 assert(r.enough===(!minus||a>=b),'available');
 assert(r.value===(minus?a>=b?a-b:null:a+b),'result or insufficient');
 assert(r.fixed+r.moving===(minus?a:a+b),'conservation');
 assert(r.fixed+(minus?0:r.moving)===(r.value??0),'ending shelf');
 if(!minus)assert(r.value===storyL(b,a,false).value,'commutativity');
 if(minus&&a!==b)assert(r.enough!==storyL(b,a,true).enough,'only one direction possible');
 for(let k=0;k<=20;k++){
  let last=shelfL(r.fixed-1);
  for(let j=0;j<r.moving;j++){
   const {x,y}=spotL(r,j,k/20);
   assert(x-last>38.8&&y>=98&&y<=138,'move in sequence');
   last=x;
   if(k%20===0)assert(x===((k===20)===minus?cartL(j):shelfL(r.fixed+j)),'station')
  }
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<500;i++){
 ui.newRound(l,true);ui.reset();
 const {a,b,x,options}=taskL;
 assert(a>=1&&b>=1&&a<=9&&b<=9&&(l||a+b<=10),'classroom range');
 assert(x===(l===0?a+b:l===1?+(b>=a):b>=a?b-a:-1),'asked row');
 assert(new Set(options).size===options.length&&options.includes(x),'choices');
 assert(ui.solution().length>20,'solution');cases++
}
