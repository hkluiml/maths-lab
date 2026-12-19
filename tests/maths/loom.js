
for(let c=2;c<=8;c++)for(let a=0;a<=c;a++)for(let r=2;r<=8;r++)for(let b=0;b<=r;b++){
 let ct=countsL(a,c,b,r),count=0;
 for(let x=0;x<c;x++)for(let y=0;y<r;y++)count+=clothColor(x,y,a,b)===3?1:0;
 assert(ct.n===count&&ct.d===r*c,'intersection');
 assert(ct.n*ct.v===ct.d*ct.u&&gcdL(ct.u,ct.v)===1,'reduced');
 if(a&&b&&a<c&&b<r)assert(ct.u/ct.v<Math.min(a/c,b/r),'estimate');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<300;i++){
 const {a,c,b,r}=loomTask(l);
 assert(a>0&&b>0&&a<c&&b<r&&Math.max(c,r)<=(l===0?5:8),'proper fractions');
 if(l===2)assert(gcdL(a*b,c*r)>1,'reduction required');cases++
}
