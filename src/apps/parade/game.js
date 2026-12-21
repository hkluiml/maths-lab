const waysQ=['從左數','從右數'];
let qQ,nQ,rightQ,groupQ,rankQ,selectedQ,hiddenQ,labelsQ;
const positionQ=(n,right,k)=>right?n-k:k-1;
const placeQ=(n,right,i)=>right?n-i:i+1;
function markQ(n,right,k,group){
 const s=[];
 for(let i=0;i<n;i++)if(group?placeQ(n,right,i)<=k:placeQ(n,right,i)===k)s.push(i);
 return s
}
function rebasedQ(n,k,group){return group?k:n-k+1}
function layoutQ(n){
 const w=Math.min(139,1050/n);
 return {w,left:556-w*n/2,z:(w-7)/114}
}
function findQ(n,x){
 const {w,left}=layoutQ(n);
 return clamp(Math.floor((x-left)/w),0,n-1)
}
function requestQ(level){
 const n=level===0?rand(4,10):rand(7,20);
 const right=level===2?!!rand(0,1):level===1;
 const group=level===2&&!!rand(0,1);
 const k=rand(level===2?2:1,n);
 return {n,right,k,group,answer:markQ(n,right,k,group)}
}
function directionQ(right){
 return `<g transform="translate(556 84) scale(${right?-1:1} 1)">
 <path d="M-410 0H409M386-19L409 0 386 19" fill="none" stroke="#24527c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
 <circle cx="-410" r="13" fill="#ffce42" stroke="#24527c" stroke-width="6"/></g>`
}
function displayQ(){
 const {w,left,z}=layoutQ(nQ),test=state.challenge;
 const marked=test?[...selectedQ]:markQ(nQ,rightQ,rankQ,groupQ);
 const y=202;
 return repeat(nQ,i=>{
  const active=marked.includes(i),x=left+w*(i+.5);
  const k=placeQ(nQ,rightQ,i);
  const h=150*z+29;
  const highlight=`<g class="pickQ"><rect x="${x-w/2+2}" y="${y-h/2}" width="${w-4}" height="${h}" rx="${Math.min(w*.27,32)}" fill="#fff3a8" stroke="#d54164" stroke-width="5"/>
  <path d="M${x-11} ${y-h/2-12}h22l-11 11Z" stroke="#d54164" stroke-width="4" stroke-linejoin="round" fill="#d54164"/></g>`;
  return `<g class="marchQ drag" data-index="${i}" tabindex="0" role="button" aria-label="左起第 ${i+1} 隻" aria-pressed="${active}">
  ${highlight}${animalQ(i,x,y,z)}
  ${labelsQ?`<rect class="tagQ" x="${x-22}" y="315" rx="15" width="44" height="41" fill="#fffef6"/>
  <text x="${x}" y="345" text-anchor="middle" font-size="28" class="indexQ">${k}</text>`:''}
  <rect x="${x-w/2+.5}" width="${w-1}" y="99" height="258" fill="transparent"/></g>`
 })
}
function fairQ(){
 return svg('0 0 1112 365',`<defs>${grad('lawnQ','#a9ea77','#72ce83')}</defs>
 <rect width="1112" height="365" fill="#a6e6ff"/>
 ${cloud(141,96,1.8)}${cloud(940,65,1.45)}${cloud(696,129,1.35,'#f2fcff')}
 <path d="M0 213Q123 114 320 181Q553 70 793 171Q934 105 1112 197V365H0Z" fill="#63cd9e"/>
 <path d="M0 237Q249 190 569 217Q894 193 1112 227V365H0Z" fill="url(#lawnQ)"/>
 <path d="M0 300Q336 253 563 270Q890 245 1112 284V355Q456 316 0 363Z" fill="#ffe8a2"/>
 ${buntingQ(1112)}${directionQ(rightQ)}
 <g id="animalsQ">${displayQ()}</g>`,'avenueQ')
}
function wordQ(){
 return `${groupQ?'':'第'}<b>${hiddenQ?'？':rankQ}</b>隻`
}
function headQ(){
 if(state.challenge)return `<div class="row targetQ">${waysQ[+rightQ]}<span>${groupQ?'圈出':'找出'}</span><strong class="whichQ">${wordQ()}</strong></div>`;
 return `<div class="row boothQ">${segment('rightQ',waysQ,+rightQ,'從哪一邊起')}${segment('groupQ',['第幾隻','幾隻'],+groupQ,'表示方式')}
 <div class="row packQ">共 ${stepper('nQ',nQ,1,20,'小動物總數')} 隻</div></div>`
}
function feetQ(){
 if(state.challenge)return `<div class="row checkQ">${btn('wipeQ',imageLabel('clear','重選'),'btn')}${btn('check','核對','btn yellow',0,'',state.solved?'disabled':'')}</div>`;
 return `<div class="row signsQ">
 ${btn('rankQ',icon('minus',30),'round',-1,'往前數一隻',rankQ===1?'disabled':'')}
 ${btn('hideQ',wordQ()+icon(hiddenQ?'eye':'eyeoff',24),'whichQ',0,'遮起或揭開數字')}
 ${btn('rankQ',icon('plus',30),'round',1,'往後數一隻',rankQ===nQ?'disabled':'')}
 ${btn('labelsQ',imageLabel('grid','號碼牌'),'btn',0,'',`aria-pressed="${labelsQ}"`)}</div>`
}
function paradeQ(){
 stage.innerHTML=`<div class="festQ">${headQ()}
 <div class="fieldQ">${fairQ()}</div>
 <div class="row barQ">${feetQ()}</div></div>`;
 $('.avenueQ').removeAttribute('aria-hidden');
 if(state.solved)$$('.checkQ button').forEach(el=>el.disabled=true)
}
function chooseQ(i,add){
 if(state.solved)return;
 if(state.challenge){
  clearResult();
  if(groupQ){
   if(add)selectedQ.add(i);else selectedQ.delete(i)
  }else selectedQ=new Set([i])
 }else rankQ=placeQ(nQ,rightQ,i);
 const marked=state.challenge?selectedQ:new Set(markQ(nQ,rightQ,rankQ,groupQ));
 $$('.marchQ').forEach((el,index)=>el.setAttribute('aria-pressed',marked.has(index)));
 if(!state.challenge) $('.barQ').innerHTML=feetQ()
}
function checkQ(){
 if(state.solved)return;
 const correct=selectedQ.size===qQ.answer.length&&qQ.answer.every(n=>selectedQ.has(n));
 const hint=groupQ&&selectedQ.size!==rankQ?'這裏要圈出一組，看看總共有幾隻。':`找到箭嘴的起點，${waysQ[+rightQ]}。`;
 const detail=groupQ?'一共有 '+rankQ+' 隻。':'第 '+rankQ+' 隻，只有這一隻。';
 feedback(correct,correct?detail:hint);
 if(correct){labelsQ=true;paradeQ()}
}
run({
 init(){
  drag('.marchQ',(el,e)=>{
   if(state.solved)return;
   const svg=$('.avenueQ'),origin=rankQ,saved=new Set(selectedQ);
   let prev=+el.dataset.index;
   const add=!selectedQ.has(prev);
   chooseQ(prev,add);
   const move=ev=>{
    const i=findQ(nQ,pointAt(svg,ev).x);
    if(i===prev)return;
    if(groupQ&&state.challenge)for(let t=Math.min(i,prev);t<=Math.max(i,prev);t++){
     if(add)selectedQ.add(t);else selectedQ.delete(t)
    }
    chooseQ(i,add);prev=i
   };
   return {move,end:move,cancel(){rankQ=origin;selectedQ=saved;paradeQ()}}
  });
  stage.addEventListener('keydown',e=>{
   if(!e.target.matches('.marchQ')||!['Enter',' '].includes(e.key))return;
   e.preventDefault();
   const i=+e.target.dataset.index;
   chooseQ(i,!selectedQ.has(i));$$('.marchQ')[i].focus()
  })
 },
 newRound(l,c){qQ=c?fresh(()=>requestQ(l),qQ):{n:8,k:3,right:false,group:false}},
 reset(){
  nQ=qQ.n;rankQ=qQ.k;rightQ=qQ.right;groupQ=qQ.group;hiddenQ=labelsQ=false;selectedQ=new Set()
 },
 draw:paradeQ,
 prompt:()=>groupQ?'從箭嘴的起點掃過一組動物。':'點選一隻動物。',
 action(k,n){
  if(state.solved)return;
  if(k==='rightQ'&&rightQ!==!!n){rightQ=!!n;rankQ=rebasedQ(nQ,rankQ,groupQ)}
  if(k==='nQ'){nQ=clamp(nQ+n,1,20);rankQ=Math.min(rankQ,nQ)}
  if(k==='rankQ')rankQ=clamp(rankQ+n,1,nQ);
  if(k==='groupQ')groupQ=!!n;
  if(k==='hideQ')hiddenQ=!hiddenQ;
  if(k==='labelsQ')labelsQ=!labelsQ;
  if(k==='wipeQ'){clearResult();selectedQ.clear()}
  if(k==='check'){checkQ();return}
  paradeQ()
 },
 solution(){
  const {n,right,k,group,answer}=qQ;
  return `<p>${waysQ[+right]}，${group?'由第一隻開始，數到第 '+k+' 隻。':'只選第 '+k+' 隻。'}</p>`+
  svg('0 0 1080 280',directionQ(right)+repeat(n,i=>{
   const x=540+(i-(n-1)/2)*52;
   return `<circle cx="${x}" cy="160" r="23" fill="${answer.includes(i)?'#ed5476':'#d7dce7'}"/>
   <text x="${x}" y="235" font-size="38" text-anchor="middle">${placeQ(n,right,i)}</text>`
  }))
 }
})
