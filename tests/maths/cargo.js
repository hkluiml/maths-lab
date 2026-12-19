for(let a=10;a<=999;a++)for(let d=1;d<=99;d++){
 const c=divisionD(a,d);
 assert(c.q*d+c.r===a&&c.r>=0&&c.r<d,'Euclidean division');
 let quotient=0,previous=null;
 for(let i=0;i<c.rows.length;i++){
  const row=c.rows[i];
  assert(row.q>=0&&row.q<=9&&row.q*d+row.rest===row.partial&&row.rest>=0&&row.rest<d,'correct quotient digit');
  assert(row.i+row.p===String(a).length-1,'align quotient');
  if(previous)assert(row.partial===10*previous.rest+previous.bring&&row.p===previous.p-1,'exchange and bring down');
  else assert(row.partial===Math.floor(a/(10**row.p))&&(row.q||!c.q),'leading position');
  assert(trialD(c,i,row.q).kind==='fit','accept correct');
  if(row.q>0)assert(trialD(c,i,row.q-1).kind==='more','could put more');
  if(row.q<9)assert(trialD(c,i,row.q+1).kind==='over','not enough');
  previous=row;quotient=10*quotient+row.q
 }
 assert(quotient===Math.floor(a/d)&&previous.rest===a%d&&previous.p===0,'assembled quotient and remainder');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<600;i++){
 const task=questionD(l),calc=divisionD(task.a,task.d);
 assert(task.a>=10&&task.a<=999&&task.d>0&&task.d<=99,'range');
 assert(task.i>=0&&task.i<calc.rows.length,'position');
 assert(l===2?task.d>=10:task.d<10,'difficulty');
 if(l===1)assert(calc.rows[task.i].p===1&&calc.rows[task.i].q===0,'interior zero');
 cases++
}
assert(divisionD(156,12).rows[1].partial===36,'worked example');
assert(divisionD(408,4).rows.map(x=>x.q).join('')==='102','internal zero');
