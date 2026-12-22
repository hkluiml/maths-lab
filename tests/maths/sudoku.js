assert(allD.length===288&&new Set(allD.map(a=>a.join(''))).size===288,'all 4x4 solutions');
const rows=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,1,4,5],[2,3,6,7],[8,9,12,13],[10,11,14,15]];
for(let a of allD){
 assert(rows.every(g=>g.map(i=>a[i]).sort().join('')==='1234'),'each unit once');
 assert(!badD(a).length,'valid');
 for(let i=0;i<16;i++){
  const b=a.slice();b[i]=0;
  assert(canD(b,i).join('')===String(a[i]),'one space');
  b[i]=a[i]%4+1;assert(badD(b).includes(i),'wrong digit detected');
  cases++
 }
}
for(let l=0;l<3;l++)for(let j=0;j<240;j++){
 const p=puzzleD(l),fits=fitsD(p.clues);
 assert(leftD(p.clues)===[12,6,8][l],'intended clues');
 assert(fits.length===1&&fits[0].join()===p.answer.join(),'unique');
 assert(badD(p.clues).length===0,'no duplicate');
 cases++
}
for(let j=0;j<200;j++){
 const board=Array.from({length:16},()=>pick([0,0,0,0,rand(1,4)]));
 const actual=fitsD(board);
 for(let i of idsD){
  const reference=[1,2,3,4].filter(n=>rows.every(g=>!g.includes(i)||!g.some(j=>j!==i&&board[j]===n)));
  assert(canD(board,i).join()===reference.join(),'possible by local rules');
  if(!board[i])assert(actual.every(v=>reference.includes(v[i])),'all actual answers considered')
 }
 cases++
}
const impossible=[1,2,3,0,0,0,0,4,0,0,0,0,0,0,0,0];
assert(!badD(impossible).length&&!fitsD(impossible).length,'no duplicate still impossible');
assert(fitsD(emptyD()).length>1,'multiple');
assert(badD([1,0,0,0,0,1,...Array(10).fill(0)]).join()==='0,5','zone only');
