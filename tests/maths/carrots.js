for(let n=1;n<=20;n++)for(let m=1;m<=20;m++){
 const counts=[n,m],dist=startB(counts);
 assert(compareB(counts)===(n===m?1:n>m?0:2),'ordering');
 let links=Array(m).fill(-1);
 for(let k=0;k<=Math.min(n,m);k++){
  const unique=links.filter(x=>x>=0);
  assert(unique.length===k&&new Set(unique).size===k,'one to one');
  const complete=assignB(links,n,false);
  assert(complete.filter(x=>x>=0).length===Math.min(n,m),'exhaustion');
  if(k<Math.min(n,m))links=assignB(links,n,true);
  cases++
 }
 assert(pairB(links,n,0,0).join()===links.join(),'duplicate');
 const free=pairB(links,n,0,-1);
 assert(free[0]===-1&&links[0]===0,'reversible');
 const mapped=fruitB(counts,dist,0,links);
 assert(mapped[0]===posB(counts,dist,0,0)[0]&&mapped[1]<279,'matched position');
 for(let j=0;j<2;j++){
  const {min,max}=spanB(counts[j],j);
  assert(min<=max&&max<1000,'span');
  for(const spread of [min,max]){
   for(let i=0;i<counts[j];i++){
    const [x,y,s]=posB(counts,[spread,spread],i,j);
    assert(x>=49&&x<=1066&&y-80*s>=34&&y+52*s<=425,'within board');
    if(i>0)assert(x-posB(counts,[spread,spread],i-1,j)[0]>=Math.max(50,(j?78:89)*s)-1e-5,'non-overlap')
   }
  }
 }
}
for(let l=0;l<3;l++)for(let i=0;i<450;i++){
 const q=promptB(l),[a,b]=q.n;
 assert(a>=1&&b>=1&&a<=20&&b<=20,'scope');
 assert(q.answer===(l===1?Number(b<a):a===b?1:a>b?0:2),'answers');
 cases++
}
