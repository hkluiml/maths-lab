let trip,clockAt,playing,hideLine,travel,query;
const totalTime=p=>16+p.wait;
const stopEnd=p=>8+p.wait;
const distanceAt=(p,t)=>Math.min(8,Math.max(0,t))*p.a+clamp(t-stopEnd(p),0,8)*p.b;
const speedAt=(p,t)=>t<8?p.a:t<stopEnd(p)||t>=totalTime(p)?0:p.b;
const journey=(a,b,wait)=>({a,b,wait});
function newTrip(){
 const a=rand(1,6);
 return journey(a,pick([1,2,3,4,5,6].filter(k=>k!==a)),pick([4,8]))
}
function question(p,l){
 const d=8*p.a,end=8*(p.a+p.b),s=stopEnd(p);
 if(l===0)return {ask:'巴士在中途停了多久？',unit:'s',value:p.wait,hint:'找水平線的兩端，讀出兩個時間。',why:`${s} − 8 = ${p.wait} s`};
 const when=`第 ${s} 秒至第 ${s+8} 秒`;
 if(l===1)return {ask:when+'，巴士行了多遠？',unit:'m',value:p.b*8,hint:'看兩個端點，累計路程增加了多少？',why:`${end} − ${d} = ${p.b*8} m`};
 return {ask:when+'，速率是多少？',unit:'m/s',value:p.b,hint:'用這段路程除以這段時間。',why:`<p>路程　${end} − ${d} = ${p.b*8} m</p><p>時間　${s+8} − ${s} = 8 s</p>${p.b*8} ÷ 8 = ${p.b} m/s`}
}
const X=t=>72+22*t,Y=d=>286-2.5*d,roadX=d=>79+d*10.85;
function chart(){
 const p=trip,a=[0,8,stopEnd(p),totalTime(p)],coords=a.map(t=>[X(t),Y(distanceAt(p,t))]);
 return svg('0 0 644 363',`<rect width="644" height="363" rx="24" fill="#fffdf5"/>
 <g font-size="21" font-weight="800">
 ${repeat(13,i=>`<path d="M72 ${Y(i*8)}H600" stroke="${i%2?'#e0e9e6':'#c1d6d8'}" stroke-width="1.8"/>
 ${i%2?'':`<text x="61" y="${Y(i*8)+7}" text-anchor="end">${i*8}</text>`}`)}
 ${repeat(7,i=>`<path d="M${X(i*4)} 46V293" stroke="#b7d3da" stroke-width="1.8"/><text x="${X(i*4)}" y="317" text-anchor="middle">${i*4}</text>`)}
 <text x="24" y="28">路程 (m)</text><text x="622" y="347" text-anchor="end">時間 (s)</text></g>
 <path d="M72 39V286H614" fill="none" stroke="#294e61" stroke-width="3.5" stroke-linecap="round"/>
 <defs><clipPath id="trailClip"><rect id="progressClip" width="640" height="340"/></clipPath></defs>
 <g clip-path="url(#trailClip)" stroke-linecap="round" stroke-linejoin="round" fill="none">
 ${repeat(3,i=>`<path d="M${coords[i]}L${coords[i+1]}" stroke="${['#0a8090','#c25f18','#8054ca'][i]}" stroke-width="6"/>`)}
 ${coords.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="white" stroke="#215269" stroke-width="3.8"/>`).join('')}</g>
 <g fill="none" stroke="#bd453d" stroke-width="2.5" stroke-dasharray="7 4"><path id="tracker"/></g>
 <circle id="position" r="9" fill="#ff6150" stroke="white" stroke-width="3"/>
 <rect x="57" y="30" width="563" height="268" fill="transparent" class="drag" id="trace"/>`,'chart','巴士的路程和時間行程圖')
}
function street(){
 const building=(x,i,h)=>group(x,83-h,1,`<rect rx="4" width="56" height="${h}" fill="${['#5e9cc1','#7ebac8','#90c7de','#829fc6'][i%4]}"/>
 ${repeat(Math.floor(h/13),j=>repeat(3,k=>`<rect x="${8+k*15}" y="${5+j*13}" width="9" height="6" fill="#ceeeeb"/>`))}`);
 const tree=(x,s)=>group(x,117,s,`<path d="M0 0V-39" stroke="#894d37" stroke-width="7"/><path d="M-17-19Q-36-28-16-46Q-10-83 10-66Q23-56 16-46Q39-30 15-18Z" fill="#36a773"/><path d="M-18-28Q-26-46-5-62Q10-59 4-41Q5-22-18-28" fill="#70c74e"/>`);
 const pole=(x,finish)=>group(x,116,1,`<rect x="-4" y="-82" width="8" height="82" fill="#415570"/>
 <circle cy="-83" r="22" fill="${finish?'#0d7777':'#eb8e27'}" stroke="white" stroke-width="4"/>
 <g fill="#fff">${finish?'<path d="M-7-69v-26h19l-6 6 6 6H-4v14Z"/>':'<path d="M-9-94h6v22h-6zM3-94h6v22H3z"/>'}</g>`);
 return svg('0 0 1200 183',`${cloud(159,38,.99,'#ffffffdc')}${cloud(960,27,.85,'#ffffffcf')}
 <path d="M0 84Q270-27 420 54Q565-16 753 50Q998-25 1250 80V100H0" fill="#7acac2"/>
 ${repeat(21,i=>building(i*59,i,21+i*37%52))}
 <path d="M710 82 716 8 729 0 742 8 749 82Z" fill="#618db6"/><path d="M717 14 742 40 712 78M742 14 715 40 745 78" fill="none" stroke="#c4f9ff" stroke-width="3"/>
 <path d="M0 83H1200V120H0" fill="#54c5e1"/><path d="M0 111H1200V142H0" fill="#8bd16e"/>
 ${repeat(12,i=>`<path d="M${22+i*107} ${91+i*19%17}q18 4 39 0" stroke="#def7ff" stroke-width="4" fill="none" stroke-linecap="round"/>`)}
 ${repeat(12,i=>tree(i*107+28,.62+i*3%5/12))}
 <rect x="0" y="120" width="1200" height="63" rx="12" fill="#48687b"/>
 <path d="M12 164H1190" stroke="#fff5c5" stroke-width="5" stroke-dasharray="37 22"/>
 ${trip.wait?pole(roadX(trip.a*8),false):''}${pole(roadX(8*(trip.a+trip.b)),true)}
 <g id="bus">${expressBus(0,117,.82)}</g>`,'street','巴士沿海濱向右行駛')
}
function toTime(t){
 clockAt=clamp(t,0,totalTime(trip));
 const d=distanceAt(trip,clockAt),x=X(clockAt),y=Y(d);
 const put=(id,key,v)=>$(id).setAttribute(key,v);
 put('#bus','transform',`translate(${roadX(d)} 0)`);
 put('#tracker','d',`M72 ${y}H${x}V286`);
 put('#position','cx',x);put('#position','cy',y);
 put('#progressClip','width',hideLine?x+1:644);
 $('#time').value=clockAt;
 const reading=Math.round(clockAt*10)/10;
 $('#when').textContent=fmt(reading,1);
 $('#distance').textContent=fmt(distanceAt(trip,reading),1);
 $('#phase').textContent=reading===totalTime(trip)?'到達':reading<8?'前段':reading<stopEnd(trip)?'停站':'後段';
 if($('#rate'))$('#rate').textContent=speedAt(trip,reading)
}
function playLabel(){
 const el=$('[data-act=playtrip]');if(!el)return;
 el.innerHTML=icon(playing?'pause':clockAt>=totalTime(trip)?'reset':'play');
 el.setAttribute('aria-label',playing?'暫停':clockAt>=totalTime(trip)?'重播':'播放')
}
function pauseTrip(){playing=false;stopAnimation();playLabel()}
function playTrip(){
 if(playing){pauseTrip();return}
 if(clockAt>=totalTime(trip))toTime(0);
 playing=true;playLabel();
 const start=clockAt,delta=totalTime(trip)-start;
 tween(delta*440,t=>toTime(start+delta*t),pauseTrip,t=>t)
}
function readout(){
 return `<div class="readout row"><span id="phase"></span><div><b id="when"></b> s</div><div><b id="distance"></b> m</div>${state.challenge?'':'<div><b id="rate"></b> m/s</div>'}</div>`
}
function controlsTrip(){
 if(state.challenge)return `<div class="questionTrip">${query.ask}</div><div class="row math tripAnswer">${field('response','答案',3)} ${query.unit} ${btn('check','檢查','btn primary')}</div>`;
 return `<div class="settingsTrip">${[['a','前段','m/s'],['wait','停站','s'],['b','後段','m/s']].map(([key,title,unit])=>`<div class="row speedSet"><strong>${title}</strong>${stepper(key,trip[key],key==='wait'?0:1,key==='wait'?8:6,title,key==='wait'?4:1)}<span>${unit}</span></div>`).join('')}</div>${btn('later',imageLabel(hideLine?'eye':'eyeoff',hideLine?'顯示全程':'隱藏未行部分'),'chip')}`
}
function resetTime(){clockAt=0;playing=false;hideLine=false}
run({
 init(){
  drag('#trace',(el,e)=>{
   const chart=$('.chart');
   const to=ev=>{pauseTrip();toTime(Math.round((pointAt(chart,ev).x-72)/22));playLabel()};
   to(e);return {move:to,end:to}
  });
  stage.addEventListener('input',e=>{
   if(e.target.id==='time'){pauseTrip();toTime(+e.target.value);playLabel()}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pauseTrip()});
  document.addEventListener('click',e=>{if(playing&&e.target.closest('#teacher,#answer,#level'))pauseTrip()})
 },
 newRound(l,c){trip=c?fresh(newTrip,trip):journey(5,2,4);query=question(trip,l)},
 reset(){if(!state.challenge)trip=journey(5,2,4);resetTime()},
 draw(){
  stage.innerHTML=`<div class="expedition">${street()}
   <div class="deskTrip">${chart()}
   <div class="dataTrip">${readout()}
    <div class="row timer">${btn('playtrip',icon('play'),'round primary','','播放')}<input type="range" min="0" max="${totalTime(trip)}" step=".1" id="time" aria-label="行車時間（秒）">
    ${btn('rewindTrip',icon('back'),'round','','回到起點')}</div>
    ${controlsTrip()}
   </div></div></div>`;
  toTime(clockAt);playLabel()
 },
 prompt:()=>state.level===0?'哪一段路程沒有增加？':'拖動紅點讀行程圖。',
 action(k,n){
  if(k==='playtrip')playTrip();
  if(k==='rewindTrip'){pauseTrip();toTime(0);playLabel()}
  if(k==='later'){
   hideLine=!hideLine;pauseTrip();drawAgain()
  }
  if(['a','b','wait'].includes(k)){pauseTrip();trip[k]+=n;clockAt=0;drawAgain()}
  if(k==='check'&&!state.solved){
   const v=numberOf('response'),ok=v===query.value;
   if(!Number.isInteger(v))return feedback(false,'請填上數字。');
   if(ok)$('#response').disabled=true;
   feedback(ok,ok?`答對了！${v} ${query.unit}`:query.hint)
  }
 },
 solution:()=>query.why
})
