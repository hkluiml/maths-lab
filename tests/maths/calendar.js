// Independent month lengths and weekday calculation (Gregorian Sakamoto rule).
function weekday(y,m,d){
 const delta=[0,3,2,5,0,3,5,1,4,6,2,4];
 if(m<3)y--;
 return (y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)+delta[m-1]+d)%7
}
for(let y=1900;y<=2199;y++)for(let m=1;m<=12;m++){
 const last=[31,28+Number(y%4===0&&(y%100!==0||y%400===0)),31,30,31,30,31,31,30,31,30,31][m-1];
 assert(lengthK(y,m)===last,'leap rule');
 const a=serialK(y,m,1),b=serialK(y,m,last);
 assert(b-a+1===last&&changeK(y,m,31)===b,'month end');
 for(let first=0;first<2;first++){
  const page=pageK(a,first);
  assert(page.begin<=a&&page.begin>a-7&&page.begin+7*page.rows>b&&page.rows>=4&&page.rows<=6,'whole month');
  assert(partsK(page.begin).w===first,'first weekday');
  for(let d of [1,8,14,21,last]){
   const day=serialK(y,m,d),ref=weekday(y,m,d),dt=partsK(day);
   assert(dt.y===y&&dt.m===m&&dt.d===d&&dt.w===ref,'read date');
   assert((day-page.begin+first)%7===ref,'weekday column');
   assert(partsK(day+7).w===ref&&partsK(day-7).w===ref,'week before and after')
  }
  cases++
 }
}
assert(todayK(Date.UTC(2026,11,31,15,59))===serialK(2026,12,31)&&todayK(Date.UTC(2026,11,31,16))===serialK(2027,1,1),'HK local midnight');
for(let l=0;l<3;l++)for(let i=0;i<500;i++){
 const {start,delta,first}=questionK(l),d=partsK(start),e=partsK(start+delta);
 const p=pageK(start,first),begin=p.begin-Number(start+delta<p.begin)*7,rows=Math.max(p.rows+Number(begin<p.begin),Math.ceil((start+delta-begin+1)/7));
 assert(rows>=4&&rows<=6&&begin<=start+delta&&start+delta<begin+7*rows,'answer always in view');
 assert(l===0?delta===0:l===1?Math.abs(delta)===7&&d.m===e.m&&d.w===e.w:Math.abs(delta)===1&&d.m!==e.m,'levels');
 cases++
}
