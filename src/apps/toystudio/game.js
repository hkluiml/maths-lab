const toysQ=['紅球','禮盒'],directionsQ=['左邊','前面','右邊','後面'];
const wrapQ=n=>((n%4)+4)%4,oppositeQ=n=>wrapQ(n+2);
const tiltQ=.60,heightQ=.80;
let taskQ,atQ,whoQ,hiddenQ,phaseQ,movingQ;
function basisQ(q){
 const a=q*Math.PI/2;
 return [Math.cos(a),Math.sin(a)]
}
// Camera orbits the stationary toys. Positive depth points towards the observer.
function projectQ(q,x,y,z=0){
 const [c,s]=basisQ(q),depth=-s*x+c*y;
 return {x:c*x+s*y,y:tiltQ*depth-heightQ*z,depth}
}
function sideQ(spot,who){return wrapQ(spot+who*2)}
function questionQ(level){
 const spot=level<2?level+rand(0,1)*2:rand(0,3);
 return {spot,who:rand(0,1),level}
}
function targetQ(){
 return sideQ(taskQ.level===2?oppositeQ(taskQ.spot):taskQ.spot,taskQ.who)
}
function giftQ(q){
 const [c,s]=basisQ(q);
 const wall=(r,low,high,ink,highlight)=>{
  let art='';
  for(const [axis,sense,dx,dy] of [[0,1,0,1],[0,-1,0,-1],[1,1,1,0],[1,-1,-1,0]]){
   if(-s*dx+c*dy<.00001)continue;
   const point=(t,z)=>{
    const v=projectQ(q,axis?sense*r:t,axis?t:sense*r,z);
    return `${v.x.toFixed(2)},${v.y.toFixed(2)}`
   };
   const strip=width=>[point(-width,low),point(width,low),point(width,high),point(-width,high)].join(' ');
   art+=`<polygon points="${strip(r)}" stroke="#23547d" stroke-width="4.2" stroke-linejoin="round" fill="${axis?ink:highlight}"/>
   <polygon points="${strip(11)}" fill="${axis?'#ffbc38':'#ffd944'}"/>`
  }
  return art
 };
 return wall(61,0,85,'#1280c0','#2599db')+wall(65,85,110,'#218fc9','#4ab8eb')+
  `<g transform="matrix(${c} ${-tiltQ*s} ${s} ${tiltQ*c} 0 ${-heightQ*110})">
  ${presentTopQ(0,0,1.2)}</g>`
}
function photoQ(q){
 const ball=projectQ(q,-153,0),gift=projectQ(q,153,0);
 const wrap=(k,p,art)=>`<g data-object="${k}" transform="translate(${p.x} ${p.y})">${art}</g>`;
 const red=wrap(0,ball,ballQ(0,-heightQ*69)),blue=wrap(1,gift,giftQ(q));
 const [c,s]=basisQ(q);
 return `<g transform="translate(350 304)">
 <g transform="matrix(${c} ${-tiltQ*s} ${s} ${tiltQ*c} 0 0)">
 <path d="M-233-163H233 M-306-42H306 M-303 80H303 M-217 201H217" stroke="#de904e" stroke-width="3" opacity=".28"/>
 <circle cx="-153" r="65" fill="#993a32" opacity=".17"/><rect x="81" y="-72" width="144" height="144" rx="17" fill="#943d26" opacity=".16"/>
 <circle cx="-153" r="43" fill="#982632" opacity=".18"/></g>
 ${ball.depth>gift.depth?blue+red:red+blue}
 </g>`
}
function sceneQ(){
 return svg('0 0 700 540',`<defs>
 <linearGradient id="skyQ" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#6acff1"/><stop offset="1" stop-color="#fffdce"/></linearGradient>
 <linearGradient id="woodQ" x1="0%" y1="0%" x2="5%" y2="100%"><stop stop-color="#ffdfa1"/><stop offset="1" stop-color="#fff3c8"/></linearGradient>
 </defs>
 <rect width="700" height="540" fill="url(#skyQ)"/>
 ${group(92,81,1,`<g stroke="#ffdd72" stroke-width="7" stroke-linecap="round">${repeat(12,i=>`<path transform="rotate(${30*i})" d="M0 -48V-57"/>`)}</g><circle r="40" fill="#ffdf68"/>${face(0,-2,1.26)}`)}
 ${cloud(193,66,.9)}${cloud(562,64,1.3)}${cloud(408,29,.48,'#ffffffac')}
 <path d="M0 145Q68 88 182 140T402 137Q554 84 700 135V540H0Z" fill="#7fce99"/>
 <path d="M0 183Q96 125 224 180T446 182Q646 103 700 181V540H0Z" fill="#3ba184"/>
 <path d="M0 228H700V540H0Z" fill="#72c799"/>
 <path d="M0 391Q103 336 254 385T547 380Q626 355 700 378V540H0Z" fill="#94d399"/>
 ${repeat(8,i=>group(i%2?660-(i%3)*32:24+(i%3)*34,i<4?173+i*7:446+(i-4)*19,.7,`<g fill="#fffce2">${repeat(5,j=>`<ellipse transform="rotate(${72*j})" cy="-8" rx="5" ry="7"/>`)}</g><circle r="5" fill="#ffb341"/>`))}
 <path d="M191 373L177 538H224L242 373M508 373L520 538H473L458 373" fill="#965340" stroke="#733b30" stroke-width="6" stroke-linejoin="round"/>
 <path d="M32 304V332A318 190.8 0 0 0 668 332V304" fill="#e28b42" stroke="#a05634" stroke-width="6"/>
 <ellipse cx="350" cy="304" rx="318" ry="190.8" fill="url(#woodQ)" stroke="#9c542f" stroke-width="6"/>
 <ellipse cx="350" cy="304" rx="306" ry="183.6" stroke="#fff6dc" stroke-width="6" fill="none"/>
 <g id="objectsQ">${photoQ(phaseQ)}</g>
 <path d="M23 65V37Q23 23 37 23H66M634 23H663Q677 23 677 37V65M23 475V503Q23 517 37 517H66M634 517H663Q677 517 677 503V475" fill="none" stroke="white" stroke-width="8" stroke-linecap="round"/>
 `,'lensViewQ','我看到的紅球和禮盒')
}
function markerQ(q){
 const [c,s]=basisQ(q);
 return `<g transform="rotate(${q*90})">
  <path d="M-32 198H32L0 118Z" fill="#894384" stroke="white" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-8 155L0 142L8 155" stroke="#ffe062" stroke-width="5" stroke-linecap="round" fill="none"/>
 </g>${lensQ(-s*200,c*200,1.17,true)}`
}
function mapQ(){
 const free=!state.challenge;
 const stops=free?repeat(4,j=>{
  const [c,s]=basisQ(j);
  return `<g transform="translate(${-s*200} ${c*200})" data-stop="${j}" role="button" aria-label="從圖中${['下方','左方','上方','右方'][j]}看" aria-pressed="${j===atQ}" tabindex="0"><circle r="46" fill="transparent"/>${lensQ(0,0,1.05)}</g>`
 }):'';
 return `<svg class="mapQ" role="group" aria-label="從上面看圓桌" viewBox="-250 -250 500 500">
 <circle r="199" fill="#fffbefad" stroke="#9b6896" stroke-dasharray="5 17" stroke-linecap="round" stroke-width="6"/>
 <circle cy="6" r="138" fill="#cc8458"/><circle r="138" fill="#ffe8ae" stroke="#a35a33" stroke-width="5"/>
 <circle r="130" stroke="#fff8e1" fill="none" stroke-width="4"/>
 <path d="M-91-78H91M-91 78H91" stroke="#f4cc85" stroke-width="3"/>
 ${ballQ(-66,0,.53)}${presentTopQ(66,0,.61)}
 ${stops}<g id="markerQ" pointer-events="none">${markerQ(phaseQ)}</g></svg>`
}
function subjectQ(who){
 return `<b class="toyQ${who}">${toysQ[who]}</b>`
}
function stemQ(i){return subjectQ(i)+' 在 '+subjectQ(1-i)+' 的'}
function captionQ(){
 const side=sideQ(atQ,whoQ);
 const text=stemQ(whoQ);
 if(!state.challenge)return `${btn('swapQ',icon('swap',30),'btn swapQ','','調換句中的紅球和禮盒')}
  <div class="relationQ">${text}</div>
  ${btn('revealQ',`<span>${hiddenQ?'？':directionsQ[side]}</span>${icon(hiddenQ?'eye':'eyeoff',25)}`,'btn answerQ','',hiddenQ?'顯示位置':'遮起位置')}`;
 if(state.level===2&&atQ===taskQ.spot)return `<div class="relationQ">${text} <b>${directionsQ[side]}</b></div>${btn('acrossQ',imageLabel('rotate','換到對面'),'btn primary')}`;
 if(state.solved)return `<div class="relationQ">${text} <b class="fixedQ">${directionsQ[side]}</b></div>`;
 return `<div class="relationQ">${text}</div>${[side%2,side%2+2].map(v=>btn('chooseQ',directionsQ[v],'btn optionQ',v)).join('')}`
}
function paintQ(q){
 phaseQ=q;
 $('#objectsQ').innerHTML=photoQ(q);
 $('#markerQ').innerHTML=markerQ(q);
}
function settleQ(j){
 atQ=wrapQ(j);movingQ=false;paintQ(atQ);
 $$('.mapQ [data-stop]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.stop===atQ));
 $('.lineQ').innerHTML=captionQ();
 $('.studioQ').classList.remove('walkingQ');
 $('.studioQ').dataset.spot=atQ;
 if(state.challenge&&state.level===2)setMsg('再看一次，哪個位置詞合適？')
}
function startQ(){
 stopAnimation();movingQ=true;
 $('.studioQ').classList.add('walkingQ')
}
function travelQ(goal){
 const begin=phaseQ;
 let delta=wrapQ(goal-begin);if(delta>2)delta-=4;
 startQ();
 if(Math.abs(delta)<.01||reduce()){settleQ(goal);return}
 tween(240+Math.abs(delta)*390,v=>paintQ(begin+delta*v),()=>settleQ(goal))
}
function initQ(){
 drag('.mapQ',(el,e)=>{
  if(state.challenge)return;
  const pt=pointAt(el,e);
  if(Math.hypot(pt.x,pt.y)<135)return;
  const heading=({x,y})=>Math.atan2(-x,y)*2/Math.PI;
  const move=ev=>{
   const p=pointAt(el,ev);
   if(Math.hypot(p.x,p.y)<60)return;
   if(!pulled&&Math.hypot(p.x-pt.x,p.y-pt.y)<7)return;
   if(!pulled)startQ();
   pulled=true;
   paintQ(heading(p))
  };
  let pulled=false;
  return {move,end(ev){
   move(ev);
   travelQ(Math.round(pulled?phaseQ:heading(pt)))
  },cancel(){if(pulled)settleQ(atQ)}}
 });
 stage.addEventListener('keydown',ev=>{
  if(!ev.target.hasAttribute('data-stop')||state.challenge)return;
  if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();travelQ(+ev.target.dataset.stop)}
 });
 stage.addEventListener('click',ev=>{
  const station=ev.target.closest('[data-stop]');
  if(station&&ev.detail===0&&!state.challenge)travelQ(+station.dataset.stop)
 })
}
run({
 init:initQ,
 newRound(l,c){taskQ=c?fresh(()=>questionQ(l),taskQ):{spot:0,who:0,level:0}},
 reset(){
  atQ=phaseQ=taskQ.spot;whoQ=taskQ.who;hiddenQ=movingQ=false
 },
 draw(){
  stage.innerHTML=`<div class="studioQ" data-spot="${atQ}">
   <div class="pairQ">
    <div class="overQ">${mapQ()}${state.challenge?'':btn('acrossQ',imageLabel('rotate','換到對面'),'btn acrossQ')}</div>
    <div class="photoQ">${sceneQ()}</div>
   </div>
   <div class="lineQ">${captionQ()}</div>
  </div>`
 },
 action(k,n){
  if(movingQ||state.solved)return;
  if(k==='acrossQ')travelQ(oppositeQ(atQ));
  if(k==='swapQ'||k==='revealQ'){
   if(k==='swapQ')whoQ=1-whoQ;else hiddenQ=!hiddenQ;
   $('.lineQ').innerHTML=captionQ();
  }
  if(k==='chooseQ'){
   const side=targetQ();
   const hint=side%2?'靠近自己的是前面。':'舉起自己的左手，看哪件玩具在這邊。';
   feedback(n===side,n===side?toysQ[whoQ]+'在'+toysQ[1-whoQ]+'的'+directionsQ[n]+'。':hint);
   if(state.solved)$('.lineQ').innerHTML=captionQ()
  }
 },
 prompt(){return state.level===2?'先看看，再換到對面。':'看右邊的照片，選一個位置詞。'},
 solution(){
  const n=targetQ();
  return (state.level===2?'換到對面後，':'')+toysQ[whoQ]+'在'+toysQ[1-whoQ]+'的'+directionsQ[n]+'。<br>'+
   (n%2?toysQ[n===1?whoQ:1-whoQ]+'較靠近我們。':'用自己左右手的方向來分辨。')
 }
})
