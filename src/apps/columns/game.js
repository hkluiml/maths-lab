const tensP=['十位','個位'];
function limitP(a,minus){
 return minus?Math.min(a%10,Math.floor(a/10)):Math.max(0,Math.floor((99-a)/10))
}
function exampleP(a,d,minus,p){
 const b=p===0?d*10:d,answer=a+(minus?-b:b);
 return {b,answer,valid:Number.isInteger(a)&&a>=10&&a<100&&Number.isInteger(d)&&d>=1&&d<=limitP(a,minus),carry:!minus&&a%10+b%10>=10}
}
function challengeP(l){
 const minus=l===2?!!rand(0,1):l===1,p=rand(0,1);
 const a=minus?10*rand(1,9)+rand(1,9):rand(10,89);
 const d=rand(1,limitP(a,minus)),m=exampleP(a,d,minus,p);
 const x=m.answer,y=exampleP(a,d,minus,1-p).answer;
 const near=pick([x-10,x+10,x+1,x-1].filter(w=>w>=0&&w<=99&&w!==y));
 return {a,d,minus,p,l,x,options:shuffled([x,y,near])}
}
let taskP,aP,dP,minusP,parkP,showP;
function openP(){
 const {a,d,minus,p,l}=taskP;
 aP=a;dP=d;minusP=minus;showP=false;
 parkP=l===0||l===1?-1:p
}
function workingP(){
 const docked=parkP!==-1;
 const m=exampleP(aP,dP,minusP,parkP);
 const v=m.answer;
 const tile=i=>{
  const at=parkP===i,zero=parkP===0&&i===1;
  const word=at?dP:zero?'0':'';
  const css='bayP '+(at?'loadedP':zero?'zeroP':'openP');
  return state.solved||taskP.l===2?`<div class="${css}">${word}</div>`:
   `<button data-bay="${i}" class="${css} drag" aria-label="放在${tensP[i]}" aria-pressed="${at}">${word||icon('down',36)}</button>`
 };
 return `<section class="matrixP plate">
 <i></i><span class="thP blueP">十位</span><span class="thP redP">個位</span>
 <div></div><b class="upperP">${Math.floor(aP/10)}</b><b class="upperP">${aP%10}</b>
 <span class="signP">${minusP?'−':'+'}</span>${tile(0)}${tile(1)}
 <div class="ruleP"></div>
 <div></div>
 ${showP&&docked?`<b class="totalP">${v>=10?Math.floor(v/10):''}</b><b class="totalP">${v%10}</b>`:'<span class="missingP">?</span>'}
 </section>`
}
function haulP(p,d){
 const docked=p>=0,m=exampleP(aP,d,minusP,p);
 const width=Math.min(51,292/d),start=-54-(d-1)*width/2;
 const payload=docked?repeat(d,i=>`<g data-load="${i}">${brickP(start+i*width,-16,p===0?10:1,.86)}</g>`):
 `<g data-source="1" class="drag" transform="translate(-53 -119)"><rect x="-82" y="-94" width="164" height="192" rx="28" fill="#ffdc62" stroke="#794937" stroke-width="6"/>
 <text text-anchor="middle" y="52" font-size="151">${d}</text></g>`;
 const picture=svg('0 0 518 385',`${cloud(93,58,.98)}${cloud(424,111,1.38)}
 <path d="M0 254Q131 125 299 257Q412 171 518 234V365H0Z" fill="#add977"/>
 <rect x="4" y="332" width="510" height="51" rx="18" fill="#596f84"/>
 <path d="M14 366H501" stroke="#ffe598" stroke-width="7" stroke-dasharray="37 27"/>
 ${group(259,269,1,payload+truckP(0,0,1))}`,'lorryP','車上的積木');
 const meaning=docked?`<strong>${d}</strong> 個${p===0?'十':'一'} ＝ <strong>${m.b}</strong>`:'放在哪一位？';
 return `<div class="cabP">${picture}<div class="focusP ${docked?p===0?'blueP':'redP':''}">${meaning}</div></div>`
}
function drawP(){
 const sum=exampleP(aP,dP,minusP,state.challenge?taskP.p:parkP);
 const phrase=`${aP} ${minusP?'−':'+'} <em>${sum.b}</em> ＝ ${showP?sum.answer:'?'}`;
 const top=state.challenge?`<b class="exprP" data-problem="${sum.b}">${phrase}</b>`:
 `${segment('signP',['加法','減法'],+minusP,'加法或減法')}
 ${btn('editP',aP+icon('pencil',21),'btn editP',0,'改第一個數')}
 ${btn('editP','數字牌 '+dP+icon('pencil',21),'btn editP',1,'改數字牌')}
 ${btn('randomP',icon('dice'),'round',0,'換題')}`;
 const low=!state.challenge?btn('answerP',phrase+icon(showP?'eyeoff':'eye',28),'btn yellow exprP',0,'顯示或遮起答案'):
  taskP.l===2?`<div class="row optsP">${taskP.options.map(v=>btn('pickP',v,'btn yellow',v)).join('')}</div>`:'';
 stage.innerHTML=`<section class="garageP"><div class="row topP">${top}</div>
 <div class="bodyP">${workingP()}${haulP(parkP,dP)}</div>${low}</section>`
}
function parkDigitP(i){
 if(state.solved||taskP.l===2)return;
 const was=parkP;
 parkP=i;
 showP=false;
 const unit=i===0?'十':'一',b=i===0?dP*10:dP;
 if(state.challenge){
  showP=taskP.p===i;
  feedback(showP,showP?`${dP} 個${unit}是 ${b}。${tensP[i]}對齊了！`:`放在${tensP[i]}會變成 ${b}。再看看橫式。`)
 }
 drawP();
 if(!reduce()&&was!==i){
  const el=$('.loadedP'),from=was<0?el.getBoundingClientRect().width*2.6:(was-i)*el.getBoundingClientRect().width;
  el.animate([{transform:`translate(${from}px,-36px) rotate(6deg)`},{transform:'translate(0,0)'}],{duration:350,easing:'ease-out'});
  $$('[data-load]').forEach(b=>{
   $$('rect',b).forEach((sq,j)=>{
    const unit=sq.parentElement;
    if(!j){unit.animate([{opacity:.45},{opacity:1}],{duration:200});return}
    unit.animate([{opacity:0,transform:`translateY(${-28*(j-1)}px)`},{opacity:1,transform:`translateY(${-28*j}px)`}],{duration:170,delay:55*j,fill:'backwards'})
   })
  })
 }
}
function moveDigitP(el,e){
 if(state.solved||taskP.l===2)return;
 let ghost;
 const at=ev=>document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-bay]');
 function clear(){
  ghost?.remove();$$('.outP').forEach(b=>b.classList.remove('outP'))
 }
 return {move(ev){
  if(!ghost&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<9)return;
  if(!ghost){
   ghost=document.createElement('div');ghost.className='floatP';
   ghost.textContent=dP;stage.append(ghost)
  }
  ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';
  $$('.outP').forEach(b=>b.classList.remove('outP'));at(ev)?.classList.add('outP')
 },end(ev){
  const bay=at(ev);clear();
  if(bay)parkDigitP(+bay.dataset.bay)
 },cancel:clear}
}
run({
 init(){
  drag('[data-bay],[data-source]',moveDigitP);
  stage.addEventListener('keydown',e=>{
   if(e.target.dataset.bay===undefined||!['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();
   const i=e.key==='ArrowLeft'?0:e.key==='ArrowRight'?1:+e.target.dataset.bay;
   parkDigitP(i);$(`[data-bay="${i}"]`)?.focus({preventScroll:true})
  })
 },
 newRound(l,c){taskP=c?fresh(()=>challengeP(l),taskP):{l:-1,a:47,d:3,p:1,minus:false}},
 reset:openP,draw:drawP,
 prompt:()=>taskP.l===2?'先看哪一位要對齊。':`把 ${dP} 放在正確的位置。`,
 action(k,n){
  if(state.challenge){
   if(k!=='pickP'||state.solved)return;
   const ok=n===taskP.x;
   feedback(ok,ok?'同一數位對齊，結果是 '+n+'。':parkP===0?'這裏的 '+dP+' 表示 '+(10*dP)+'。':'數字牌在個位，先看個位。');
   if(ok){showP=true;drawP()}
   return
  }
  if(k==='editP'){
   const max=n?limitP(aP,minusP):minusP?99:99-dP*10;
   integerPad(n?'數字牌':'第一個數',n?dP:aP,n?1:10,max,v=>{
    if(n)dP=v;else aP=v;
    showP=false;drawP()
   },v=>n||exampleP(v,dP,minusP,0).valid,'請選十位和個位都不少於 '+dP+' 的數。');
   return
  }
  if(k==='signP'){
   minusP=!!n;showP=false;
   if(dP>limitP(aP,minusP)){
    const d=Math.min(dP,minusP?9:8);
    aP=minusP?d*11:Math.min(aP,99-10*d);
    dP=d;toast('已調整數字，兩個位置都可以試。')
   }
  }
  if(k==='randomP'){
   const q=fresh(()=>{const {a,d,p}=challengeP(+minusP);return {a,d,p}},{a:aP,d:dP,p:parkP});
   aP=q.a;dP=q.d;parkP=q.p;showP=false
  }
  if(k==='answerP')showP=!showP;
  drawP()
 },
 solution(){
  const {a,d,p,minus,x}=taskP;
  return `<div class="math">${a} ${minus?'−':'+'} ${d*(p?1:10)} = ${x}</div>
  <p>${p?'個位對個位。':'十位對十位，個位寫 0。'}${d} 在${tensP[p]}，表示 ${d*(p?1:10)}。</p>`
 }
})
