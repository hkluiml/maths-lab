const expected=[['左邊','右邊'],['上面','下面'],['後面','前面']];
for(let axis=0;axis<3;axis++){
 for(const [i,[x,y,z]] of seatsG[axis].entries()){
  assert(closestG(x,y,axis)===i,'hit centre');
  assert(x-69*z>0&&x+69*z<1000&&y-75*z>0&&y+68*z<(axis===2?409:454),'no cut-off');
  if(i>0){
   const [u,v,s]=seatsG[axis][i-1];
   assert(axis===0?x-65*z>u+65*s:y-72*z>v+66*s,'no collision')
  }
 }
 for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(j!==k){
  const a=[0,1,2],b=swapG(a,j,k);
  assert(swapG(b,j,k).join()==='0,1,2','swap inverse');
  assert(relG(a,j,k,axis)===expected[axis][Number(j>k)],'relative terms');
  assert(relG(b,j,k,axis)===relG(a,k,j,axis),'description inversion');
  cases++
 }
}
for(let l=0;l<3;l++)for(let i=0;i<750;i++){
 const {order,who,ref,level,answer,axis}=questionG(l);
 assert(new Set(order).size===3&&ref!==who&&l===level&&expected[axis],'valid cast');
 const idx=order.indexOf(who),idx2=order.indexOf(ref);
 if(!l)assert(answer===Number(idx>idx2),'direction');
 if(l===1)assert(idx2===1&&idx!==1&&answer===who,'one possible neighbour');
 if(l===2)assert(idx===1&&idx2!==1&&answer===who,'between');
 cases++
}
