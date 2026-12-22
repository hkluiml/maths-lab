const boatNameV=['紅船','藍船','一樣快'],waterV=['#ba3041','#1455a8'];
const hourV=(t,base=8)=>(t+base-1)%12+1;
const spanV=([a,b])=>b-a;
const betterV=(a,b)=>a===b?2:a<b?0:1;
const winnerV=r=>betterV(spanV(r[0]),spanV(r[1]));
const travelV=([a,b],time,aligned)=>clamp((time-(aligned?0:a))/(b-a),0,1);
const boundV=(r,k,x)=>k?clamp(Math.round(x),r[0]+1,12):clamp(Math.round(x),0,r[1]-1);
const tickV=h=>151+h*73;
const clockAtV=x=>clamp(Math.round((x-151)/73),0,12);
function arrangeV(row,mode){return mode?[0,spanV(row)]:row}
function raceV(l){
 const base=rand(6,11);let r;
 if(l===0){
  const s=rand(0,3);r=[[s,s+rand(1,6)],[s,s+rand(1,6)]]
 }else if(l===1){
  const diff=rand(1,4),a=rand(0,2);
  r=[[a,rand(a+1,12)],[a+diff,rand(a+diff+1,12)]]
 }else{
  const s=rand(0,2),wait=rand(2,5),d=rand(2,12-wait-s),second=pick([d-1,d,Math.min(12-wait-s,d+1)]);
  r=[[s,s+d],[s+wait,s+wait+second]]
 }
 if(rand(0,1))r.reverse();
 return {r,base,l,x:winnerV(r)}
}
let taskV,legsV,baseV,alignV,timeV,knownV,sailingV;
function startV(){
 legsV=taskV.r.map(a=>a.slice());baseV=taskV.base;
 alignV=false;timeV=0;knownV=false;sailingV=false
}
const lastV=()=>Math.max(...legsV.map(r=>arrangeV(r,alignV)[1]));
const summaryV=legs=>winnerV(legs)===2?'一樣快':boatNameV[winnerV(legs)]+'較快';
function seaV(){
 const coast=`<rect x="0" width="1200" height="85" fill="#b0edff"/>
 <circle cx="827" cy="40" r="29" fill="#ffe491"/>
 ${cloud(194,31,.71)}${cloud(554,28,.9)}${cloud(965,16,.82)}
 <path d="M0 60Q74-18 145 53T288 65Q352 29 386 66L587 78Q752 44 812 66L1200 51V112H0Z" fill="#5bb58a"/>
 ${towerV(1128,71,.55)}
 <rect y="70" width="1200" height="237" fill="#40b6d2"/>
 <rect y="182" width="1200" height="125" fill="#2c9dbf"/>
 ${repeat(21,j=>`<path d="M${43+j*56} ${90+j*27%198}q13 6 26 0" stroke="#83dded" stroke-width="4" fill="none" opacity=".7"/>`)}
 <path d="M0 182H1200" stroke="#ffe799" stroke-width="5" stroke-dasharray="16 13"/>
 ${[142,1058].map((x,i)=>`<path d="M${x} 69V307" stroke="#faffff" stroke-width="5" stroke-dasharray="11 8"/>
 <rect x="${x-48}" y="20" rx="14" width="96" height="42" fill="#195271"/>
 <text x="${x}" y="51" text-anchor="middle" font-size="27" style="fill:white">${i?'到達':'出發'}</text>`).join('')}`;
 const boats=legsV.map((row,i)=>`<g>
   <path class="wakeV" stroke="#e8ffff" stroke-linecap="round" opacity=".7" stroke-width="6"/>
   <g class="boatV">${raceBoatV(0,0,.84,i)}</g></g>`).join('');
 return svg('0 0 1200 307',coast+boats,'seaV','兩艘船走相同的航程')
}
function amountV(r,i){
 const n=spanV(r);
 return `<text class="totalV" x="1118" y="${i*83+109}" text-anchor="middle" font-size="34" style="fill:${waterV[i]}">${knownV?n:'?'} 小時</text>`
}
function railV(r,i){
 const [a,b]=arrangeV(r,alignV),col=waterV[i],light=i?'#7dc6ff':'#ff9d8d';
 const movable=!state.challenge&&!alignV;
 const ends=[a,b].map((n,j)=>{
  const attrs=movable?`class="handleV drag" data-pin="${2*i+j}" role="slider" tabindex="0" aria-label="${boatNameV[i]}${j?'到達':'出發'}" aria-valuemin="${j?a+1:0}" aria-valuemax="${j?12:b-1}" aria-valuenow="${n}" aria-valuetext="${hourV(n,baseV)} 時"`:'';
  return `<g ${attrs} transform="translate(${tickV(n)} 0)">
   <circle r="${movable?25:12}" fill="white" stroke="${col}" stroke-width="6"/>
   ${movable?`<path d="M-5-9v18M5-9v18" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/><circle r="33" fill="transparent"/>`:''}</g>`
 }).join('');
 return `<g class="trackV" transform="translate(0 ${98+i*83})">
  <text x="57" y="11" text-anchor="middle" font-size="34" style="fill:${col}">${boatNameV[i]}</text>
  <rect x="151" y="-21" width="876" height="42" rx="13" fill="#e1edf2"/>
  ${repeat(11,j=>`<path d="M${tickV(j+1)}-21v42" stroke="#fff" stroke-width="3"/>`)}
  <g class="barV" data-first="${a}" data-last="${b}">
    ${repeat(b-a,k=>`<rect class="hourV" x="${tickV(a+k)+2}" y="-22" width="69" height="44" rx="8" fill="${light}" stroke="${col}" stroke-width="3.5"/>`)}
    ${ends}
   </g>
 </g>${amountV(r,i)}`
}
function timeChartV(){
 return svg('0 0 1200 235',`<rect width="1200" height="235" rx="27" fill="#fffdf5"/>
 <text x="57" y="44" text-anchor="middle" font-size="27">${alignV?'小時':'時刻'}</text>
 ${repeat(13,i=>`<path d="M${tickV(i)} 55V207" stroke="#adc9d9" stroke-width="2.5" stroke-dasharray="4 5"/>
 <text x="${tickV(i)}" y="43" text-anchor="middle" font-size="30">${alignV?i:hourV(i,baseV)+'時'}</text>`)}
 <text x="1118" y="44" font-size="25" text-anchor="middle">用了多久</text>
 ${legsV.map(railV).join('')}
 <g id="needleV" pointer-events="none"><path d="M0 60V212" stroke="#6e3086" stroke-width="6" stroke-linecap="round"/><path d="M0 73L-13 55H13ZM0 198L-13 220H13Z" fill="#6e3086"/></g>`,
 'chartV drag','每格一小時，拖動時間指針')
}
function updateV(){
 const p=tickV(timeV);
 $('#needleV').setAttribute('transform',`translate(${p} 0)`);
 $$('.boatV').forEach((boat,i)=>{
  const t=travelV(legsV[i],timeV,alignV),x=142+916*t,y=166+112*i;
  boat.setAttribute('transform',`translate(${x} ${y})`);
  $$('.wakeV')[i].setAttribute('d',`M142 ${y}H${x}`)
 })
}
function captionV(){
 return sailingV?imageLabel('pause','暫停'):timeV>=lastV()?imageLabel('reset','再開'):imageLabel('play',timeV?'繼續':'開船')
}
function drawV(){
 const c=state.challenge;
 const modes=segment('alignV',['看時刻','對齊起點'],+alignV,'時間帶');
 const travel=btn('playV',captionV(),'btn yellow');
 const choices=boatNameV.map((k,i)=>btn('pickV',k+(i===2?'':'較快'),'btn '+(state.solved&&taskV.x===i?'primary':''),i)).join('');
 const custom=btn('knownV',knownV?summaryV(legsV)+' '+icon('eyeoff'):imageLabel('eye','揭曉'),'btn primary')+btn('randomV',icon('dice'),'round','','換一組');
 stage.innerHTML=`<div class="harbourV">
  <div class="sceneV">${seaV()}</div>${timeChartV()}
  <div class="row buttonsV">${modes}${travel}${c?choices:custom}</div>
 </div>`;updateV()
}
function stopV(){
 stopAnimation();sailingV=false;
 const b=$('[data-act=playV]');if(b)b.innerHTML=captionV();
 $$('.barV').forEach(x=>x.removeAttribute('transform'))
}
function playV(){
 if(sailingV){stopV();return}
 if(timeV>=lastV()-.001)timeV=0;
 stopV();sailingV=true;
 const start=timeV,end=lastV();
 $('[data-act=playV]').innerHTML=captionV();
 tween((end-start)*840,t=>{timeV=start+(end-start)*t;updateV()},stopV,t=>t)
}
function changeV(mode){
 if(mode===alignV)return;
 const prev=alignV;stopV();alignV=mode;timeV=0;drawV();
 const group=$$('.barV'),offset=legsV.map(r=>(arrangeV(r,prev)[0]-arrangeV(r,mode)[0])*73);
 const slide=t=>group.forEach((el,i)=>el.setAttribute('transform',`translate(${offset[i]*(1-t)} 0)`));
 if(reduce())return;
 slide(0);tween(550,slide)
}
function setV(id,h){
 const r=legsV[Math.floor(id/2)],k=id%2,newV=boundV(r,k,h);
 if(r[k]===newV)return;
 r[k]=newV;timeV=0;drawV()
}
function seekV(el,e){
 stopV();
 const pin=e.target.closest('[data-pin]');
 function move(ev,finish=false){
  const x=pointAt($('.chartV'),ev).x;
  if(pin)setV(+pin.dataset.pin,clockAtV(x));
  else{
   timeV=finish?clockAtV(x):clamp((x-151)/73,0,12);updateV();
   $('[data-act=playV]').innerHTML=captionV()
  }
 }
 move(e);return {move,end(ev){move(ev,true)}}
}
run({
 init(){
  drag('.chartV',seekV);
  stage.addEventListener('keydown',e=>{
   if(!e.target.hasAttribute('data-pin')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();stopV();
   const id=+e.target.dataset.pin;
   setV(id,+e.target.getAttribute('aria-valuenow')+(e.key==='ArrowLeft'?-1:1));
   $('[data-pin="'+id+'"]').focus({preventScroll:true})
  })
 },
 newRound(l,c){taskV=c?fresh(()=>raceV(l),taskV):{r:[[0,4],[2,5]],base:8,l:-1,x:1}},
 reset:startV,draw:drawV,
 prompt:()=>taskV.l===2?'先到的船，這次也較快嗎？':'航程一樣，哪艘船用的時間較短？',
 action(k,n){
  if(k==='playV')return playV();
  if(k==='alignV')return changeV(!!n);
  if(state.challenge){
   if(k!=='pickV'||state.solved)return;
   const ok=n===taskV.x;
   feedback(ok,ok?summaryV(legsV)+'。紅船用 '+spanV(legsV[0])+' 小時，藍船用 '+spanV(legsV[1])+' 小時。':
    alignV?'一格是一小時，比較兩條時間帶的長短。':'把兩條時間帶的起點對齊，再看長短。');
   if(ok){stopV();knownV=true;drawV()}
   return
  }
  stopV();
  if(k==='knownV')knownV=!knownV;
  else if(k==='randomV'){
   const q=fresh(()=>{const {r,base}=raceV(rand(0,2));return {r,base}},{r:legsV,base:baseV});
   legsV=q.r;baseV=q.base;alignV=false;timeV=0;knownV=false
  }
  drawV()
 },
 solution(){
  const r=taskV.r;
  return r.map(([a,b],i)=>`<p>${boatNameV[i]}　${hourV(a,baseV)} 時開，${hourV(b,baseV)} 時到，用 ${b-a} 小時。</p>`).join('')+
  `<div class="math">${summaryV(r)}</div><p>同一段航程，${winnerV(r)===2?'兩艘船用的時間相同。':'用的時間較短就較快。'}</p>`
 }
})
