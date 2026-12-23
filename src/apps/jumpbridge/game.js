let specK,startK,amountK,dirK,pK,shownK,homeK,runningK,completedK,draggingK;
const Xk=value=>80+60*value;
const hueK=d=>d>0?'#056f65':'#a33942';
const signK=d=>d>0?'＋':'−';
function tripleK(low,amount,d){
 return {start:d>0?low:low+amount,amount,d,end:d>0?low+amount:low}
}
function problemK(level){
 const d=level===2?pick([1,-1]):level===1?-1:1;
 const low=rand(0,9),span=level===2?rand(1,8):rand(1,9);
 return {...tripleK(low,span,d),level}
}
function rangeK(dir,start,amount,index){
 if(index===0)return dir===1?[0,9]:[amount,amount+9];
 return dir===1?[0,9]:[Math.max(0,start-9),Math.min(9,start)]
}
const jumpEndK=()=>startK+dirK*amountK;
function jumpPoseK(from,d,p){
 const f=p-Math.floor(p),hop=4*f*(1-f);
 return {x:Xk(from+d*p),y:122-29*hop,hop}
}
function modelK(){
 return svg('0 0 1240 390',`<defs>
 <linearGradient id="woodK" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#fffce7"/><stop offset="1" stop-color="#ffe7ad"/></linearGradient>
 </defs>
 ${cloud(302,50,.85,'#ffffffbf')}${cloud(895,34,1.1,'#ffffffce')}
 <path d="M-85 180Q70 70 264 139T534 159Q844 81 942 135Q1177 74 1360 165V390H-85Z" fill="#9cd477"/>
 ${gumK(48,204,.91)}${gumK(131,204,.54)}${gumK(1188,204,.96)}${gumK(1087,211,.46)}
 <path d="M-85 188Q20 147 140 164Q318 200 480 165T755 179Q1007 192 1045 174Q1179 138 1330 165V393H-85Z" fill="#5fb577"/>
 <path d="M-85 247Q212 183 487 243T895 239Q1100 205 1330 246V397H-85Z" fill="#70d4d0"/>
 <path d="M-85 392Q156 301 254 328Q430 365 589 381Q832 438 1010 345Q1170 291 1330 348V409H-85Z" fill="#93da8d"/>
 ${repeat(16,i=>`<path d="M${(i*293)%1220} ${i%2?305:338+i%3*10}q17-8 32 0t32 0" stroke="#b2f9e3" stroke-width="4" fill="none" stroke-linecap="round"/>`)}
 <path d="M49 126H1191" stroke="#824229" stroke-width="13" stroke-linecap="round"/>
 <path d="M49 123H1191" stroke="#ffca74" stroke-width="6" stroke-linecap="round"/>
 ${repeat(19,n=>`<path d="M${Xk(n)} 129V207" stroke="#905732" stroke-width="5" stroke-linecap="round"/>`)}
 <path d="M18 248H1222" stroke="#8e5731" stroke-width="59" stroke-linecap="round"/>
 <path d="M9 240H1231" stroke="#c48843" stroke-width="44" stroke-linecap="round"/>
 ${repeat(19,n=>`<g class="plankK" transform="translate(${Xk(n)} 204)" data-stone="${n}" tabindex="0" role="button" aria-label="${n}">
  <rect x="-29.25" y="6" width="58.5" height="69" rx="12" fill="#a85e30"/>
  <rect class="frontK" x="-29.25" y="0" width="58.5" height="69" rx="12" fill="url(#woodK)" stroke="#a06035" stroke-width="3.5"/>
  <text y="48" text-anchor="middle" font-size="40">${n}</text>
  </g>`)}
 <g id="routeK" pointer-events="none"></g><g id="moverK" class="drag" aria-label="袋鼠"></g>`,'brookK','從 0 到 18 的跳數橋').replace('role="img"','role="group"')
}
function arcsK(start,d,n){
 const color=hueK(d),y=d>0?194:289;
 return repeat(Math.ceil(n),i=>{
  const x=Xk(start+d*i),t=Math.min(1,n-i),dx=60*d*t,dy=-d*212*t*(1-t);
  const up=d>0,top=up?172:317;
  return `<g data-path="${d}">
  <path d="M${x} ${y} q${dx/2} ${-106*d*t} ${dx} ${dy}" fill="none" stroke="#fffef2" stroke-width="12" stroke-linecap="round"/>
  <path d="M${x} ${y} q${dx/2} ${-106*d*t} ${dx} ${dy}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
  ${t===1?`<path d="M${x+d*60} ${y+d*4}l${-d*16} ${-d*16}l${22*d} ${-5*d}Z" fill="${color}"/>
  <circle cx="${x+30*d}" cy="${top}" r="17" fill="${color}"/>
  <text x="${x+30*d}" y="${top+9}" text-anchor="middle" font-size="25" style="fill:#fff">${i+1}</text>`:''}</g>`
 })
}
function paintK(value=pK){
 pK=clamp(value,0,amountK);
 const pos=jumpPoseK(startK,dirK,pK);
 $('#moverK').innerHTML=rooK(pos.x,pos.y,.74,dirK,pos.hop);
 const traveled=Math.floor(pK+.0001);
 const old=homeK?arcsK(jumpEndK(),-dirK,amountK):'';
 $('#routeK').innerHTML=old+arcsK(startK,dirK,pK);
 for(const el of $$('.plankK')){
  const n=+el.dataset.stone;
  el.classList.toggle('startK',n===startK);
  el.classList.toggle('goalK',n===jumpEndK()&&(state.challenge&&state.level===2||homeK));
  el.classList.toggle('nowK',n===startK+dirK*traveled)
 }
 const steps=$('#stepsK');
 if(steps)steps.textContent=traveled+' 格';
 $('#moverK').dataset.number=startK+dirK*traveled;
}
function expressionK(){
 const quiz=state.challenge,missing=quiz&&state.level===2&&!state.solved;
 const term=(i,n)=>quiz?`<b>${n}</b>`:btn('numK',n+icon('pencil',19),'tokenK',i,i?'改跳的格數':'改起點');
 const result=shownK||missing||state.solved?jumpEndK():'？';
 const before=homeK?`<div class="previousK" style="color:${hueK(-dirK)}">${jumpEndK()} ${signK(-dirK)} ${amountK} ＝ ${startK}</div>`:'';
 return `${before}<div class="routeMathK" style="color:${hueK(dirK)}">
 ${term(0,startK)}<b>${signK(dirK)}</b>${term(1,missing?'？':amountK)}<b>＝</b>
 ${quiz?`<b class="resultK">${result}</b>`:btn('showK',result+icon(shownK?'eyeoff':'eye',22),'tokenK resultK','','顯示或遮起答案')}</div>`
}
function actionsK(){
 if(state.challenge){
  if(state.level===2&&!state.solved)return specK.options.map(v=>btn('guessK',v+' 格','btn countK',v)).join('');
  return `<div class="flowK" style="color:${hueK(dirK)}">${imageLabel(dirK>0?'forward':'back',dirK>0?'向前':'向後')} ${amountK} 格</div>`
 }
 const done=completedK;
 return `<div class="leftK">${segment('senseK',['＋','−'],dirK>0?0:1,'方向')}</div>
 <div class="row mainK">
 ${btn('rewindK',icon('undo',25),'btn','','回到這一程起點')}
 ${btn('stepK','跳一格','btn','','',done||runningK?'disabled':'')}
 ${btn('playK',imageLabel(runningK?'pause':done?'swap':'play',runningK?'停一停':done?'跳回去':dirK>0?'向前跳':'向後跳'),'btn primary')}
 </div>
 <div class="row rightK"><output id="stepsK">${Math.floor(pK)} 格</output>${btn('rollK',icon('dice',28),'btn','','換一組數')}</div>`
}
function refreshK(){
 $('.sumK').innerHTML=expressionK();
 $('.buttonsK').innerHTML=actionsK();
 paintK();
}
function beginK(){
 pK=0;completedK=false;shownK=false;runningK=false;draggingK=false
}
function setupK(triple){
 ({start:startK,amount:amountK,d:dirK}=triple);
 homeK=false;beginK()
}
function finishK(x){
 runningK=false;completedK=x===amountK;paintK(x);
 if(!state.challenge)refreshK()
}
function animateK(one=false){
 if(completedK){
  startK=jumpEndK();dirK*=-1;homeK=!homeK;
  beginK()
 }
 const from=pK,end=one?Math.min(amountK,Math.floor(pK)+1):amountK;
 if(!amountK){finishK(0);toast('跳 0 格，留在原位。');return}
 runningK=true;
 refreshK();
 tween((end-from)*380,t=>paintK(from+(end-from)*t),()=>finishK(end),t=>t)
}
function chooseK(n){
 if(state.solved||runningK||!state.challenge)return;
 const ask=state.level===2;
 const isRight=n===(ask?amountK:jumpEndK());
 const tried=dirK*(n-startK);
 const hint=ask?'逐個間隔數，起點不算一格。':tried<0?'看看箭嘴的方向。':
  !tried?'還在起點，未跳第一格。':'跳到 '+n+' 是 '+tried+' 格，再數一次。';
 feedback(isRight,isRight?startK+' '+signK(dirK)+' '+amountK+' ＝ '+jumpEndK():hint);
 if(isRight)animateK()
}
function stoneK(n){
 if(state.challenge){if(state.level!==2)chooseK(n);return}
 if(runningK||draggingK)return;
 const [lo,hi]=rangeK(dirK,startK,amountK,0);
 if(n<lo||n>hi){toast(`這次可從 ${lo} 至 ${hi} 起跳。`);return}
 setupK({start:n,d:dirK,amount:amountK});refreshK()
}
function gestureK(){
 stage.addEventListener('click',e=>{const t=e.target.closest('[data-stone]');if(t)stoneK(+t.dataset.stone)});
 stage.addEventListener('keydown',e=>{
  if(e.target.hasAttribute('data-stone')&&(e.key==='Enter'||e.key===' ')){
   e.preventDefault();stoneK(+e.target.dataset.stone)
  }
 });
 drag('#moverK',(el,e)=>{
  if(runningK||state.challenge||amountK===0)return;
  const screen=$('.brookK'),down=pointAt(screen,e),base=pK,done=completedK;
  draggingK=true;
  const move=ev=>paintK(base+dirK*(pointAt(screen,ev).x-down.x)/60);
  return {move,end(ev){move(ev);draggingK=false;finishK(Math.round(pK))},
   cancel(){draggingK=false;completedK=done;paintK(base)}}
 })
}
run({
 init:gestureK,
 newRound(l,c){
  if(!c){specK=tripleK(5,3,1);return}
  const old=specK;
  for(let i=0;i<20;i++){
   specK=problemK(l);
   if(!old||old.start!==specK.start||old.amount!==specK.amount||old.d!==specK.d)break
  }
  if(l===2)specK.options=shuffled([specK.amount-1,specK.amount,specK.amount+1])
 },
 reset(){setupK(specK)},
 draw(){
  stage.innerHTML=`<div class="riverK">
   <div class="sumK">${expressionK()}</div>
   <div class="boardK">${modelK()}</div>
   <div class="buttonsK">${actionsK()}</div>
  </div>`;
  if(state.challenge&&state.level===2)for(const g of $$('.plankK')){
   g.removeAttribute('tabindex');g.removeAttribute('role')
  }
  paintK()
 },
 action(k,n){
  if(k==='guessK'){chooseK(n);return}
  if(state.challenge||draggingK)return;
  if(k==='showK'){shownK=!shownK;$('.sumK').innerHTML=expressionK();return}
  if(runningK){
   if(k==='rewindK'||k==='playK'){
    stopAnimation();
    if(k==='playK'){finishK(Math.round(pK));return}
   }else return
  }
  if(k==='rewindK'){beginK();refreshK()}
  if(k==='stepK'||k==='playK')animateK(k==='stepK');
  if(k==='senseK'&&dirK!==1-2*n){
   setupK({start:jumpEndK(),amount:amountK,d:-dirK});refreshK()
  }
  if(k==='rollK'){
   setupK(fresh(()=>tripleK(rand(0,9),rand(1,9),dirK),tripleK(Math.min(startK,jumpEndK()),amountK,dirK)));
   refreshK()
  }
  if(k==='numK'){
   const [lo,hi]=rangeK(dirK,startK,amountK,n);
   integerPad(n?'跳幾格':'從哪裏起跳',n?amountK:startK,lo,hi,value=>{
    setupK({start:n?startK:value,amount:n?value:amountK,d:dirK});refreshK()
   })
  }
 },
 prompt(){return state.level===2?'由黃色格跳到紅框，跳了幾格？':'在橋上點一下落腳的數。'},
 solution(){
  const {start,d,amount,end}=specK;
  return `由 ${start} 向${d>0?'前':'後'}跳 ${amount} 格，到達 ${end}。<br>${start} ${signK(d)} ${amount} ＝ ${end}<br>回程可寫成 ${end} ${signK(-d)} ${amount} ＝ ${start}`
 }
})
