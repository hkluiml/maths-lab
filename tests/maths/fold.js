function areaByCoordinates(pts){
 return Math.abs(pts.reduce((n,[x,y],i)=>{const f=pts[(i+1)%pts.length];return n+x*f[1]-f[0]*y},0)/2)
}
for(let k=0;k<3;k++)for(let j=0;j<440;j++){
 let p=makePaper(k),{a,b,h,s}=p;
 assert(k===0?a===b:k===1?a===0:a>0&&a<b,'shape');
 const value=(k===0?b:k===1?b/2:(a+b)/2)*h;
 assert(sizeOf(p)===value,'formula');
 for(let i=0;i<=10;i++){
  const [left,right]=partsOf(p,i/10);
  const l=areaByCoordinates(left),r=areaByCoordinates(right);
  assert(k===0?Math.abs(l+r-value)<1e-7:l===value&&Math.abs(r-value)<1e-7,'rigid pieces');
 }
 const [x,y]=partsOf(p,1);
 if(k===0)assert(y[0][0]===b&&y[1][0]===b+s,'fit rectangle');
 else assert(Math.abs(y[1][0]-s-a)<1e-6&&Math.abs(y[2][0]-b)<1e-6&&Math.abs(y[3][0]-a-b)<1e-6,'share edge');
 cases++
}
