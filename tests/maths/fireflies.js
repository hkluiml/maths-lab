for(let n=10;n<=100;n++){
 loadB(n);
 for(styleB=0;styleB<6;styleB++){
  const {points,areas}=layoutB();
  assert(points.length===n,'quantity preserved');
  for(let i=0;i<n;i++){
   const [x,y,z]=points[i];
   assert(x>20*z&&x<1100-20*z&&y>19*z&&y<450-19*z,'in forest');
   for(let j=0;j<i;j++){
    const [u,v,w]=points[j];
    if(Math.abs(x-u)<19*(z+w)&&Math.abs(y-v)<17*(z+w))throw Error('touching at '+[n,styleB,i,j])
   }
  }
  if(styleB===2)assert(areas.length===1&&areas[0].last===10,'reference');
  if(styleB>2){
   const k=lengthsB[styleB];
   assert(areas.length===Math.ceil(n/k)&&areas[areas.length-1].last===n,'complete and partial groups');
   for(let j=0;j<n;j++){
    const a=areas[Math.floor(j/k)],p=points[j];
    assert(a.last===Math.min(n,(Math.floor(j/k)+1)*k),'count on');
    assert(Math.abs(a.x-p[0])<a.w/2&&Math.abs(a.y-p[1])<a.h/2,'in group')
   }
  }
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<850;i++){
 const q=roundB(l);
 assert(q.n>=10&&q.n<=100&&q.options.every(x=>x>0&&x<=100),'range');
 assert(new Set(q.options).size===3&&q.options.includes(q.answer),'unique');
 assert(q.options.every(v=>v===q.answer||Math.abs(v-q.n)>Math.abs(q.answer-q.n)),'closest');
 assert(l?q.answer===q.n:q.answer!==q.n,'estimate vs count');
 cases++
}
