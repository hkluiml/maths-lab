
for(let l=0;l<5;l++)for(let i=0;i<300;i++){
 const p=wheelQuestion(l),d=2*p.r;
 assert(p.l===l&&Number.isInteger(d)&&d>=4&&d<=20,'radius bounds');
 let target=[p.giveD?d/2:d,d*3.14,d*1.57+d,d*.785+d,p.giveD?d/2:d][l];
 assert(Math.abs(target-wheelValue(p))<1e-8,'closed boundary / inverse');
 assert(wheelWhy(p).includes(fmt(target,2)+' cm'),'explanation');
 cases++
}
for(let r=2;r<=10;r++)for(let s=-90;s<=90;s++){
 let len=chordSize(r,s/100);
 assert(Math.abs(len*len/4+(s*r/100)**2-r*r)<1e-7,'chord');
 assert((len===diameter(r))===(s===0),'unique maximum');
 assert(Math.abs(rollLength(r,Math.abs(s)/90)-Math.PI*2*r*Math.abs(s)/90)<1e-7,'arc length');
 let a=centrePoint(0,0,r,s*12);assert(Math.abs(Math.hypot(...a)-r)<1e-6,'radius');cases++
}
