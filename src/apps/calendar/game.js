const weekK=['日','一','二','三','四','五','六'],msK=86400000;
const serialK=(y,m,d)=>Date.UTC(y,m-1,d)/msK;
const lowK=serialK(1900,1,1),highK=serialK(2199,12,31);
const todayK=(now=Date.now())=>clamp(Math.floor((now+8*3600000)/msK),lowK,highK);
function partsK(n){
 const dt=new Date(n*msK),y=dt.getUTCFullYear(),m=dt.getUTCMonth()+1,d=dt.getUTCDate(),w=dt.getUTCDay();
 return {y,m,d,w}
}
function dateK(n,year=false){
 const {y,m,d}=partsK(n);
 return (year?y+' 年 ':'')+m+' 月 '+d+' 日'
}
const lengthK=(y,m)=>serialK(y,m+1,1)-serialK(y,m,1);
const changeK=(y,m,d)=>clamp(serialK(y,m,Math.min(d,lengthK(y,m))),lowK,highK);
function pageK(n,first){
 const {y,m}=partsK(n),day1=serialK(y,m,1);
 const offset=(partsK(day1).w-first+7)%7;
 return {y,m,begin:day1-offset,rows:Math.ceil((offset+lengthK(y,m))/7)}
}
function questionK(l){
 const y=rand(2019,2037),m=rand(1,12);
 const days=lengthK(y,m);
 const delta=l===0?0:l===1?pick([-7,7]):pick([-1,1]);
 const d=l===2?(delta<0?1:days):l===1?(delta<0?rand(8,days):rand(1,days-7)):rand(1,days);
 const start=serialK(y,m,d);
 return {start,delta,first:rand(0,1)}
}
let taskK,dayK,firstK,focusK,hiddenK,editYearK;
function chooseDayK(n){
 dayK=clamp(n,lowK,highK);
 if(focusK!==null)focusK=partsK(dayK).w
}
function monthK(){
 const {m}=partsK(dayK);
 const year=`<div class="row pickYearK">${btn('yearStepK',icon('minus'),'round',-1,'上一年',editYearK<=1900?'disabled':'')}
 ${btn('yearK',editYearK+' 年 '+icon('pencil',22),'btn',0,'輸入年份')}
 ${btn('yearStepK',icon('plus'),'round',1,'下一年',editYearK>=2199?'disabled':'')}</div>`;
 modal(`<h2>選擇月份</h2>${year}<div class="pickMonthK">${repeat(12,i=>btn('monthK',(i+1)+' 月','btn '+(m===i+1?'primary':''),i+1))}</div>`)
}
function showK(){
 const test=state.challenge,quiz=test&&!state.solved;
 const {y,m,d,w}=partsK(dayK),page=pageK(dayK,firstK);
 const ask=quiz&&taskK.delta===0;
 const top=`${y} 年　${m} 月`;
 const header=test?`<strong>${top}</strong>`:`${btn('flipK',icon('back'),'round',-1,'上月',y===1900&&m===1?'disabled':'')}
 ${btn('pickK',top+icon('down'),'pickK',0,'選擇年和月')}
 ${btn('flipK',icon('forward'),'round',1,'下月',y===2199&&m===12?'disabled':'')}`;
 const start=page.begin-(quiz&&taskK.start+taskK.delta<page.begin?7:0);
 const rows=Math.max(page.rows+(start<page.begin?1:0),quiz?Math.ceil((taskK.start+taskK.delta-start+1)/7):0);
 const weekdays=repeat(7,i=>{
  const n=(i+firstK)%7;
  const name='星期'+weekK[n];
  const active=n===focusK;
  const cls=`wdK wdK${n}${active?' activeK':''}`;
  const word=!test&&hiddenK===1&&n===w?'？':name;
  return test&&!ask?`<span class="${cls}">${word}</span>`:btn('weekK',word,cls,n,name,`aria-pressed="${active}"`)
 });
 const grid=repeat(7*rows,i=>{
  const n=start+i,a=partsK(n),out=a.m!==m;
  const selected=n===dayK,marked=focusK===a.w;
  const cls=`dateK wdK${a.w}${out?' adjacentK':''}${marked?' guideK':''}${selected?' selectedK':''}${test&&n===taskK.start?' originK':''}`;
  const hide=selected&&!test&&hiddenK===2;
  const name=hide?'?':a.d;
  const content=(out?`<small>${a.m}月</small>`:'')+name;
  const active=(!test||quiz&&!ask)&&n>=lowK&&n<=highK;
  return active?btn('dayK',content,cls,n,hide?'被蓋住的日子':dateK(n,true),`aria-pressed="${selected}"`):`<span class="${cls}" data-day="${n}">${content}</span>`
 });
 const crown=svg('0 0 240 109',sparkle(206,45,13,'#fff')+sparkle(35,76,12,'#f4a239')+birdK(117,68,.96,-5),'birdK');
 const nav=(step,label)=>`<div class="row jumpsK">${[-1,1].map(dir=>btn('jumpK',(step===1?(dir===1?'後':'前')+label:label+(dir===1?'後':'前')),'btn jumpK',dir*step,'',dayK+step*dir<lowK||dayK+step*dir>highK?'disabled':'')).join('')}</div>`;
 const blind=(on,n)=>btn('hideK',icon(on?'eye':'eyeoff',22),'round blindK',n,(on?'揭開':'遮起')+(n===1?'星期':'日期'));
 const concealD=!test&&hiddenK===2,concealW=ask||!test&&hiddenK===1;
 const dayLabel=`<div class="row dateWordK"><span id="readDayK">${concealD?'? 月 ? 日':dateK(dayK)}</span>${test?'':blind(concealD,2)}</div>`;
 const weekLabel=`<div class="row weekWordK"><span id="readWeekK">星期${concealW?'？':weekK[w]}</span>${test?'':blind(concealW,1)}</div>`;
 const askText=taskK.delta===0?'星期幾？':(taskK.delta<0?'前':'後')+(Math.abs(taskK.delta)===1?'一天':'一星期')+'是哪一天？';
 const note=quiz&&taskK.delta?`<div class="findK">${askText}</div>`:weekLabel;
 const row=test?'':`<div class="toolbarK">${nav(1,'一天')}${nav(7,'一星期')}</div>
 <div class="row miscK">${btn('todayK','今天','btn yellow')}${btn('firstK',icon('swap',20)+'改由週'+weekK[1-firstK]+'起','btn',0,'轉換最左邊的星期欄')}</div>`;
 stage.innerHTML=`<div class="frameK">
 <section class="calendarK">
 <div class="row headerK">${header}<i></i><i></i></div>
 <div class="weeksK">${weekdays}</div>
 <div class="daysK" style="--rows:${rows}">${grid}</div>
 </section>
 <aside class="actionsK">${crown}<div class="leafK">${dayLabel}${note}</div>${row}</aside>
 </div>`
}
run({
 newRound(l,c){taskK=c?fresh(()=>questionK(l),taskK):{start:todayK(),first:0,delta:0}},
 reset(){dayK=taskK.start;firstK=taskK.first;focusK=null;hiddenK=0},
 draw:showK,
 prompt:()=>taskK.delta?'按月曆中的日子。':'按月曆上方的星期。',
 action(k,n){
  if(state.challenge){
   if(state.solved)return;
   const {delta,start}=taskK;
   const answer=start+delta;
   const ok=delta?n===answer:n===partsK(start).w;
   const hint=delta===0?'找到圈起的日子，向上看同一欄。':Math.abs(delta)===7?'上、下相隔一行，就是一星期。':'月尾的下一天是下個月的 1 日。';
   feedback(ok,ok?`${dateK(answer)}是星期${weekK[partsK(answer).w]}。`:hint);
   if(ok){dayK=answer;focusK=partsK(answer).w;showK()}
   return
  }
  const a=partsK(dayK);
  if(k==='pickK'){editYearK=a.y;monthK();return}
  if(k==='yearStepK'){editYearK=clamp(editYearK+n,1900,2199);monthK();return}
  if(k==='yearK'){integerPad('年份',editYearK,1900,2199,v=>{editYearK=v;monthK()});return}
  if(k==='monthK'){closeModal();chooseDayK(changeK(editYearK,n,a.d))}
  if(k==='flipK')chooseDayK(changeK(a.y,a.m+n,a.d));
  if(k==='dayK')chooseDayK(n);
  if(k==='jumpK')chooseDayK(dayK+n);
  if(k==='todayK'){chooseDayK(todayK());hiddenK=0}
  if(k==='hideK')hiddenK=hiddenK===n?0:n;
  if(k==='firstK')firstK=1-firstK;
  if(k==='weekK')focusK=focusK===n?null:n;
  drawAgain()
 },
 solution(){
  const start=taskK.start,end=start+taskK.delta;
  return `<div>${dateK(start,true)}　星期${weekK[partsK(start).w]}</div>
  ${start===end?'<p>從日期向上看，同一欄的標題就是星期幾。</p>':`<p>${taskK.delta<0?'往前':'往後'}數 ${Math.abs(taskK.delta)} 天，從旁邊的日子數 1。</p><div>${dateK(end,true)}　星期${weekK[partsK(end).w]}</div>`}`
 }
})
