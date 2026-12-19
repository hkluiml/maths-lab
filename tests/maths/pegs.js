
const known=[[0],[0,1],[0,2],[0,2,3],[0,2,4],[0,2,3,4,5],[0,2,3,4,5],[0,2,3],[0,2,3,4,5],[0,1],[0,2],[0,2]];
quadExamples.forEach((p,i)=>assert(quadFacts(p).names.join()===known[i].join(),'inclusion '+i));
for(let l=0;l<3;l++)for(let j=0;j<500;j++){
 const p=pegTask(l),f=quadFacts(p.a),m=quadFacts(p.model);
 assert(m.valid&&f.valid&&Math.min(...f.d)>=4,'convex polygon');
 const diag=(i,k)=>p.a[i].map((v,j)=>v+p.a[k][j]);
 assert((f.count===2)===(diag(0,2).join()===diag(1,3).join()),'bisecting diagonals');
 assert((f.count===1)===f.names.includes(1),'exclusive trapezoid');
 if(f.names.includes(5))assert(f.names.join()==='0,2,3,4,5','inclusive square');
 if(l===2){
  assert(!f.names.includes(p.goal)&&m.names.includes(p.goal),'needs a move');
  assert(JSON.stringify(pinsAt(p.a,p.moved,...p.model[p.moved]))===JSON.stringify(p.model),'reachable')
 }
 cases++
}
for(let p of quadExamples)for(let i=0;i<4;i++)for(let x=0;x<=8;x++)for(let y=0;y<=6;y++){
 const a=pinsAt(p,i,x,y);
 if(a){
  const f=quadFacts(a);
  assert(f.valid&&new Set(a.map(v=>v.join())).size===4,'distinct pins');
  assert(quadFacts(a.slice().reverse()).names.join()===f.names.join(),'reversal')
 }
 cases++
}
