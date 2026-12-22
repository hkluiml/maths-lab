for(let l=0;l<3;l++)for(let j=0;j<800;j++){
 const q=questionW(l);
 assert([q.a,q.b].every(x=>x%20===0&&x>=0&&x<=2000),'dial scale');
 assert(q.choices.includes(q.answer)&&new Set(q.choices).size===3,'one correct answer');
 if(l===2){
  assert(q.a>0&&q.b>0,'positive parcels');
  const d=slopeW(q.a,q.b),left=armPtW(d,0),right=armPtW(d,1);
  assert(Math.sign(left[1]-right[1])===q.answer,'heavier pan is lower');
  assert(Math.abs(Math.hypot(left[0]-right[0],left[1]-right[1])-592)<1e-7,'rigid beam')
 }else{
  assert(q.choices.every(v=>v>=0&&v<=2000&&v%20===0),'choices on dial');
  assert((q.a>=1000)===(l===1),'level');
  bagsW=[[{g:q.a}],[]];scaleW=false;
  assert(Math.round((instrumentW()+135)/2.7)*20===q.answer,'pointer angle')
 }
 cases++
}
for(let i=0;i<=2000;i+=20){
 const s=unitW(i,1).match(/^(?:(\d+) kg)?\s*(?:(\d+) g)?$/);
 assert(+s[1]*1000+(+s[2]||0)===i||!s[1]&&+s[2]===i,'kg and g');
 assert(unitW(i,0)===i+' g','in grams');
 const cubes=Array.from({length:Math.floor(i/100)},()=>({g:100,id:5}));
 assert(fitsW(cubes,{g:100,id:5})===(i<2000),'capacity');
 cases++
}
assert(unitW(1040,1)==='1 kg 40 g'&&unitW(2000,1)==='2 kg','zero in kg');
assert(!fitsW(Array(5).fill({id:1,g:160}),{id:4,g:1000}),'pan size');

