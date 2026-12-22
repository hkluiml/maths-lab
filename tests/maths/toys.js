function closeY(a,b){return Math.abs(a-b)<1e-7}
const distY=(v,w)=>Math.hypot(...vectorY(v,w,-1));
function dotY(a,b){return a.reduce((s,v,i)=>s+v*b[i],0)}
for(let j=0;j<=480;j++){
 const t=j/480;
 const q=coneY(t),first=coneY(0),body=straightY(t);
 assert(distY(q.tip,first.tip)===0&&q.tip[2]===0,'fixed tip');
 assert(closeY(distY(q.tip,q.contact),coneLY)&&q.contact[2]===0,'contact on circular path');
 assert(closeY(distY(q.contact,q.base),RY)&&closeY(dotY(q.axis,q.radial),0),'circular face perpendicular to axis');
 assert(closeY(q.turn*RY,t*Math.PI*coneLY),'cone no slip');
 assert(closeY(body.turn*RY,-distY(body.center,straightY(0).center)),'cylinder and sphere no slip');
 for(const i of [1,3])for(const side of [true,false]){
  const {base,end,u,v,spin}=surfaceY(i,side,t,false);
  const rim=ringY(base,u,v,spin);
  assert(rim.every(w=>Math.abs(distY(w,base)-RY)<1e-7&&w[2]>=-1e-7),'rim geometry above board');
  assert(rim.every(w=>Math.abs(dotY(vectorY(w,base,-1),vectorY(base,end,-1)))<1e-7),'base perpendicular');
  for(const pt of [...rim,end]){
   const [x,y]=floorY(pt);assert(x>=12&&x<1086&&y+240>=0&&y+240<355,'projected inside table')
  }
 }
 cases++
}
for(const [i,side,roll,stable] of [[0,0,0,1],[1,1,1,0],[1,0,0,1],[2,0,0,0],[3,1,1,0],[3,0,0,0],[4,0,1,0]]){
 assert(+runY(i,!!side)===roll&&+stableY(i,!!side)===stable,'classification');cases++
}
for(let l=0;l<3;l++)for(let j=0;j<450;j++){
 const {i,side,answer}=problemY(l);
 const rolling=(i===1||i===3)&&side||i===4;
 assert(!side||[1,3].includes(i),'orientation');
 if(l===1)assert(rolling,'can be pushed');
 assert(answer===+[rolling,i===3,i===0||i===1&&!side][l],'physical answer');cases++
}

for(let i=0;i<5;i++)for(const side of [true,false]){
 if(side&&!liesY(i))continue;
 const stable=stableY(i,side);
 for(let n=0;n<=300;n++){
  const t=n/300,p=blockPoseY(i,side,t);
  const low=p.H[2]-Math.abs(p.along[2])*34-Math.abs(p.normal[2])*33;
  assert(low>=-1e-6,'above floor');
  assert(closeY(dotY(p.along,p.normal),0)&&closeY(dotY(p.normal,p.normal),1),'orthogonal');
  if(t===1)assert(closeY(low,stable?skylineY(i,side)[2]:0),'stable or landed');
  cases++
 }
}

