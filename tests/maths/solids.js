for(let k of [0,1,2,3,4])for(let i=0;i<420;i++){
 const n=3+i%4,pt=[rand(-220,220),rand(-170,170),rand(-130,130)];
 const pose=[(i-210)*piV/37,(i%35-17)*piV/34,(i%4)*piV/2];
 const p=xyzV(pt,pose);
 assert(Math.abs(Math.hypot(...pt)-Math.hypot(...p))<1e-6,'rigid rotation');
 const obj=drawingV(k,n,pose,i%5,i%2!==0,'test',true);
 assert(!/(NaN|Infinity|undefined)/.test(obj)&&obj.includes('stroke'),'finite geometry');
 if(k===0||k===2){
  const faces=meshV(n,k===2,pose);
  assert(faces.length===n+(k===2?1:2),'face count');
  const seen=faces.filter(f=>f.norm[2]>1e-7);
  assert(seen.length>=1,'visible faces');
  const vs=new Set();
  for(let {poly,norm} of faces){
   const [x,y,z]=poly[0];
   for(let [u,v,w] of poly){
    vs.add([u,v,w].join(','));
    assert(Math.abs((u-x)*norm[0]+(v-y)*norm[1]+(w-z)*norm[2])<1e-6,'planar sides');
    assert(u*u+v*v<174*174,'projected bounds');
   }
  }
  assert(vs.size===(k===2?n+1:n*2),'vertex count')
 }
 if(k===3){
  const {c,ry,x,y,inside}=coneV(pose[1],114,117);
  if(!inside&&ry>1e-5){
   assert(Math.abs((x/114)**2+((y-c)/ry)**2-1)<1e-7,'on ellipse');
   assert(Math.abs((x/114)**2+(y+c)*(y-c)/(ry*ry))<1e-7,'tangent')
  }else if(inside)assert(ry>=2*c-1e-5,'cap occlusion')
 }
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<400;i++){
 const s=chooseSolid(l);
 assert(typesV[s.k]&&s.n>=3&&s.n<=6&&colorsV[s.color]&&s.l===l,'valid prototype');
 assert(l!==2||s.v[1]===piV/2,'top view');
 const moved=moveV(s.v,5-i/3,i/8-20);
 assert(Math.abs(moved[1])<=piV/2+1e-6,'tilt bounds');
 cases++
}
