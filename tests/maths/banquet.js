function independentD(a){
 let contacts=0;
 for(let i=1;i<a.length;i++)for(let j=0;j<i;j++){
  const d=Math.abs(a[i]%7-a[j]%7)+Math.abs(Math.floor(a[i]/7)-Math.floor(a[j]/7));
  if(d===1)contacts++
 }
 return 4*a.length-2*contacts
}
function enumD(arr,first){
 if(arr.length>0){
  const {free,joints}=spotsD(arr),x=independentD(arr);
  assert(x===free.length&&free.length+2*joints.length===4*arr.length,'exposed edges and shared edges');
  assert(new Set(free.map(j=>j.code)).size===x,'unique seats');
  for(let j=0;j<free.length;j++){
   const {x,y}=free[j];
   if(x<25||x>1021||y<25||y>469)throw Error('off cloth');
   for(let i=0;i<j;i++)if((x-free[i].x)**2+(y-free[i].y)**2<46**2)throw Error('seats collide')
  }
  cases++
 }
 if(arr.length<5)for(let x=first;x<21;x++)enumD(arr.concat(x),x+1)
}
enumD([],0);
for(let l=0;l<3;l++)for(let i=0;i<500;i++){
 ui.newRound(l,true);ui.reset();
 const q=taskD;
 assert(new Set(q.example).size===q.example.length&&q.example.every(k=>k>=0&&k<21),'position');
 assert(independentD(q.example)===q.x&&q.x<=20,'under 20');
 if(l===2)assert(q.x!==seatsD(q.arr)&&q.example.length===q.arr.length,'move feasible');
 else assert(new Set(q.options).size===3&&q.options.includes(q.x),'one answer');
 if(l===1)assert(q.extra>=0&&!q.arr.includes(q.extra)&&q.example.length===q.arr.length+1,'add one');
 cases++
}
assert(seatsD(layoutD(4,0))===16&&seatsD(layoutD(4,1))===10&&seatsD(layoutD(4,2))===8,'contrast')
assert(seatsD([6,7])===8&&seatsD([0,8])===8,'corners and wrap')
