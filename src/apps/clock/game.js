let clockTask,minutes,show24,showDigital,guideDots,mark,hop;
const pad=n=>String(n).padStart(2,'0');
const mod=(n,m)=>(n%m+m)%m;
function zone(t){
 if(t===0||t===1440)return '午夜';
 if(t===720)return '正午';
 return t<720?'上午':'下午'
}
const clockNumber=t=>Math.floor(t/60)%12||12;
const digital=(t,full)=>`${full?pad(Math.floor(t/60)):clockNumber(t)}:${pad(t%60)}`;
function analogue(t,early=false){
 return `${clockNumber(t)}時${t%60===0?'':early&&t%60===30?'半':t%60+'分'}`
}
function uniqueTimes(times,fmt,n){
 const items=[...new Set(times.map(fmt))];
 if(items.length<n)throw Error('Missing clock choice');
 return shuffled(items.slice(0,n))
}
function makeTime(l,focus=0){
 const h=rand(1,12);
 if(l===2){
  const s=rand(1,9)*60+rand(6,11)*5,delta=rand(1,12)*5,t=s+delta;
  return {l,t,s,correct:delta+' 分鐘',choices:uniqueTimes([delta,delta%60+5,mod(delta-10,60)+5],v=>v+' 分鐘',3)}
 }
 const t=l===0?h*60+(focus===1?0:focus===2?30:pick([0,30])):l===1?h*60+rand(0,59):pick([rand(0,287)*5,rand(0,287)*5,0,720,1440]);
 const fmtV=v=>l===3?digital(v,true):analogue(v,l===0);
 const m=t%60;
 const values=l===3?[t,mod(t+720,1440),mod(t+60,1440),mod(t-60,1440)]:
 l===0?[t,t+60,focus?t-60:m?t-30:t+30]:[t,t+60,t-m+mod(m+5,60)];
 return {l,t,correct:fmtV(t),choices:uniqueTimes(values,fmtV,3)}
}
function clockAngle(t){return [mod(t,720)/2,mod(t,60)*6]}
function timeDelta(deg){return mod(deg+180,360)-180}
function clampClock(t,begin){
 if(begin!==null)return clamp(Math.round(t),begin,begin+60);
 return Math.round(t)===1440?1440:mod(Math.round(t),1440)
}
function owlScene(){
 return `<div class="skyDay">${svg('0 0 1300 700',`<g class="sunClock">${group(1080,122,1,`<circle r="60" fill="#ffda61"/><circle r="74" fill="none" stroke="#ffb33b" stroke-width="13" stroke-dasharray="5 21" stroke-linecap="round"/>${face(0,0,1.4)}`)}
 ${cloud(162,129,1.56)}${cloud(1134,223,2.03,'#fff9')}</g>
 <g class="starsClock">${repeat(27,i=>sparkle(i*173%1300,i*53%610,5+i%6,'#fff9c3'))}
 <path d="M1092 61C1019 48 988 171 1077 187Q1135 199 1153 126Q1075 163 1092 61Z" fill="#ffed9d"/></g>
 <path d="M0 609Q198 464 572 631Q1048 477 1300 555V710H0" fill="#88bb75"/>
 <path d="M0 641Q278 578 694 639Q1030 567 1300 633V710H0" fill="#539966"/>
 ${repeat(7,i=>group(i*222,645+i%2*42,.62+i%4*.13,`<path d="M0-74V0" stroke="#624023" stroke-width="16"/><path d="M0-188-59-104H-38L-69-47H69L37-104H59Z" fill="#20745e"/>`))}
 `)}</div>`
}
function owlDial(){
 const eye=(x,d)=>group(x,-248,.97,`<ellipse rx="60" ry="55" fill="#fff4d8" stroke="#874931" stroke-width="5"/>
 <ellipse cx="${d*5}" rx="28" ry="32" fill="#473242"/><circle cx="${d*5+7}" cy="-12" r="10" fill="white"/><circle cx="${d*5-9}" cy="11" r="4" fill="white"/>`);
 const hand=(isHr,len,col)=>`<g id="${isHr?'hoursHand':'minutesHand'}" class="clockHand ${state.challenge?'':'drag'}">
 <path d="M0 19V-${len-6}" stroke="${col}" stroke-width="${isHr?16:11}" stroke-linecap="round"/>
 <path d="M-12-${len-17} 0-${len+5} 12-${len-17}Z" fill="${col}"/>
 <path d="M0-32V-${len+5}" stroke="transparent" stroke-width="43" stroke-linecap="round"/></g>`;
 return svg('-292 -365 584 635',`<path d="M-194-103Q-225-207-205-343L-107-298Q-13-341 109-299L206-343Q225-180 193-106Q338-8 245 143L145 197H-145L-245 143Q-330-8-194-103" stroke="#823f2e" stroke-width="8" stroke-linejoin="round" fill="#bc673c"/>
 <path d="M-193-296-167-202-123-262ZM193-296 167-202 123-262Z" fill="#f99965"/>
 ${eye(-68,1)}${eye(68,-1)}
 <g fill="#ee9460"><ellipse cx="-132" cy="-188" rx="23" ry="12"/><ellipse cx="132" cy="-188" rx="23" ry="12"/></g>
 <path d="M-21-221Q0-240 21-221L0-189Z" fill="#ffb73e" stroke="#9d4320" stroke-width="4"/>
 <circle r="226" fill="#edac6c" stroke="#884931" stroke-width="8"/>
 <circle r="205" fill="#fffdf0" stroke="#875037" stroke-width="5"/>
 <circle r="192" fill="none" id="elapsed" stroke="#74dfbc" stroke-width="18" transform="rotate(-90)" pathLength="60" stroke-dasharray="0 61"/>
 ${repeat(60,i=>`<path d="M0-198V-${i%5?189:175}" transform="rotate(${i*6})" stroke="${i%5?'#8c7a69':'#6e4d3a'}" stroke-linecap="round" stroke-width="${i%5?3:6}"/>`)}
 ${repeat(12,i=>{
  const t=i*Math.PI/6;
  return `<text x="${149*Math.sin(t)}" y="${-149*Math.cos(t)+15}" font-size="43" text-anchor="middle" style="fill:#493637">${i||12}</text>`
 })}
 <g id="minuteHints">${repeat(12,i=>`<text font-size="19" text-anchor="middle" style="fill:#16636f;paint-order:stroke;stroke:#fff4bf;stroke-width:5" x="${215*Math.sin(i*Math.PI/6)}" y="${-215*Math.cos(i*Math.PI/6)+6}">${pad(i*5)}</text>`)}</g>
 ${info.junior?'<g id="hourSpan"><path d="M0 -170 A170 170 0 0 1 85 -147.224" fill="none" stroke="#f8b261" stroke-width="12" stroke-linecap="round"/></g>':''}
 <g id="hands">${hand(true,83,'#e0533d')}${hand(false,123,'#126b8f')}</g>
 <circle r="17" fill="#ffdb5e" stroke="#754229" stroke-width="5"/>
 ${[-1,1].map(sign=>group(sign*107,201,1,`${repeat(3,i=>`<ellipse cx="${(i-1)*19}" cy="${i===1?7:2}" rx="13" ry="22" fill="#ffc54b" stroke="#a55523" stroke-width="4"/>`)}`)).join('')}`,'owlClock','貓頭鷹指針鐘')
}
function updateClock(t){
 minutes=clampClock(t,mark);
 const [hour,min]=clockAngle(minutes);
 $('#hoursHand').setAttribute('transform',`rotate(${hour})`);
 $('#minutesHand').setAttribute('transform',`rotate(${min})`);
 const e=$('#elapsed');
 e.setAttribute('transform',`rotate(${(mark??0)*6-90})`);
 e.setAttribute('stroke-dasharray',mark===null?'0 61':`${minutes-mark} 61`);
 $('#minuteHints').style.display=guideDots?'':'none';
 const twilight=!info.junior&&(minutes<360||minutes>=1140);
 lab.classList.toggle('night',twilight);
 if(info.junior){
  const h=$('#hourSpan');
  h.setAttribute('transform',`rotate(${Math.floor(minutes/60)%12*30})`);
  h.style.display=!state.challenge&&partClock===1&&minutes%60!==0?'':'none';
  $('#minutesHand').style.opacity=partClock===1?'.15':'1';
  $('#hoursHand').style.opacity=partClock===2?'.15':'1';
  if(!state.challenge){
   $('#timeValue').textContent=showDigital?(minutes%30===0?analogue(minutes,true):'…'):'？';
   $$('[data-act=halfClock]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.n===minutes%60)));
  }
  return
 }
 if(state.challenge)return;
 $('#timeLabel').textContent=showDigital?(show24?(minutes===0?'一天開始':minutes===1440?'一天結束':'24 小時制'):zone(minutes)):'看看鐘面';
 $('#timeValue').textContent=showDigital?digital(minutes,show24):'?:??';
 $('#dayRange').value=minutes;
 $('#dayRange').setAttribute('aria-valuetext',digital(minutes,true));
 $('#passage').textContent=mark!==null?`${analogue(mark)} → ${minutes-mark} 分鐘`:showDigital&&!show24?analogue(minutes):'拖動長針或短針';
 for(const el of $$('[data-act=moveClock]'))el.disabled=mark!==null&&((minutes>=mark+60&&el.dataset.n>0)||(minutes<=mark&&el.dataset.n<0))
}
function adjust(t){
 const from=minutes;stopAnimation();
 const to=mark===null?t:clamp(t,mark,mark+60);
 tween(clamp(Math.abs(to-from)*12,220,1050),f=>updateClock(Math.round(from+f*(to-from))))
}
let partClock=0;
function firstClock(){
 return `<div class="firstClock stack">
 ${btn('clockHide',`<span id="timeValue"></span>${icon(showDigital?'eyeoff':'eye',27)}`,'btn readClock',0,'顯示或遮起時間')}
 <div class="row halfClock">${btn('moveClock',icon('back'),'round',-30,'往前半小時')}
 <div class="segment" role="group" aria-label="報時">${btn('halfClock','整時','',0)}${btn('halfClock','半時','',30)}</div>
 ${btn('moveClock',icon('forward'),'round',30,'往後半小時')}</div>
 ${segment('partsClock',['兩枝針','時針','分針'],partClock,'觀察鐘針')}
 </div>`
}
function clockView(){
 const q=clockTask,l=q.l;
 const c=state.challenge;
 const ask=l===2?`由 ${analogue(q.s)} 到鐘面時間`:l===3?(q.t===0?'一天開始':q.t===1440?'一天結束':zone(q.t)):'現在是幾時？';
 const panel=c?`<h2 id="clockQuestion">${ask}</h2>
 <div class="timeChoices">${q.choices.map((s,i)=>btn('tell',s,'btn',i)).join('')}</div>`:`
 <div class="row clockForm">${segment('format',['12 小時','24 小時'],+show24,'報時制')}
 ${btn('clockHide',icon(showDigital?'eyeoff':'eye'),'round','','遮蓋或顯示時間')}</div>
 <div class="faceTime"><span id="timeLabel"></span><div id="timeValue"></div><span id="passage"></span></div>
 <input id="dayRange" type="range" min="${mark??0}" max="${mark===null?1440:mark+60}" aria-label="調校時間">
 <div class="row jumpClock">${btn('moveClock',icon('minus'),'round',-hop,'倒行')}${segment('hop',['1 分','5 分','30 分','1 小時'],[1,5,30,60].indexOf(hop),'每步')}${btn('moveClock',icon('plus'),'round',hop,'前進')}</div>
 <div class="row optionsTime">${btn('mark',mark===null?'記起點':'取消起點',mark===null?'btn yellow':'btn primary')}${btn('dots',guideDots?'隱藏分格':'顯示分格','btn')}</div>`;
 stage.innerHTML=`${owlScene()}<div class="timeHouse">${owlDial()}<div class="controlsTime">${info.junior&&!c?firstClock():panel}</div></div>`;
 updateClock(minutes)
}
run({
 init(){
  drag('.clockHand.drag',(el,e)=>{
   const svg=$('.owlClock'),hour=el.id==='hoursHand',base=minutes;
   const angle=v=>{let {x,y}=pointAt(svg,v);return Math.atan2(x,-y)*180/Math.PI};
   let prev=angle(e),total=0;stopAnimation();
   const move=v=>{const n=angle(v);total+=timeDelta(n-prev);prev=n;updateClock(base+total*(hour?2:1/6))};
   return {move,end(v){move(v);if(info.junior)adjust(Math.round(minutes/30)*30)},cancel(){updateClock(base)}}
  });
  stage.addEventListener('input',e=>{
   if(e.target.id==='dayRange'){stopAnimation();updateClock(+e.target.value)}
  })
 },
 newRound(l,c){clockTask=c?fresh(()=>info.junior?makeTime(0,l):makeTime(l),clockTask):{l:-1,t:info.junior?930:530}},
 reset(){partClock=0;minutes=clockTask.t;show24=false;showDigital=true;guideDots=false;mark=null;hop=5},
 draw:clockView,
 prompt:()=>info.junior?'看時針和分針。':['看短針和長針。','長針走一小格是一分鐘。','共過了多少分鐘？','用 24 小時制報時。'][state.level],
 action(k,n,el){
  if(info.junior&&!state.challenge){
   const v=Math.round(minutes/30)*30;
   if(k==='moveClock'){adjust(v+n);return}
   if(k==='halfClock'){adjust(Math.floor(v/60)*60+n);return}
   if(k==='partsClock'||k==='clockHide'){
    stopAnimation();minutes=clampClock(v,null);
    if(k==='partsClock')partClock=n;else showDigital=!showDigital;
    drawAgain();return
   }
  }
  if(k==='tell'&&!state.solved){
   const right=clockTask.choices[n]===clockTask.correct;
   if(right){$$('[data-act=tell]').forEach(t=>t.disabled=t!==el);el.classList.add('yellow');guideDots=clockTask.l===1;updateClock(minutes)}
   else if(clockTask.l===1){guideDots=true;updateClock(minutes)}
   feedback(right,right?'答對了！'+clockTask.correct:['短針剛走過哪個數字？','看外圈，先數每大格的 5 分。','先走到整時，再數餘下的分鐘。','正午是 12:00。留意一天的開始和結束。'][clockTask.l])
  }
  if(k==='format'||k==='clockHide'||k==='hop'||k==='dots'||k==='mark'){
   stopAnimation();
   if(k==='format'){show24=!!n;if(show24)mark=null;}
   if(k==='clockHide')showDigital=!showDigital;
   if(k==='dots')guideDots=!guideDots;
   if(k==='hop')hop=[1,5,30,60][n];
   if(k==='mark'){mark=mark===null?minutes:null;if(mark!==null){if(mark>1380){mark=null;toast('請從晚上 11 時或以前開始。');return}show24=false}}
   drawAgain()
  }
  if(k==='moveClock')adjust(minutes+n)
 },
 solution(){
  const {t,s,l,correct}=clockTask;
  if(l===2){
   const jump=60-s%60,delta=t-s;
   return `<p>${analogue(s)} → ${analogue(t)}</p>${delta>jump?jump+' + '+(delta-jump)+' = ':''}${correct}`
  }
  return `${correct}<p>${l===3?zone(t)+' '+analogue(t):l===0?t%60===30?'長針指着 6，是半時。':'長針指着 12，是整時。':'長針從 12 走了 '+(t%60)+' 小格。'}</p>`
 }
})
