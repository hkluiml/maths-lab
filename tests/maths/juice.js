
for(let x=0;x<=1000;x+=50)for(let y=0;y<=2000;y+=100)for(let i=0;i<2;i++)for(let s of scoops){
 const v=[x,y],d=toOther(v,i,s);
 assert(d[0]+d[1]===x+y&&d.every((q,j)=>q>=0&&q<=caps[j]),'conservation capacity');
 assert((v[i]-d[i]===s||d[i]===0||d[1-i]===caps[1-i])&&d[i]<=v[i],'until empty full or dose');
 cases++
}
for(let i=0;i<2;i++)for(let j=0;j<=caps[i];j+=10){
 glassWide=[true,true];const low=waterY(i,j),w1=glassShape(i,true).w;
 glassWide=[false,false];const high=waterY(i,j),w2=glassShape(i,false).w;
 assert(low>=high&&Math.abs((365-low)*w1-(365-high)*w2)<1e-7,'equal amounts');
 assert(Math.abs((365-high)*w2/40-j)<1e-7,'scale');cases++
}
for(let l=0;l<3;l++)for(let i=0;i<320;i++){
 const {idx,target,wide}=juiceProblem(l),g=glassShape(idx,wide);
 assert(target>0&&target<=caps[idx]&&target%10===0,'bounds');
 if(l===0)assert(target%g.step===0,'on tick');
 let t=mixture(target);
 assert(1000*Number(t.match(/(\d+) L/)?.[1]||0)+Number(t.match(/(\d+) mL/)?.[1]||0)===target,'mixed units');cases++
}
