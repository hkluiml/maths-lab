const labelsT=['個位','十位','百位','千位','萬位'],unitsT=['一','十','百','千','萬'];
const rangesT=['100 以內','三位數','四位數','五位數'],limitsT=[100,999,9999,99999];
const digitT=(n,p)=>Math.floor(n/10**p)%10;
const atT=(n,p)=>digitT(n,p)*10**p;
function swapT(n,i,j){return n-atT(n,i)-atT(n,j)+digitT(n,i)*10**j+digitT(n,j)*10**i}
function wordsT(n){
 if(!n)return '零';
 let output='',zero=false;
 for(let p=4;p>=0;p--){
  const v=digitT(n,p);
  if(!v){if(output)zero=true;continue}
  if(zero)output+='零';
  zero=false;
  if(!(v===1&&p===1&&!output))output+='零一二三四五六七八九'[v];
  if(p!==0)output+=unitsT[p]
 }
 return output
}
function leadT(a,b){
 for(let p=4;p>=0;p--)if(digitT(a,p)!==digitT(b,p))return p;
 return -1
}
function questionT(l){
 const r=info.junior||l===0?0:l===1?pick([1,2]):l===2?3:rand(0,3);
 const p=l===1?r+1:rand(0,r+1);
 const hi=limitsT[r],lo=10**(r+1);
 const a=l===2&&rand(0,1)?rand(1,9)*10000+rand(1,99):rand(lo,r?hi:99);
 if(l===3){
  const b=pick([a,clamp(a+pick([-1,1])*10**p,0,hi),swapT(a,r+1,0),rand(lo,hi)]);
  return {l,r,a,b,answer:Math.sign(a-b),options:[-1,0,1]}
 }
 const value=l===2?a:atT(a,p);
 const pool=l===2?[swapT(a,4,0),a+100,a-100,a+10,a-10,a+1,a-1]:[a,digitT(a,p),atT(a,0),atT(a,1),value/10,value*10,10**p,2*10**p,3*10**p];
 const choices=Array.from(new Set(pool.filter(x=>x!==value&&x>=(l===2?10000:0)&&Number.isInteger(x)&&x<=hi)));
 return {l,r,p,a,answer:value,options:shuffled([value,...shuffled(choices).slice(0,2)])}
}
let taskT,rangeT,aT,bT,compareT,readT,detailT,revealedT,focusT;
function openT(){
 rangeT=taskT.r;aT=taskT.a;bT=taskT.b??42;
 compareT=taskT.l===3;readT=true;detailT=!state.challenge;revealedT=false;focusT=taskT.l===2?-1:(taskT.p??1)
}
function setNumberT(n){
 aT=clamp(n,0,limitsT[rangeT]);revealedT=false
}
function countT(){return !rangeT&&Math.max(aT,compareT?bT:0)===100?3:rangeT+2}
function cubesT(n,p){
 const digit=digitT(n,p);
 return svg('0 0 154 130',repeat(digit,j=>{
  const x=77+(j-digit/2)*16.5+2;
  return p===1?repeat(10,i=>`<rect x="${x}" y="${2+i*12.5}" width="12.5" height="12.5" rx="1.2" fill="#59bdf8" stroke="#125887" stroke-width="1.7"/>`):
   `<rect x="${x}" y="114.5" width="12.5" height="12.5" rx="1.4" fill="#fc7084" stroke="#a01d50" stroke-width="1.7"/>`
 }),'blocksT','數位積木')
}
function faceT(n,p){
 const leading=p>0&&n<10**p;
 return svg('0 0 116 132',cardT(58,64,1,leading?'':digitT(n,p),p),leading?'plateT leadT':'plateT')
}
function columnT(p){
 const quiz=state.challenge,shown=detailT||state.solved;
 const value=digitT(aT,p),missing=p>0&&aT<10**p;
 const dial=dir=>btn('stepT',icon(dir>0?'plus':'minus',24),'round',dir*10**p,(dir>0?'增加':'減少')+'一個'+unitsT[p],aT+dir*10**p>limitsT[rangeT]||aT+dir*10**p<0?'disabled':'');
 const caption=shown&&!missing?`<div class="valueT">${value} 個${unitsT[p]}<b>${atT(aT,p)}</b></div>`:'';
 const block=rangeT===0&&shown&&!missing?cubesT(aT,p):'';
 const interact=quiz?`<div class="flipT">${faceT(aT,p)}</div>`:
  `<button class="flipT drag" data-pos="${p}" aria-label="${labelsT[p]}的數字 ${value}" aria-pressed="${focusT===p}">${faceT(aT,p)}</button>`;
 return `<div class="columnT ${focusT===p?'onT':''}" style="--color:${displayT[p][0]}">
 <span class="placeT">${labelsT[p]}</span>
 ${interact}
 ${quiz?'':`<div class="row dialT">${dial(-1)}${dial(1)}</div>`}
 <div class="lowerT">${caption}${block}</div></div>`
}
function hundredT(){
 return `<div class="hundredT row">
 <div class="stack"><strong>100</strong>${btn('stepT',icon('minus')+' 1','btn',-1,'減一')}</div>
 ${svg('0 0 322 321',repeat(100,i=>`<rect x="${5+Math.floor(i/10)*32}" y="${3+31.6*(i%10)}" width="25" height="30" rx="4" fill="${Math.floor(i/10)%2?'#50aad7':'#85cef3'}" stroke="#236291" stroke-width="2"/>`),'rodsT','十個十')}
 ${detailT?'<b>10 個十</b>':''}</div>`
}
const relationT=(v,r)=>r?['＜','＝','＞'][v+1]:['較小','一樣大','較大'][v+1];
function comparisonT(){
 const n=countT(),where=leadT(aT,bT);
 const strip=(a,i)=>`<div class="row stripT">
 ${state.challenge?`<b class="numberT">${a}</b>`:btn('numberT',a+icon('pencil',22),'btn numberT',i,'更改第 '+(i+1)+' 個數')}
 ${repeat(n,j=>{
  const p=n-1-j;
  return `<div class="slotT ${revealedT&&where===p?'hitT':''}">${faceT(a,p)}</div>`
 })}</div>`;
 const label=rangeT?`${aT} ${relationT(Math.sign(aT-bT),rangeT)} ${bT}`:
  aT===bT?`${aT} 和 ${bT} 一樣大`:`${aT} 比 ${bT} ${aT>bT?'大':'小'}`;
 return `<div class="stack compareT" style="--cols:${n}">${strip(aT,0)}${strip(bT,1)}
 ${state.challenge&&!state.solved?'':btn('compareAnswerT',(revealedT?label:'？')+icon(revealedT?'eyeoff':'eye'),'btn compareAnswerT',0,'比較兩個數的大小')}</div>`
}
function showT(){
 const quiz=state.challenge,r=rangeT,l=taskT.l;
 const big=rangeT===0&&aT===100;
 const section=quiz?'':`<div class="row togglesT">
 ${info.junior?'':btn('rangeT',rangesT[rangeT]+icon('down',21),'btn',0,'數位範圍')}
 ${segment('viewT',['數位','比一比'],+compareT,'顯示方式')}
 ${compareT?btn('exchangeT',imageLabel('swap','對調'),'btn'):
  btn('numberT',aT+icon('pencil'),'btn numberT',0,'更改數值')+btn('detailT',imageLabel(detailT?'eyeoff':'eye','拆數'),'btn')}
 ${btn('randomT',icon('dice'),'round',0,'換數')}</div>`;
 const cards=`<div class="slotsT row ${rangeT===0?'primaryT':''}" style="--places:${rangeT+2}">
 ${repeat(r+2,i=>columnT(r+1-i))}</div>`;
 const reading=btn('readT',`${readT?wordsT(aT):'讀數'} ${icon(readT?'eyeoff':'eye')}`,'btn wordT',0,'顯示或隱藏中文數字');
 const picks=quiz?`<div class="row picksT">${taskT.options.map(n=>btn('pickT',l===3?relationT(n,r):l===2?wordsT(n):n,'btn yellow',n)).join('')}</div>`:'';
 const order=compareT?comparisonT():big?hundredT():cards;
 stage.innerHTML=`<section class="houseT">
 <div class="wallT">${svg('0 0 1240 600',cloud(90,115,1.78)+cloud(1153,125,1.68)+cloud(808,361,.91)+(rangeT<2?robinT(90,487,1.18):'')+sparkle(1176,398,26),'sceneT')}</div>
 ${section}${order}${quiz?picks:compareT?'':reading}
 </section>`
}
function turnT(before){
 showT();
 if(reduce())return;
 for(const b of $$('.flipT[data-pos]')){
  const p=+b.dataset.pos;
  if(digitT(before,p)!==digitT(aT,p))$('.plateT',b).animate([{transform:'perspective(480px) rotateX(-75deg)'},{transform:'perspective(480px) rotateX(5deg)',offset:.8},{transform:'perspective(480px) rotateX(0deg)'}],{duration:330,easing:'ease-out'})
 }
}
function controlsT(){
 modal(`<h2>數位範圍</h2><div class="row wrap rangesT">${rangesT.map((name,i)=>btn('chooseT',name,'btn '+(rangeT===i?'primary':''),i)).join('')}</div>`)
}
function beginMoveT(el,e){
 if(state.challenge||compareT)return;
 const i=+el.dataset.pos;
 let ghost;
 function clear(){ghost?.remove();$$('.underT').forEach(a=>a.classList.remove('underT'))}
 function target(ev){return document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-pos]')}
 return {
  move(ev){
   if(!ghost&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<10)return;
   if(!ghost){
    ghost=$('svg',el).cloneNode(true);ghost.setAttribute('class','ghostT');
    ghost.style.width=el.clientWidth+'px';stage.append(ghost)
   }
   ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';
   $$('.underT').forEach(a=>a.classList.remove('underT'));
   const box=target(ev);if(box&&box!==el)box.classList.add('underT')
  },
  end(ev){
   const box=target(ev);clear();
   if(!box)return;
   const j=+box.dataset.pos;
   const before=aT;setNumberT(swapT(aT,i,j));focusT=j;turnT(before)
  },cancel:clear
 }
}
run({
 init(){
  drag('[data-pos]',beginMoveT);
  stage.addEventListener('keydown',e=>{
   const b=e.target;if(b.dataset.pos===undefined)return;
   const i=+b.dataset.pos;
   let j=i;
   if(e.key==='ArrowLeft')j=clamp(i+1,0,rangeT+1);
   else if(e.key==='ArrowRight')j=clamp(i-1,0,rangeT+1);
   else if(!['Enter',' '].includes(e.key))return;
   e.preventDefault();const before=aT;setNumberT(swapT(aT,i,j));focusT=j;turnT(before);
   $(`[data-pos="${j}"]`)?.focus({preventScroll:true})
  })
 },
 newRound(l,c){taskT=c?fresh(()=>questionT(info.junior&&l===1?3:l),taskT):{r:0,a:24,b:42}},
 reset:openT,draw:showT,
 prompt:()=>taskT.l===3?(rangeT?'第一個數和第二個數，應填甚麼符號？':'上面的數較小、一樣大，還是較大？'):taskT.l===2?'這個數怎樣讀？':`${labelsT[taskT.p]}的 ${digitT(aT,taskT.p)} 表示多少？`,
 action(k,n){
  if(k==='compareAnswerT'){revealedT=!revealedT;showT();return}
  if(state.challenge){
   if(k!=='pickT'||state.solved)return;
   const ok=n===taskT.answer;
   feedback(ok,ok?taskT.l===3?'從最高位開始，逐位比較。':taskT.l===2?wordsT(aT)+'。':`${labelsT[focusT]}的 ${digitT(aT,focusT)} 表示 ${n}。`:
    taskT.l===3?'先看最高位，再找第一個不同的數字。':taskT.l===2?'先看萬位。中間連着幾個 0，只讀一次零。':'先看數字在哪一位，再看它代表多少。');
   if(ok){revealedT=true;showT()}
   return
  }
  if(k==='rangeT'){controlsT();return}
  if(k==='chooseT'){
   closeModal();rangeT=n;focusT=n+1;
   aT=[24,305,4082,60309][n];bT=[42,350,4028,61309][n];revealedT=false
  }
  if(k==='stepT'){const before=aT;focusT=Math.round(Math.log10(Math.abs(n)));setNumberT(aT+n);turnT(before);return}
  if(k==='numberT'){
   integerPad(compareT?'第 '+(n+1)+' 個數':'輸入數值',n?bT:aT,0,limitsT[rangeT],v=>{
    if(n)bT=v;else setNumberT(v);
    revealedT=false;showT()
   });return
  }
  if(k==='randomT'){
   const min=rangeT===0?1:10**(rangeT+1);
   setNumberT(fresh(()=>rand(min,limitsT[rangeT]),aT));bT=rand(min,limitsT[rangeT])
  }
  if(k==='viewT'){compareT=!!n;revealedT=false}
  if(k==='detailT')detailT=!detailT;
  if(k==='readT')readT=!readT;
  if(k==='exchangeT'){[aT,bT]=[bT,aT];revealedT=false}
  drawAgain()
 },
 solution(){
  if(taskT.l===3){
   const p=leadT(aT,bT);
   return p<0?`<div>${aT} 和 ${bT} 一樣大。</div>`:`<div>${aT} 比 ${bT} ${aT>bT?'大':'小'}。</div><p>第一個不同的數字在${labelsT[p]}，比較 ${digitT(aT,p)} 和 ${digitT(bT,p)}。</p>`
  }
  return `<div>${aT}　${wordsT(aT)}</div><p>${taskT.l===2?'中間連續的零只讀一次，末尾的零不讀。':`${digitT(aT,focusT)} 個${unitsT[focusT]}，就是 ${atT(aT,focusT)}。`}</p>`
 }
})
