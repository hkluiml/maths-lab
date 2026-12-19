const lab=$('.lab'),stage=$('#stage'),guide=$('#teacher');
const fmt=(n,dp=3)=>String(+Number(n).toFixed(dp)).replace('-','−');
const frac=(n,d)=>`<span class="frac" aria-label="${d}分之${n}"><span>${n}</span><span>${d}</span></span>`;
function stepper(k,v,min,max,label,by=1){
 return `<div class="stepper" role="group" aria-label="${label}" data-step="${k}">${[-1,1].map(d=>`<button data-act="${k}" data-n="${d*by}" aria-label="${label}${d>0?'增加':'減少'}" ${(d>0?v>=max:v<=min)?'disabled':''}>${icon(d>0?'plus':'minus',20)}</button>`).join(`<output>${v}</output>`)}</div>`
}
function btn(act,text,cls='btn',n='',label='',extra=''){
 return `<button class="${cls}" data-act="${act}" data-n="${n}" ${label?`aria-label="${escapeHTML(label)}"`:''} ${extra}>${text}</button>`
}
function segment(act,labels,i,label){
 return `<div class="segment" role="group" aria-label="${label}">${labels.map((t,j)=>btn(act,t,'',j,'',`aria-pressed="${i===j}"`)).join('')}</div>`
}
function field(key,label,digits=3,decimal=false,v=''){
 return `<input type="text" id="${key}" class="numeric" autocomplete="off" inputmode="${decimal?'decimal':'numeric'}" aria-label="${label}" maxlength="${digits}" value="${escapeHTML(v)}" placeholder="?" data-number="${decimal?'decimal':'int'}">`
}
function numberOf(k){const el=$('#'+k),s=el?.value.normalize('NFKC').trim().replace(',','.');return (el?.dataset.number==='int'?/^\d+$/:/^(?:\d+\.?\d*|\.\d+)$/).test(s)?Number(s):NaN}
function fresh(make,previous){
 let next;
 for(let i=0;i<20;i++){
  next=make();
  if(JSON.stringify(next)!==JSON.stringify(previous))break;
 }
 return next
}
function pointAt(el,e){
 const p=new DOMPoint(e.clientX,e.clientY);
 return p.matrixTransform(el.getScreenCTM().inverse())
}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const state={challenge:location.hash==='#challenge'||location.hash==='#play',level:0,solved:false,audio:false,round:0};
let game,sound,tipTimer,animation=0,gesture=null;
function beep(good){
 if(!state.audio)return;
 try{
  sound??=new(window.AudioContext||window.webkitAudioContext)();
  if(sound.state==='suspended')sound.resume();
  (good?[523,659,784]:[392]).forEach((h,i)=>{
   const osc=sound.createOscillator(),gain=sound.createGain(),t=sound.currentTime+i*.095;
   osc.frequency.value=h;
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.06,t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+.2);
   osc.connect(gain);gain.connect(sound.destination);osc.start(t);osc.stop(t+.21)
  });
 }catch{}
}
function toast(t){
 clearTimeout(tipTimer);const el=$('#tip');el.textContent=t;el.hidden=false;
 tipTimer=setTimeout(()=>el.hidden=true,2800);
}
function setMsg(text,tone=''){
 const msg=$('#msg');msg.dataset.tone=tone;
 msg.innerHTML=(tone?icon(tone==='ok'?'check':'bulb',24):'')+`<span>${text}</span>`;
}
function clearResult(msg){
 state.solved=false;lab.classList.remove('solved');updateNext();
 setMsg(msg??(game.prompt?.()||''));
}
function updateNext(){$('#next').innerHTML=state.solved?imageLabel('forward','下一題'):imageLabel('dice','換題')}
function feedback(good,text){
 if(!state.challenge){toast(text);return}
 if(state.solved)return;
 state.solved=!!good;
 if(good){
  lab.classList.add('solved');updateNext();
  if(state.audio&&!reduce()){
   const el=$('#celebrate');
   el.innerHTML=repeat(15,i=>`<span style="--dx:${(i-7)*5}vw;--dy:${-(14+Math.random()*32)}vh; color:${['#ff8f51','#ffca35','#57cda8','#ff779a','#6c8aff'][i%5]}">★</span>`);
   setTimeout(()=>el.replaceChildren(),1050);
  }
 }
 beep(good);setMsg(text,good?'ok':'try');
}
function tween(ms,frame,done,ease=t=>t*t*(3-2*t)){
 const start=performance.now(),rev=state.round;
 cancelAnimationFrame(animation);
 function tick(t){
  if(rev!==state.round)return;
  const p=reduce()?1:clamp((t-start)/ms,0,1);
  frame(ease(p),p);
  if(p<1)animation=requestAnimationFrame(tick);else{animation=0;done?.()}
 }
 animation=requestAnimationFrame(tick);
}
function stopAnimation(){cancelAnimationFrame(animation);animation=0}
function updateLevel(){
 $('#level').innerHTML=icon('filter',20)+' '+(info.levels?.[state.level]??'難度');
 $('#level').hidden=!info.levels?.length;
}
function startRound(next=true){
 endInk(true);
 cancelDrag();stopAnimation();state.round++;state.solved=false;
 $('#tip').hidden=true;
 lab.classList.toggle('challenge',state.challenge);lab.classList.remove('solved');
 for(const k of ['challenge','explore'])$('#'+k).setAttribute('aria-pressed',String(state.challenge===(k==='challenge')));
 $('#rail').hidden=!state.challenge;
 if(next)game.newRound(state.level,state.challenge);
 game.reset();
 updateLevel();
 stage.replaceChildren();
 game.draw();
 clearResult();
}
function drawAgain(){
 const old=document.activeElement;
 const key=stage.contains(old)&&old.dataset.act?[old.dataset.act,old.dataset.n]:null;
 game.draw();
 if(key)$$('[data-act]',stage).find(b=>b.dataset.act===key[0]&&b.dataset.n===key[1])?.focus({preventScroll:true});
}
function setMode(on){if(state.challenge===on&&sceneNumber<0)return;sceneNumber=-1;state.challenge=on;startRound()}
function chooseLevel(i){
 sceneNumber=-1;state.level=i;state.challenge=true;closeModal();startRound()
}
function levels(){
 return info.levels?.length?`<h3>挑戰難度</h3><div class="choices">${info.levels.map((l,i)=>btn('chooseLevel',l,'chip',i,'',`aria-pressed="${state.challenge&&state.level===i}"`)).join('')}</div>`:''
}
function teacher(){
 modal(`<h2>${info.title}</h2>
 <div class="muted">${info.units.join(' · ')}　${info.status}</div>
 <div class="box">${hintText(info.objective)}</div>
 <div class="choices">${btn('openScenes',imageLabel('play','逐步示範'),'btn primary')}</div>
 <h3>課堂示範</h3><ol>${info.steps.map(t=>`<li>${hintText(t)}</li>`).join('')}</ol>
 <h3>留意</h3><p>${hintText(info.trap)}</p>
 ${game.controls?.()||''}${levels()}
 <h3>投影操作</h3><p>按「示範」選擇例子，用左右箭嘴或簡報遙控器換步驟。按畫筆圈出重點，或選眼睛圖示拖出遮蓋範圍。完成標記後，點一下遮蓋就能揭開。重設或換步驟會清除標記。</p>
 <h3>課堂設定</h3><div class="choices">
 ${btn('sound',imageLabel(state.audio?'audio':'mute',state.audio?'音效開':'音效關'),'chip','','',`aria-pressed="${state.audio}"`)}
 ${btn('switch',state.challenge?'回到探索':'進入挑戰','chip')}
 </div>
 <h3>分享教具</h3><div class="choices">
 ${btn('copy',imageLabel('link','複製連結'),'chip')}
 <a class="chip" href="${escapeHTML(location.href.split('#')[0])}" download="${info.title}.html">${imageLabel('download','下載單頁')}</a></div>`)
}
function solution(){
 modal(`<h2>看看解法</h2><div id="solution" class="box">${game.solution()}</div><div class="center">${btn('hideAnswer','收起解法','btn primary')}</div>`)
}
function cancelDrag(){
 if(!gesture)return;
 let g=gesture;gesture=null;g.cancel?.();
}
// Suppress synthetic scroll/fling only while a captured manipulative is being moved.
for (const ev of ['touchstart','touchmove']) stage.addEventListener(ev,e=>{if(gesture&&e.touches.length===1&&e.cancelable)e.preventDefault()},{passive:false});
function drag(selector,factory){
 stage.addEventListener('pointerdown',e=>{
  const target=e.target.closest(selector);
  if(!target||gesture||e.button!==0||!e.isPrimary)return;
  const f=factory(target,e);
  if(!f)return;
  e.preventDefault();stage.setPointerCapture(e.pointerId);
  gesture={...f,id:e.pointerId};
 });
}
stage.addEventListener('pointermove',e=>{if(gesture?.id===e.pointerId){e.preventDefault();gesture.move?.(e)}});
stage.addEventListener('pointerup',e=>{if(gesture?.id===e.pointerId){const g=gesture;gesture=null;g.end?.(e)}});
for(const k of ['pointercancel','lostpointercapture'])stage.addEventListener(k,e=>{if(gesture?.id===e.pointerId)cancelDrag()});
addEventListener('blur',cancelDrag);
const setFullIcon=()=>{
 const on=!!(document.fullscreenElement||document.webkitFullscreenElement||document.body.classList.contains('inset'));
 $('#full').innerHTML=icon(on?'exit':'full');$('#full').title=on?'離開全螢幕':'全螢幕';$('#full').setAttribute('aria-label',$('#full').title);
};
async function full(){
 const root=document.documentElement;
 function fallback(){
  const on=document.body.classList.toggle('inset');
  if(!$('#exitInset')){
   const b=document.createElement('button');b.className='round';b.id='exitInset';b.title='離開展示';b.setAttribute('aria-label','離開展示');b.innerHTML=icon('exit');b.onclick=full;
   b.style.cssText='position:fixed;top:6px;right:8px;z-index:10;opacity:.84';document.body.append(b)
  }
  $('#exitInset').hidden=!on;
  if(on)toast('已隱藏工具列，按右上角返回');
  setFullIcon()
 }
 try{
  if(document.body.classList.contains('inset'))fallback();
  else if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else if(root.requestFullscreen||root.webkitRequestFullscreen)await(root.requestFullscreen||root.webkitRequestFullscreen).call(root);
  else fallback()
 }catch{fallback()}
}
function run(options){
 game=options;
 document.body.dataset.app=info.id;
 Object.entries(info.theme).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v));
 $('h1').textContent=info.title;
 if(location.protocol==='file:'&&!location.pathname.includes('/apps/'+info.id+'/'))$('#home').href='https://hkluiml.github.io/maths-lab/';
 $('#home').innerHTML=icon('home');guide.innerHTML=icon('help');
 $('#reset').innerHTML=icon('reset');$('#answer').innerHTML=icon('eye');
 $('#explore').innerHTML=imageLabel('compass',info.exploreLabel||'探索');
 $('#challenge').innerHTML=imageLabel('flag',info.challengeLabel||'挑戰');
 $('#explore').onclick=()=>setMode(false);$('#challenge').onclick=()=>setMode(true);
 $('#full').onclick=full;setFullIcon();
 document.addEventListener('fullscreenchange',setFullIcon);document.addEventListener('webkitfullscreenchange',setFullIcon);
 guide.onclick=teacher;$('#reset').onclick=()=>{sceneNumber=-1;startRound(false)};
 $('#answer').onclick=solution;$('#next').onclick=()=>startRound();
 $('#level').onclick=()=>modal(`<h2>選擇難度</h2>${levels()}`);
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  const k=b.dataset.act,n=Number(b.dataset.n);
  switch(k){
   case 'openScenes':sceneMenu();break;
   case 'toScene':goScene(n);break;
   case 'replay':goScene(sceneNumber);break;
   case 'chooseLevel':chooseLevel(n);break;
   case 'switch':closeModal();setMode(!state.challenge);break;
   case 'sound':state.audio=!state.audio;b.innerHTML=imageLabel(state.audio?'audio':'mute',state.audio?'音效開':'音效關');b.setAttribute('aria-pressed',String(state.audio));beep(true);break;
   case 'hideAnswer':closeModal();break;
   case 'copy':{
    const a=location.protocol==='file:'?`https://hkluiml.github.io/maths-lab/apps/${info.id}/`:location.href.split('#')[0];
    const url=a+(state.challenge?'#play':lessonKey(sceneNumber));
    const fail=()=>{b.parentElement.innerHTML=`<input type="text" readonly aria-label="教具連結" style="width:100%" value="${escapeHTML(url)}">`;$('#modalContent input[readonly]').select()};
    if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url).then(()=>b.textContent='已複製',fail);else fail();
    break;
   }
   default:game.action?.(k,n,b,e)
  }
 });
 stage.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.matches('input[data-number]')){e.preventDefault();e.target.blur();game.action('check',0,e.target,e)}
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('inset')&&!$('#dialog').open)full();
 });
 if(!window.frameElement)cache.use(info.id);
 if(location.hash==='#challenge')history.replaceState(null,'','#play');
 initClassroom();game.init?.();
 const requested=/^#demo-(\d+)$/.exec(location.hash);
 if(requested&&Number(requested[1])>=1&&Number(requested[1])<=info.scenes.length)goScene(Number(requested[1])-1);
 else startRound()
}
