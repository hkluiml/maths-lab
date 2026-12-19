for(let a=0;a<4;a++)for(let i=0;i<64;i++){
 let j=reflected(i,a);
 assert(j>=0&&j<64&&reflected(j,a)===i&&sideOf(i,a)===-sideOf(j,a),'involution');
 for(let t of [0,.25,.5,.75,1]){
  const [m,n,u,v,l,k]=foldMatrix(a,t),x=i%8+.5,y=Math.floor(i/8)+.5;
  const toX=j%8+.5,toY=Math.floor(j/8)+.5,r=(1-Math.cos(t*Math.PI))/2;
  assert(Math.abs(m*x+u*y+l-(x+(toX-x)*r))<1e-7&&Math.abs(n*x+v*y+k-(y+(toY-y)*r))<1e-7,'projected fold');
  cases++
 }
}
for(let l=0;l<3;l++)for(let j=0;j<220;j++){
 const {a,art}=halfWing(l);
 const error=differentCells(art,a);
 assert(error.length>=5&&error.length<=10,'non-empty challenge');
 for(let i of error)art[i]=art[reflected(i,a)];
 assert(!differentCells(art,a).length,'matches');cases++
}
assert(!differentCells(seedArt().art,0).length,'symmetric artwork');
