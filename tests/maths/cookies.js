for(let big=0;big<3;big++){
 const d=setY(big);
 assert(d.length===12&&new Set(d.map(a=>a.join(''))).size===12,'one of each');
 for(let a=0;a<3;a++){
  const groups=splitY(d,a),n=big===a?3:2;
  assert(whyY(d,groups,n)===a&&whyY(d,groups.map(b=>n+1-b),n)===a,'one rule, any order');
  assert(whyY(d,groups.map((v,i)=>i?1:0),n)==='missing','incomplete');
  assert(whyY(d,d.map(()=>1),n)==='empty','empty group');
  const wrong=groups.slice();wrong[0]=2;
  assert(whyY(d,wrong,n)==='mixed','mixed rule');
  if(n===3)for(let i=1;i<=3;i++)assert(whyY(d,groups.map(v=>v===i?2:1),2)===a,'one and rest');
  cases++
 }
}
for(let n=2;n<=3;n++)for(let test=0;test<700;test++){
 const v=Array.from({length:12},()=>rand(0,n)),pt=layoutY(v,n,false);
 for(let i=0;i<12;i++){
  const [x,y,s]=pt[i],b=binY(v[i],n,false);
  assert(x-46*s>=b.x&&x+46*s<=b.x+b.w&&y-46*s>=b.y+62&&y+50*s<=b.y+b.h,'inside tray');
  for(let j=0;j<i;j++)assert(Math.max(Math.abs(x-pt[j][0]),Math.abs(y-pt[j][1]))>=49*(s+pt[j][2]),'disjoint')
 }
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<500;i++){
 const a=makeY(l),g=splitY(a.data,a.rule);
 assert(whyY(a.data,g,a.boxes)===a.rule,'answer is unique');
 assert(l===2||a.boxes===l+2,'by level');
 cases++
}
