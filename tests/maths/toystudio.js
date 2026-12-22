const epsilon=1e-6;
for(let i=-360;i<720;i++){
 const q=i/90;
 const a=projectQ(q,-153,0),b=projectQ(q,153,0);
 assert(Math.abs(a.x+b.x)<epsilon&&Math.abs(a.depth+b.depth)<epsilon,'opposite points');
 assert(Math.abs(Math.hypot(b.x-a.x,b.depth-a.depth)-306)<epsilon,'constant separation');
 const [c,s]=basisQ(q);
 assert(Math.abs(projectQ(q,-s,c).x)<epsilon&&Math.abs(projectQ(q,-s,c).depth-1)<epsilon,'camera basis');
 const high=projectQ(q,-153,0,110);
 assert(Math.abs(a.y-high.y-88)<epsilon,'perspective height');
 cases++
}
for(let k=0;k<4;k++)for(let id=0;id<2;id++){
 const [x1,x2]=id===0?[-153,153]:[153,-153],r=projectQ(k,x1,0),b=projectQ(k,x2,0);
 const relation=Math.abs(r.x-b.x)>10?(r.x<b.x?0:2):(r.depth>b.depth?1:3);
 assert(sideQ(k,id)===relation,'visible relation');
 assert(sideQ(oppositeQ(k),id)===sideQ(k,1-id),'reverse when facing the table on the other side');
 cases++
}
for(let l=0;l<3;l++)for(let k=0;k<350;k++){
 ui.newRound(l,true);ui.reset();
 assert(whoQ===0||whoQ===1,'toy');
 assert(atQ>=0&&atQ<4&&Number.isInteger(atQ),'station');
 if(l<2)assert(atQ%2===l,'axis');
 let wanted=l===2?(atQ+2)%4:atQ;
 assert(targetQ()===(wanted+2*whoQ)%4,'unique answer');
 assert(directionsQ[targetQ()]!==directionsQ[oppositeQ(targetQ())],'terms');
 cases++
}
