function stopAnimation(){}
for(let n=4;n<=16;n+=2)for(let x=0;x<=18-n;x++){
 const row=[x,n];
 for(let d=-23;d<=23;d++){
  const [a,m]=movedJ(row,d,false),[b,h]=movedJ(row,d,true);
  assert(a>=0&&m===n&&a+n<=18,'translation');
  assert(b>=0&&h>=4&&h<=16&&h%2===0&&b+h<=18,'resizing');
  cases++
 }
 for(let u=1;u<=2;u++)for(let f=0;f<=2;f++){
  const left=x*43+110,blocks=piecesJ(left,n,u,f);
  const [last,w]=blocks.at(-1);
  assert(blocks[0][0]===left&&blocks.length===n/u,'start and size');
  assert(Math.sign(last+w-(left+n*43))===[0,1,-1][f],'length comparison');
  assert(last+w<=981,'end visible');
  for(let i=1;i<blocks.length;i++)assert(Math.sign(blocks[i][0]-blocks[i-1][0]-w)===[0,1,-1][f],'interval');
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<600;i++){
 const q=makeJ(l),[[a,n],[b,m]]=q.rows;
 assert(a+n<=18&&b+m<=18&&n>=4&&m>=4,'measurement bounds');
 assert(q.far===(l===1)&&q.level===l,'scenario');
 assert(l===2?q.fault[q.answer]===0&&q.fault[1-q.answer]>0&&n===m:(q.answer===2?n===m:q.answer===0?n>m:m>n),'unique comparison');
 cases++
}
