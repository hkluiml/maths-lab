const periodsL=['放書','借書'];
function storyL(a,b,minus){
 const enough=!minus||a>=b;
 return {a,b,minus,enough,fixed:minus?Math.max(0,a-b):a,moving:minus?Math.min(a,b):b,
  value:enough?(minus?a-b:a+b):null}
}
function orderL(l){
 const a=rand(1,9),b=l===0?rand(1,10-a):l===2&&rand(0,3)===0?a:rand(1,9);
 const y=storyL(b,a,l!==0),x=l===1?+y.enough:y.value??-1;
 const options=l===0?shuffled([x,x-1,x===10?8:x+1]):l===1?[1,0]:
  shuffled([-1,...(x===-1?[0,a-b]:[x,x===0?1:x-1])]);
 return {a,b,l,x,options}
}
function travelL(m,j,t){
 if(t===0||t===1)return t;
 const step=m.minus?m.moving-1-j:j;
 return clamp(t*(1+Math.max(0,m.moving-1)*.57)-step*.57,0,1)
}
const shelfL=j=>37+40*j,cartL=j=>536+39*j;
function spotL(m,j,t){
 const p=travelL(m,j,t),d=m.minus?p:1-p;
 const x=shelfL(m.fixed+j);
 return {x:x+(cartL(j)-x)*d,y:133+4*d-34*Math.sin(Math.PI*d)}
}
let taskL,valuesL,minusL,timeL,openL,playingL;
const rowsL=()=>[storyL(valuesL[0],valuesL[1],minusL),storyL(valuesL[1],valuesL[0],minusL)];
function resetL(){
 valuesL=[taskL.a,taskL.b];minusL=taskL.l>0;
 timeL=0;playingL=false;openL=[false,false]
}
function bookRowL(m,i){
 const a=`<rect x="5" y="60" width="427" height="143" rx="16" fill="#bf7244" stroke="#854027" stroke-width="5"/>
 <rect x="15" y="72" width="407" height="114" rx="5" fill="#fff4ce" stroke="#93512e" stroke-width="3.7"/>
 <path d="M25 193H407" stroke="#edac65" stroke-width="5" stroke-linecap="round"/>
 ${repeat(10,j=>`<path d="M${shelfL(j)} 173h1" stroke="#dbb17a" stroke-width="8" stroke-linecap="round"/>`)}
 <text class="originL" x="232" y="46" text-anchor="middle" font-size="34">原有 ${m.a} 本</text>
 ${librarianL(54,34,.53,i)}`;
 const b=`<g fill="#374161" stroke="#354868" stroke-width="4">
  <circle cx="551" cy="204" r="16"/><circle cx="827" cy="204" r="16"/>
  <g fill="#ffedcb"><circle cx="551" cy="204" r="10"/><circle cx="827" cy="204" r="10"/></g>
  <path d="M503 170V197H878V170M865 170V72H893" fill="none" stroke-width="10" stroke-linejoin="round"/>
  <rect x="499" y="184" width="384" height="14" rx="6" fill="#f3a534"/>
 </g>
 <text class="requestL" x="679" y="46" text-anchor="middle" font-size="34">${m.minus?'要借':'放入'} ${m.b} 本</text>
 ${repeat(m.b,k=>`<rect x="${cartL(k)-17}" y="90" width="34" height="92" rx="5" fill="#f9e4ba" stroke="#bc8643" stroke-width="3" stroke-dasharray="5 5"/>`)}
 <path d="M442 131h49M${m.minus?'474 114l17 17-17 17':'459 114l-17 17 17 17'}" fill="none" stroke="#985523" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
 const still=repeat(m.fixed,k=>novelL(shelfL(k),133,.91,i));
 const moving=repeat(m.moving,j=>`<g class="bookL" data-line="${i}" data-j="${j}">${novelL(0,0,.91,m.minus?i:1-i)}</g>`);
 const empty=m.enough?'':`<g class="shortL" opacity="0">${repeat(m.b-m.moving,j=>group(cartL(m.moving+j),137,1,'<path d="M-11-12L11 12M-11 12L11-12" stroke="#a82c3b" stroke-width="6" stroke-linecap="round"/>'))}</g>`;
 return svg('0 0 900 225',a+b+still+moving+empty,'booksL','上架或取書')
}
function answerL(m,i){
 const known=state.challenge?state.solved:openL[i];
 const answer=known?m.enough?'＝ '+m.value:'不夠借':'?';
 const tag=state.challenge?'div':'button';
 return `<${tag} class="sumL ${known&&!m.enough?'warnL':''}" ${state.challenge?'':`data-act="revealL" data-n="${i}" aria-label="顯示或隱藏${i?'下':'上'}排結果"`}>
 <span><b class="vL${i}">${m.a}</b> ${m.minus?'−':'+'} <b class="vL${1-i}">${m.b}</b></span>
 <strong>${answer}${state.challenge?'':icon(known?'eyeoff':'eye',23)}</strong>
 </${tag}>`
}
function playLabelL(){
 return playingL?imageLabel('pause','暫停'):timeL===1?imageLabel('undo','放回原位'):imageLabel('play',timeL?'繼續':minusL?'拿到車上':'放上書架')
}
function updateL(){
 const r=rowsL();
 $$('.bookL').forEach(el=>{
  const {x,y}=spotL(r[+el.dataset.line],+el.dataset.j,timeL);
  el.setAttribute('transform',`translate(${x} ${y})`)
 });
 $$('.shortL').forEach(el=>el.setAttribute('opacity',timeL===1?'1':'0'));
 $('#moveL').value=Math.round(100*timeL);
 if(!playingL)$('[data-act=playL]').innerHTML=playLabelL()
}
function optionL(v){
 return taskL.l===1?(v?'夠借':'不夠借'):v===-1?'不夠借':v+' 本'
}
function drawL(){
 const c=state.challenge;
 const head=`<div class="row headL">${segment('opL',['加法','減法'],+minusL,'加法或減法')}
 ${valuesL.map((v,i)=>btn('numL',v+' 本'+icon('pencil',20),'btn vL'+i,i,'改第 '+(i+1)+' 個數')).join('')}
 ${btn('diceL',icon('dice'),'round','','換一組')}</div>`;
 const q=rowsL().map((m,i)=>`<div class="shelfL ${c&&taskL.l>0&&i?'focusL':''}">${bookRowL(m,i)}${answerL(m,i)}</div>`).join('');
 const choices=taskL.options?.map(v=>btn('pickL',optionL(v),'btn '+(state.solved&&taskL.x===v?'primary':''),v)).join('')||'';
 stage.innerHTML=`<div class="libraryL">${c?'':head}
 <div class="shelvesL">${q}</div>
 <div class="row bottomL">${btn('playL',playLabelL(),'btn yellow')}
 <input id="moveL" aria-label="移動書本" type="range" min="0" max="100" step="1" value="${100*timeL}">
 ${choices}</div></div>`;
 updateL()
}
function stopL(){
 stopAnimation();playingL=false;
 $('[data-act=playL]').innerHTML=playLabelL()
}
function playL(){
 if(playingL){stopL();return}
 const start=timeL,goal=start===1?0:1;
 playingL=true;$('[data-act=playL]').innerHTML=playLabelL();
 const speed=(1300+Math.max(...valuesL)*155)*Math.abs(goal-start);
 tween(speed,u=>{timeL=start+(goal-start)*u;updateL()},stopL,t=>t)
}
function changeL(){
 stopAnimation();playingL=false;timeL=0;openL=[false,false];drawL()
}
function decideL(n){
 const ok=n===taskL.x;
 const r=rowsL()[1],l=taskL.l;
 feedback(ok,ok?l===0?'先放哪一組，總數都是 '+r.value+' 本。':
 r.enough?'有 '+r.a+' 本，借走 '+r.b+' 本，餘下 '+r.value+' 本。':'只有 '+r.a+' 本，取不到 '+r.b+' 本。':
 l===0?'把兩組都放上書架，再看兩排。':'看下排，拿到車上的書夠嗎？');
 if(ok){stopL();timeL=1;drawL()}
}
run({
 init(){
  stage.addEventListener('input',e=>{
   if(e.target.id!=='moveL')return;
   stopAnimation();playingL=false;timeL=+e.target.value/100;updateL()
  })
 },
 newRound(l,c){taskL=c?fresh(()=>orderL(l),taskL):{a:5,b:2,l:-1}},
 reset:resetL,draw:drawL,
 prompt:()=>['交換兩組書的次序，總數是多少？','看下排，夠借嗎？','看下排，夠借的話還餘下多少本？'][taskL.l],
 action(k,n){
  if(k==='playL')return playL();
  if(state.challenge){
   if(!state.solved&&k==='pickL')decideL(n);
   return
  }
  if(k==='revealL'){
   openL[n]=!openL[n];
   $$('.sumL')[n].outerHTML=answerL(rowsL()[n],n);return
  }
  if(k==='numL'){
   stopL();
   integerPad('書本數量',valuesL[n],0,minusL?9:Math.min(9,10-valuesL[1-n]),v=>{valuesL[n]=v;changeL()});return
  }
  if(k==='opL'){
   minusL=!!n;
   if(!minusL&&valuesL[0]+valuesL[1]>10){
    valuesL[1]=10-valuesL[0];toast('書架可放十本，已調整第二組。')
   }
  }else if(k==='diceL'){
   valuesL=fresh(()=>{const {a,b}=orderL(+minusL);return [a,b]},valuesL)
  }else return;
  changeL()
 },
 solution(){
  const r=rowsL();
  if(!minusL)return `<div class="math">${r[0].a} + ${r[0].b} ＝ ${r[1].a} + ${r[1].b}</div><p>兩排都是 ${r[0].value} 本。</p>`;
  return r.map((m,i)=>`<p>${i?'下':'上'}排　${m.enough?m.a+' − '+m.b+' ＝ '+m.value+'，還有 '+m.value+' 本。':'只有 '+m.a+' 本，不夠借 '+m.b+' 本。'}</p>`).join('')
 }
})
