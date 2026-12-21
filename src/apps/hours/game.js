let lastH,questionH,startH,spanH,hiddenH,trainH,playingH;
const hourH=x=>1+((Math.floor(x)-1)%12+12)%12;
const labelH=x=>hourH(x)+' 時'+(x%1?'半':'');
const gapH=(s,e)=>hourH(e-s);
const positionH=i=>73+i*86;
const closestH=x=>clamp(Math.round((x-73)/86),1,12);
function problemH(l){
 const start=rand(1,12)+(l===0?0:pick([0,.5]));
 const span=l===2?rand(13-Math.floor(start),12):rand(1,Math.min(12,l?9:6));
 const mode=l===2?pick([1,2]):l?1:2;
 const v=mode===1?span:hourH(start+span);
 const options=shuffled([v,hourH(v+1),hourH(v-1)]);
 return {start,span,mode,options}
}
function setH(start,span,hidden=hiddenH){
 stopAnimation();
 startH=start;spanH=span;trainH=span;playingH=false;hiddenH=hidden
}
function sceneryH(){
 const tree=(x,y,s)=>group(x,y,s,`<path d="M0 0V-33" stroke="#935847" stroke-width="10"/><path d="M-25-18Q-31-18-29-25L-6-72Q0-81 6-72L29-25Q31-18 25-18" fill="#239578"/><path d="M0-68V-24h23" fill="#63c77a"/>`);
 return `<path d="M0 84Q87-17 208 48T442 51Q571-54 761 55Q1006-43 1178 61V163H0Z" fill="#99e1af"/>
 <path d="M0 72Q150 16 316 75Q541-19 706 74Q850 7 989 60T1178 60V164H0Z" fill="#65c896"/>
 ${[56,288,331,780,1010,1067,1145].map((x,i)=>tree(x,93,i%2?.69:.96)).join('')}
 <path d="M0 106H1178" stroke="#794550" stroke-width="23"/>
 <path d="M0 106H1178" stroke="#eca363" stroke-width="13" stroke-dasharray="23 8"/>
 <path d="M0 94H1178" stroke="#37485c" stroke-width="5"/>`
}
function routeH(){
 const markers=repeat(12,i=>`<g class="intervalH" data-index="${i+1}" transform="translate(${positionH(i)+43} 137)">
 <rect x="-40" y="-17" width="80" height="34" rx="11" fill="#d7e8eb"/>
 <text text-anchor="middle" font-size="27" y="10" style="fill:#6b381b">${hiddenH===1?'':i+1}</text>
 </g>`);
 const time=repeat(13,i=>`<g class="timeH" transform="translate(${positionH(i)} 162)">
 <path d="M0-45v37" stroke="#355067" stroke-width="5" stroke-linecap="round"/>
 ${i&&hiddenH===2?'':`<text text-anchor="middle" y="23" font-size="29" style="fill:${!i?'#006c78':'#253953'}">${hourH(startH+i)}<tspan font-size="19">時${startH%1?'半':''}</tspan></text>`}</g>`);
 return svg('0 0 1178 199',`<rect width="1178" height="199" fill="none" pointer-events="all"/>${sceneryH()}${markers}${time}
 ${lastH?`<g id="savedH"><path d="M73 78H${positionH(lastH)}" stroke="#7f49ab" stroke-width="12" stroke-linecap="round"/><path d="M${positionH(lastH)} 78V28" stroke="#673887" stroke-width="7"/><path d="M${positionH(lastH)} 28h44l-9 15 9 15h-44Z" fill="#9c56c7" stroke="#673887" stroke-width="3"/></g>`:''}
 <g id="carH">${engineH(0,0,1)}<rect x="-65" y="-90" width="132" height="96" fill="transparent"/></g>`,'journeyH'+(state.challenge?'':' drag'),'火車每走一格經過一小時')
}
function boardH(side){
 const end=side===1,conceal=end&&hiddenH===2;
 const text=conceal?'? 時':labelH(startH+(end?spanH:0));
 const value=`<span id="${end?'end':'start'}TextH">${text}</span>`;
 return `<section class="stationH ${end?'finishH':'departH'}">
 <div class="dialH">${svg('-146 -146 292 292',stationH(startH+(end?trainH:0),end,!conceal),'clockH',(end?'到達':'出發')+'鐘面')}</div>
 <div class="row captionH"><span>${end?'到達':'出發'}</span>${state.challenge||conceal?value:btn('setTimeH',value+icon('pencil',20),'timeBtnH',side,end?'更改到達時間':'更改出發時間')}${end&&!state.challenge?maskH(2):''}</div></section>`
}
function maskH(i){
 return btn('hideH',icon(hiddenH===i?'eye':'eyeoff'),'round shadeH',i,(hiddenH===i?'揭開':'遮起')+(i===2?'到達時間':'相隔小時數'))
}
function ticketH(){
 const given=state.challenge||hiddenH===1;
 const gap=hiddenH===1?'?':spanH;
 const value=`<b id="gapH">${gap}</b> 小時`;
 const step=d=>btn('spanH',icon(d<0?'minus':'plus'),'round changeH',d,(d<0?'減少':'增加')+'一小時',spanH+d<1||spanH+d>12?'disabled':'');
 const target=questionH.mode===1;
 return `<section class="stubH">
 ${state.challenge?'':segment('halfH',['整時','半時'],+(startH%1!==0),'鐘面時間')}
 <div class="cardH"><div class="row overH">經過${state.challenge?'':maskH(1)}</div>
 <div class="row durationH">${given?'':step(-1)}<span>${value}</span>${given?'':step(1)}</div></div>
 ${state.challenge?`<div class="row choicesH">${questionH.options.map(n=>btn('guessH',n+(target?'':startH%1?'時半':'時'),'btn yellow',n)).join('')}</div>`:''}
 <div class="row motorH">${btn('rideH',imageLabel('play','開車'),'btn primary driveH')}${state.challenge?'':btn('saveH',lastH?lastH+' 小時 '+icon('close',19):imageLabel('flag','記下'),'btn pinH',0,lastH?'移除上一程':'記下這程用了多少小時')}</div>
 </section>`
}
function renderH(){
 stage.innerHTML=`<div class="valleyH">
 <div class="skyH">${svg('0 0 1178 350',cloud(82,81,1.6)+cloud(1052,76,2.2)+cloud(437,74,.98)+cloud(751,116,1.3))}</div>
 <div class="clocksH">${boardH(0)}${ticketH()}${boardH(1)}</div>
 <div class="railH">${routeH()}</div>
 </div>`;
 updateH(trainH)
}
function updateH(t){
 trainH=t;
 const dial=$('.finishH'),hand=(sel,angle)=>$(sel,dial).setAttribute('transform',`rotate(${angle})`);
 hand('.hoursH',(startH+t)*30);hand('.minutesH',(startH+t)*360);
 $('#carH').setAttribute('transform',`translate(${positionH(t)} 92)`);
 const at=Math.floor(t+1e-7);
 if(+$('#carH').dataset.at===at)return;
 $('#carH').dataset.at=at;
 $$('.intervalH').forEach((el,i)=>{
  $('rect',el).setAttribute('fill',i<at?'#ffc44c':i<spanH?'#ffebaa':'#d1e1ea');
  $('text',el).setAttribute('opacity',i<at?1:0)
 });
 $$('.timeH').forEach((el,i)=>{
  el.setAttribute('opacity',i<=spanH?1:0.34);
  const text=$('text',el);
  if(text)text.style.fill=!i?'#08636d':i===at?'#b22f37':'#203652'
 });
 const read=$('#endTextH');
 read.textContent=hiddenH===2?'? 時':at===spanH?labelH(startH+spanH):'⋯';
}
function driveH(){
 if(playingH){
  stopAnimation();playingH=false;updateH(Math.min(spanH,Math.ceil(trainH)));buttonH();return
 }
 if(trainH>=spanH)trainH=0;
 const from=trainH;
 playingH=true;buttonH();
 tween((spanH-from)*1130,t=>{
  const pos=(spanH-from)*t;
  const part=Math.min(1,(pos%1)/.78);
  updateH(from+Math.floor(pos)+part*part*(3-2*part))
 },()=>{playingH=false;updateH(spanH);buttonH()},x=>x)
}
function buttonH(){
 $('.driveH').innerHTML=playingH?imageLabel('pause','停一站'):imageLabel('play',trainH<spanH?'繼續':'開車')
}
function chooseTimeH(side){
 const half=startH%1,now=hourH(startH+(side?spanH:0));
 modal(`<h2>${side?'到達':'出發'}時間</h2><div class="setH">${repeat(12,i=>btn(side?'arriveH':'departH',(i+1)+(half?' 時半':' 時'),i+1===now?'btn primary':'btn',i+1))}</div>`)
}
run({
 init(){
  drag('.journeyH.drag',(_,e)=>{
   if(state.challenge)return;
   const old=spanH;
   function move(p){
    const next=closestH(pointAt($('.journeyH'),p).x);
    if(next===spanH&&trainH===spanH&&!playingH)return;
    setH(startH,next);renderH()
   }
   return {move,end:move,cancel(){setH(startH,old);renderH()}}
  })
 },
 newRound(l,c){questionH=c?fresh(()=>problemH(l),questionH):{start:10,span:4,mode:0}},
 reset(){lastH=0;setH(questionH.start,questionH.span,questionH.mode)},
 draw:renderH,
 prompt:()=>questionH.mode===1?'到下一次這個時刻，火車走了多少小時？':'火車幾時到達？',
 action(k,n){
  if(k==='rideH'){driveH();return}
  if(k==='guessH'){
   if(state.solved)return;
   const duration=questionH.mode===1,correct=duration?spanH:hourH(startH+spanH);
   const ok=correct===n;
   feedback(ok,ok?`經過 ${spanH} 小時，${labelH(startH+spanH)} 到達。`:duration?'每兩站相隔一小時。數空隙，不要數起點。':'時針走一格過一小時。12 之後是 1。');
   if(ok){setH(startH,spanH,0);renderH()}
   return
  }
  if(state.challenge)return;
  if(k==='saveH'){lastH=lastH?0:spanH;setH(startH,spanH,0)}
  if(k==='setTimeH'){chooseTimeH(n);return}
  if(k==='departH'){closeModal();setH(n+startH%1,spanH)}
  if(k==='arriveH'){closeModal();setH(startH,gapH(startH,n+startH%1))}
  if(k==='halfH')setH(Math.floor(startH)+n/2,spanH);
  if(k==='spanH')setH(startH,clamp(spanH+n,1,12));
  if(k==='hideH')setH(startH,spanH,hiddenH===n?0:n);
  drawAgain()
 },
 solution(){
  return `<div>${labelH(startH)} → ${labelH(startH+spanH)}</div>
  <p>${Array.from({length:spanH+1},(_,i)=>labelH(startH+i)).join(' → ')}</p>
  <p>每支箭嘴代表一小時。${spanH===12?'時針剛好走一整圈。':''}</p>
  <strong>共 ${spanH} 小時。</strong>`
 }
})
