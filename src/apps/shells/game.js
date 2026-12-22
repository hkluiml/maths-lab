const lowK=a=>Math.max(1,a-9),highK=a=>Math.min(a,9);
function selectionsK(a,b,loose){
 const t=Math.min(10,a);
 const ten=Array.from({length:t},(_,i)=>t-i-1);
 const rest=Array.from({length:a-t},(_,i)=>a-i-1);
 return (loose?[...rest,...ten]:[...ten,...rest]).slice(0,b)
}
function taskMakerK(l){
 const a=l===0?rand(3,10):l===1?rand(11,18):rand(4,17);
 const b=rand(lowK(a),highK(a));
 const solution=l===2?b:a-b;
 const wrong=[solution-1,solution+1,solution-2,solution+2].filter(n=>n>=0&&n<=Math.min(a,9));
 return {l,a,b,solution,loose:Boolean(rand(0,1)),options:shuffled([solution,...shuffled(wrong).slice(0,2)])}
}
let taskK,aK,bK,takenK,methodK,answerK;
function setK(a,b,how=0){
 aK=a;bK=clamp(b,lowK(a),highK(a));
 takenK=how?selectionsK(aK,bK,how===1):[];
 methodK=how;answerK=false
}
function slotK(i){
 return i<10?[(aK<=10?349:94)+(i%5)*103,77+103*Math.floor(i/5)]:[697+((i-10)%4)*103,77+103*Math.floor((i-10)/4)]
}
function onMatK(i,taken){
 const k=taken.indexOf(i);
 return k<0?[...slotK(i),1.13]:[362+k*80,355,.94]
}
function bedK(){
 const left=repeat(10,i=>{
  const [x,y]=slotK(i);
  return `<rect x="${x-48}" y="${y-48}" width="96" height="96" rx="17" fill="#f7fffc" stroke="#78baba" stroke-width="3"/>`
 });
 return `<ellipse cx="556" cy="350" rx="545" ry="75" fill="#fbd58c" opacity=".45"/>
 <rect x="${aK<=10?280:25}" y="11" width="550" height="236" rx="33" fill="#278d96" stroke="#185772" stroke-width="5"/>${left}
 ${aK<=10?`<path d="M52 93q39-28 75 0t72 0M73 129q36-28 74 0M898 125q34-26 76 0t76 0M930 165q34-28 82 0" fill="none" stroke-linecap="round" stroke="#fff" stroke-width="10"/>`:`<rect x="626" y="11" width="459" height="236" rx="89" fill="#fff2cd" stroke="#fffcf1" stroke-width="7"/>
 ${repeat(14,i=>`<circle cx="${658+(i*97)%390}" cy="${29+i*53%193}" r="${4+i%3*2}" fill="#ffd397" opacity=".53"/>`)}
 <path d="M587 111q11-8 21 0M587 123q11-8 21 0" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="6"/>`}
 <rect x="179" y="297" width="900" height="111" rx="42" fill="#bb7043" stroke="#803e35" stroke-width="5"/>
 <rect x="192" y="309" width="873" height="87" rx="34" fill="#f4c277"/>
 ${otterK(101,323,.94)}
 <text x="257" y="363" font-size="32" text-anchor="middle" style="fill:#71341d">拿走</text>
 ${repeat(bK,j=>`<ellipse cx="${362+j*80}" cy="355" rx="33" ry="33" fill="#c28447" stroke="#fff1ae" stroke-width="4" stroke-dasharray="6 5"/>`)}`
}
function pieceK(i,where){
 const [x,y,z]=onMatK(i,where);
 return `<g class="conchK" data-object="${i}" transform="translate(${x} ${y}) scale(${z})">${shellK(0,0,1,i>=10)}</g>`
}
function ghostsK(){
 return takenK.map(i=>{
  const [x,y]=slotK(i);
  return group(x,y,1,`<g opacity=".17">${shellK(0,0,1.13,i>=10)}</g><path d="M-21-21L21 21M21-21L-21 21" stroke="#88657b" stroke-width="7" stroke-linecap="round" opacity=".7"/>`)
 }).join('')
}
function touchesK(){
 if(state.solved||state.challenge&&taskK.l===2)return '';
 const touch=(i,x,y,r)=>`<rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" rx="18" fill="transparent" class="drag touchK" data-shell="${i}" tabindex="0" role="button" aria-label="${takenK.includes(i)?'放回':'拿走'}貝殼 ${i+1}"/>`;
 return repeat(aK,i=>touch(i,...slotK(i),47))+takenK.map((i,j)=>touch(i,362+80*j,355,39)).join('')
}
function equationK(){
 const quiz=state.challenge;
 const num=(n,i)=>btn('editK',n+icon('pencil',20),'btn numK',i,i?'拿走多少':'原有多少');
 const hole=`<b class="holeK">?</b>`;
 const a=quiz?`<b>${aK}</b>`:num(aK,0);
 const b=quiz?(taskK.l===2&&!answerK?hole:`<b>${bK}</b>`):num(bK,1);
 const v=aK-bK;
 const answer=quiz?(taskK.l===2||answerK?`<b>${v}</b>`:hole):btn('showK',(answerK?v:'?')+icon(answerK?'eyeoff':'eye',23),'btn yellow numK',0,'顯示或隱藏答案');
 return `<div class="row exprK">${a}<span>−</span>${b}<span>＝</span>${answer}</div>`
}
function optionsK(){
 if(state.challenge)return `<div class="row picksK">${taskK.options.map(n=>btn('guessK',n,'btn yellow',n)).join('')}</div>`;
 const fast=(n,title)=>btn('takeK',title,'btn',n,'',`aria-pressed="${methodK===n}"`);
 return `<div class="row methodsK">${btn('takeK',imageLabel('undo','放回'),'btn',0)}${aK>10?fast(1,'先拿散的'):''}
 ${fast(2,'從十格拿')}${btn('randomK',icon('dice'),'round',0,'換題')}</div>`
}
function displayK(){
 const board=bedK()+ghostsK()+repeat(aK,i=>pieceK(i,takenK))+touchesK();
 stage.innerHTML=`<section class="coveK">${equationK()}<div class="beachK">${svg('0 0 1110 427',board,'boardK','十格框、散放的貝殼和拿走的貝殼')}</div>${optionsK()}</section>`
}
function motionK(before){
 stopAnimation();displayK();
 if(reduce())return;
 const moving=$$('.conchK').map((el,i)=>{
  const a=onMatK(i,before),b=onMatK(i,takenK);
  if(a[0]===b[0]&&a[1]===b[1])return;
  const j=takenK.includes(i)?takenK.indexOf(i):before.indexOf(i);
  el.setAttribute('transform',`translate(${a[0]} ${a[1]}) scale(${a[2]})`);
  return {el,a,b,j}
 }).filter(Boolean);
 if(!moving.length)return;
 tween(1030,t=>{
  for(const {el,a,b,j} of moving){
   const k=clamp(2*t-j/9,0,1),q=k*k*(3-2*k);
   const [x,y,z]=a.map((v,h)=>v+(b[h]-v)*q);
   el.setAttribute('transform',`translate(${x} ${y-27*Math.sin(Math.PI*q)}) scale(${z})`)
  }
 },null,t=>t)
}
function changeK(i,putBack){
 if(putBack!==takenK.includes(i))return;
 if(putBack)takenK=takenK.filter(v=>v!==i);
 else if(takenK.length<bK)takenK.push(i);
 else return;
 methodK=0;answerK=false;
 stopAnimation();displayK()
}
function startK(el,e){
 const first=+el.dataset.shell,back=takenK.includes(first);
 const seen=new Set([first]);
 let active=false;
 function sweep(ev){
  if(!active){
   if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<7)return;
   active=true;changeK(first,back)
  }
  const t=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-shell]');
  if(!t)return;
  const i=+t.dataset.shell;
  if(seen.has(i))return;
  seen.add(i);changeK(i,back)
 }
 return {move:sweep,end(ev){if(active)sweep(ev);else changeK(first,back)}}
}
function finishK(){
 const old=takenK;
 if(old.length!==bK){
  const list=[...old,...selectionsK(aK,bK,true).filter(i=>!old.includes(i))];
  takenK=list.slice(0,bK)
 }
 answerK=true;motionK(old)
}
run({
 init(){
  drag('.touchK',startK);
  stage.addEventListener('keydown',e=>{
   if(!e.target.matches('.touchK')||![' ','Enter'].includes(e.key))return;
   e.preventDefault();
   const i=+e.target.dataset.shell;changeK(i,takenK.includes(i));$(`[data-shell="${i}"]`)?.focus({preventScroll:true})
  })
 },
 newRound(l,c){taskK=c?fresh(()=>taskMakerK(l),taskK):{a:13,b:8,l:-1}},
 reset(){setK(taskK.a,taskK.b,taskK.l===2?(taskK.loose?1:2):0)},
 draw:displayK,
 prompt:()=>taskK.l===2?'水獺拿走了多少個貝殼？':'還剩多少個貝殼？',
 action(k,n){
  if(state.challenge){
   if(k!=='guessK'||state.solved)return;
   const ok=n===taskK.solution;
   feedback(ok,ok?`拿走 ${bK} 個，還剩 ${aK-bK} 個。`:taskK.l===2?'數一數下面的貝殼。':takenK.length===bK?'只數上面剩下的貝殼。':'點上面的貝殼，放滿下面的空位。');
   if(ok)finishK();
   return
  }
  if(k==='showK'){
   if(answerK){answerK=false;displayK()}else finishK();
   return
  }
  if(k==='editK'){
   integerPad(n?'拿走多少？':'原有多少？',n?bK:aK,n?lowK(aK):1,n?highK(aK):18,v=>{setK(n?aK:v,n?v:bK);displayK()});return
  }
  if(k==='takeK'){
   const before=takenK;
   setK(aK,bK,n);
   motionK(before);return
  }
  if(k==='randomK'){
   const q=fresh(()=>{const {a,b}=taskMakerK(rand(0,1));return {a,b}},{a:aK,b:bK});
   setK(q.a,q.b);displayK()
  }
 },
 solution(){
  const hint=aK>10?`十格拿走 ${bK} 個，餘下 ${10-bK} 個，還有散放的 ${aK-10} 個。`:`原有 ${aK} 個，拿走 ${bK} 個，剩下 ${aK-bK} 個。`;
  return `<div class="math">${aK} − ${bK} ＝ ${aK-bK}</div><p>${taskK.l===2?'把拿走的貝殼數一次，一共有 '+bK+' 個。':hint}</p>`
 }
})
