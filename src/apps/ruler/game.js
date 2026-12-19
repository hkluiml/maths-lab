let rulerProblem,rStart,rLength,rCut,measured,bugAt,showLength,pattern;
const tick=i=>61+i*74;
function rulerTask(l){
 const n=rand(2,8),s=l===0?0:rand(l===1?1:2,12-n),cut=l===2?rand(2,s):0;
 const answers=[...new Set([n,n+1,s+n,n-1,n+2])].slice(0,3);
 return {n,s,cut,item:rand(0,2),answers:shuffled(answers)}
}
const objectName=['鉛筆','蠟筆','彩帶'];
function insect(x,y){
 return group(x,y,1,`<g stroke="#35723e" stroke-width="3">
 <circle cx="-37" cy="10" r="13" fill="#95d942"/><circle cx="-21" cy="8" r="16" fill="#b7ec54"/>
 <path d="M-9-12Q-20-31-28-29M9-12Q10-35 21-35" fill="none" stroke-width="4" stroke-linecap="round"/>
 <circle cx="-27" cy="-30" r="4" fill="#ffc345"/><circle cx="22" cy="-34" r="4" fill="#ffc345"/>
 <ellipse rx="27" ry="25" fill="#aff06a"/></g>
 ${face(2,-2,.91)}<ellipse cx="-4" cy="23" rx="9" ry="5" fill="#35723e"/><ellipse cx="-33" cy="23" rx="8" ry="5" fill="#35723e"/>`)
}
function pencilArt(w,k){
 if(k===2)return `<path d="M0 0H${w}V54H0Z" fill="#f26086" stroke="#af3752" stroke-width="3"/>
 <path d="M0 6H${w}M0 48H${w}" stroke="#ffd8d1" stroke-width="4" stroke-dasharray="9 6"/>
 ${repeat(Math.floor(w/37),i=>sparkle(i*37+18.5,27,11,'#fff3a3'))}`;
 if(k===1)return `<path d="M0 3H${w-41}L${w} 18V37L${w-41} 51H0Z" fill="#57cbd2" stroke="#106887" stroke-width="4" stroke-linejoin="round"/>
 <path d="M19 4H${w-54}V50H19Z" fill="#2598bf"/><path d="M30 4V51M${w-65} 4V51" stroke="#fffa8c" stroke-width="6"/>
 ${face(w/2-17,23,1.08,'#162e51')}`;
 return `<rect width="${w-41}" height="54" rx="12" fill="#fd8692" stroke="#a14a41" stroke-width="4"/>
 <path d="M38 0H${w-47}L${w} 27 ${w-47} 54H38Z" fill="#ffdf9b" stroke="#a75d35" stroke-width="4" stroke-linejoin="round"/>
 <path d="M38 0H${w-47}Q${w-39} 10 ${w-47} 18Q${w-40} 26 ${w-47} 36Q${w-40} 44 ${w-47} 54H38Z" fill="#f7ae2d" stroke="#b2662c" stroke-width="3"/>
 <path d="M45 10H${w-53}" stroke="#fff18b" stroke-width="11"/><path d="M45 46H${w-53}" stroke="#ee7521" stroke-width="11"/>
 <rect x="27" y="-2" width="21" height="58" rx="5" fill="#c2e3e2" stroke="#557785" stroke-width="3"/>
 <path d="M${w-17} 16 ${w} 27 ${w-17} 38Z" fill="#4b3d51"/>`
}
function segments(){
 return repeat(measured,i=>{
  const x=tick(rStart+i);
  return `<path d="M${x} 275q37 45 74 0" fill="none" stroke="${i%2?'#287db1':'#157751'}" stroke-width="6" stroke-linecap="round"/>
  <text x="${x+37}" y="340" font-size="39" style="fill:#125b3f" text-anchor="middle">${i+1}</text>`
 })
}
function drawBoard(){
 const a=tick(rCut)-37,len=rLength*74;
 const path=rCut?`M${a} 150H999Q1020 150 1020 170V235Q1020 255 999 255H${a}l16-25-20-11 18-24-14-16 16-18Z`:'M38 150H999Q1020 150 1020 170V235Q1020 255 999 255H38Q18 255 18 235V170Q18 150 38 150Z';
 return svg('0 -12 1040 365',`<defs>${grad('rulerWood','#fff7b9','#f6ce66')}</defs>
 <path d="${path}" transform="translate(0 8)" fill="#ab632a" stroke="#a35726" stroke-width="5" stroke-linejoin="round"/>
 <path d="${path}" fill="url(#rulerWood)" stroke="#aa642c" stroke-width="5" stroke-linejoin="round"/>
 ${repeat(13-rCut,i=>{
  const k=i+rCut;
  return `<path d="M${tick(k)} 151v39" stroke="#533b36" stroke-width="5.8"/>
  <text font-size="41" x="${tick(k)}" y="237" text-anchor="middle" style="fill:#4f382e">${k}</text>`
 })}
 <text x="983" y="207" font-size="24" style="fill:#72401f">cm</text>
 <g id="item" class="drag" transform="translate(${tick(rStart)} 82)" role="slider" tabindex="0" aria-label="${objectName[pattern]}起點" aria-valuenow="${rStart}" aria-valuemin="${rCut}" aria-valuemax="${12-rLength}">
  <rect y="-22" width="${len}" height="90" rx="12" fill="transparent"/>
  <path d="M0 57V89M${len} 57V89" stroke="#e45045" stroke-width="6" stroke-linecap="round"/>
  ${pencilArt(len,pattern)}
  <g id="bug">${insect(0,0)}</g>
 </g><g id="steps">${segments()}</g>`,'bigRuler')
}
function goBug(u){
 bugAt=u;
 $('#bug').setAttribute('transform',`translate(${u*74} ${-29-20*Math.sin(Math.PI*(u%1))})`);
 measured=Math.floor(u+1e-8);$('#steps').innerHTML=segments();
 $('#jumpCount').textContent=String(measured);
}
function moveStart(n){
 if(state.solved)return;
 stopAnimation();rStart=clamp(n,rCut,12-rLength);
 $('#item').setAttribute('transform',`translate(${tick(rStart)} 82)`);
 $('#item').setAttribute('aria-valuenow',rStart);
 goBug(0);showLength=false;
 $('[data-act=leftR]').disabled=rStart===rCut;$('[data-act=rightR]').disabled=rStart+rLength===12;
 if(!state.challenge){
  $('[data-act=zero]').disabled=rStart===rCut;
  $('#answerLen').textContent='?';
 }else clearResult()
}
function jump(count){
 if(state.solved)return;
 if(measured>=rLength){goBug(0);if(count===1)return}
 const a=measured,end=Math.min(a+count,rLength);
 tween(450*(end-a),v=>goBug(a+v*(end-a)),null,x=>x)
}
function initRuler(p){({n:rLength,s:rStart,cut:rCut,item:pattern}=p);showLength=false;measured=bugAt=0}
function rulerHint(){return '長多少厘米？'}
run({
 init(){
  drag('#item',(e,ev)=>{
   if(state.solved)return;
   const svg=$('.bigRuler'),x0=pointAt(svg,ev).x,before=rStart;
   const move=t=>moveStart(before+Math.round((pointAt(svg,t).x-x0)/74));
   return {move,end:move,cancel:()=>moveStart(before)}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.id!=='item')return;
   const k={Home:rCut,End:12-rLength,ArrowLeft:rStart-1,ArrowRight:rStart+1}[e.key];
   if(k!==undefined){e.preventDefault();moveStart(k)}
  })
 },
 newRound(l,c){rulerProblem=c?fresh(()=>rulerTask(l),rulerProblem):{n:5,s:3,cut:0,item:0}},
 reset(){initRuler(rulerProblem)},
 draw(){
  const c=state.challenge;
  stage.innerHTML=`<div class="leafDecor">${svg('0 0 1300 710',`${repeat(18,i=>group(i*173%1350,40+i*235%646,.5+i%3*.24,`<path d="M0 0Q-45-21-22-66Q24-51 0 0Z" fill="#82c760"/><path d="M-16-43 0 0" stroke="#f4ffa5" stroke-width="4"/>`,i*31))}`)}</div>
  <div class="measureSet"><div class="row itemChange">
  ${c?'<h2>長多少厘米？</h2>':`${segment('object',objectName,pattern,'量度物件')}<div class="row">${btn('longer','短一點','btn',-1,'',rLength===2?'disabled':'')}${btn('longer','長一點','btn',1,'',rLength===9?'disabled':'')}</div>`}
  </div>
  <div class="ticks">${drawBoard()}</div>
  <div class="row wrap bugBtns">${btn('leftR',icon('back'),'round','','向左移一格',rStart===rCut?'disabled':'')}
  ${btn('jump','跳一格','btn yellow')}${btn('allJumps','數一數','btn primary')}
  ${btn('rightR',icon('forward'),'round','','向右移一格',rStart+rLength===12?'disabled':'')}</div>
  <div id="jumpCount" aria-live="polite" class="sr"></div>
  ${c?`<div class="row rGuess">${rulerProblem.answers.map(n=>btn('selectLen',`${n} cm`,'btn',n)).join('')}</div>`:`<div class="row firstTick">${btn('zero','移到 '+rCut,'btn','','',rStart===rCut?'disabled':'')}${btn('length',`<b id="answerLen">${showLength?rLength:'?'}</b> cm ${icon('eye')}`,'btn')}</div>`}</div>`;
  goBug(measured)
 },
 prompt:()=>rCut?'斷尺也可以量。':'留意起點在哪裏。',
 action(k,n){
  if(state.solved)return;
  if(k==='leftR'||k==='rightR')moveStart(rStart+(k==='leftR'?-1:1));
  if(k==='zero')moveStart(rCut);
  if(k==='object'||k==='longer'){
   stopAnimation();
   if(k==='object')pattern=n;
   else rLength=clamp(rLength+n,2,9);
   rStart=Math.min(rStart,12-rLength);showLength=false;measured=0;drawAgain()
  }
  if(k==='length'){showLength=!showLength;$('#answerLen').textContent=showLength?rLength:'?'}
  if(k==='jump'||k==='allJumps')jump(k==='jump'?1:12);
  if(k==='selectLen'){
   if(n===rLength){
    stopAnimation();goBug(rLength);
    $$('[data-act=selectLen]').forEach(b=>{b.disabled=+b.dataset.n!==n;b.classList.toggle('primary',!b.disabled)});
    $$('.bugBtns button').forEach(b=>b.disabled=true);
    feedback(true,`${rStart+rLength} − ${rStart} = ${rLength} cm`)
   }else feedback(false,n===rStart+rLength?'起點在 0 嗎？數一數中間的格。':n===rLength+1?'數格子，起點不用數。':'試讓小蟲逐格跳。')
  }
 },
 solution:()=>`${rStart+rLength} − ${rStart} = ${rLength} cm<p>由 ${rStart} 起跳，共跳 ${rLength} 格。</p>`
})
