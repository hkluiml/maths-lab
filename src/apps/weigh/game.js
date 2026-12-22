function massW(xs){return xs.reduce((sum,p)=>sum+p.g,0)}
function unitW(g,k){
 const whole=Math.floor(g/1000),part=g%1000;
 return k&&whole?whole+' kg'+(part?' '+part+' g':''):g+' g'
}
const packetW=(id=6,g=waresW[id][1])=>({id,g});
const relationW=d=>['右邊重','一樣重','左邊重'][d+1];
const slopeW=(a,b)=>a===b?0:Math.sign(b-a)*(4+6*Math.min(1,Math.abs(a-b)/400));
function questionW(l){
 if(l===2){
  const a=rand(6,44)*20,b=pick([a,a+20,a+100,a-20,a-100,rand(6,48)*20]);
  return {l,a,b,answer:Math.sign(a-b),choices:[1,0,-1]}
 }
 const a=l===0?rand(1,49)*20:rand(51,99)*20;
 const values=shuffled([...new Set([a-20,a+20,a-100,a+100,a-200,a+200].filter(v=>v>=0&&v<=2000))]);
 return {l,a,b:0,answer:a,choices:shuffled([a,...values.slice(0,2)])}
}
let taskW,bagsW,scaleW,sideW,labelsW,formatW;
function restoreW(){
 const {l,a,b}=taskW;
 bagsW=state.challenge?[[packetW(6,a)],[packetW(6,b)]]:[[packetW(0),packetW(4)],[]];
 scaleW=l===2;sideW=scaleW?1:0;labelsW=!state.challenge;formatW=l===1?1:0
}
function instrumentW(){
 const a=massW(bagsW[0]),b=massW(bagsW[1]);
 return scaleW?slopeW(a,b):a/2000*270-135
}
function stacksW(list,width,h){
 if(!list.length)return '';
 const blocks=list.filter(p=>p.id===5).length;
 const n=list.length-blocks,ncols=Math.ceil(blocks/3);
 const z=Math.min(1,h/104,width/Math.max(1,n*104+ncols*42));
 const left=-(n*104+ncols*42)/2;
 let count=0,u=0;
 return group(0,0,z,list.map((p,i)=>{
  const block=p.id===5,j=block?count++:u++;
  const x=left+(block?n*104+19+Math.floor(j/3)*42:52+j*104);
  const y=block?-(j%3)*31:0;
  return `<g data-item="${i}">${goodW(x,y,block ? .46 : 1,p.id)}</g>`
 }).join(''))
}
function targetW(w,h,i){
 return state.challenge?'':`<rect class="drag trayW" data-tray="${i}" tabindex="0" role="button" aria-label="${scaleW?i?'右盤':'左盤':'秤盤'}" x="${-w/2}" y="${-h}" width="${w}" height="${h+28}" rx="27" fill="transparent"/>`
}
function machineW(){
 const g=massW(bagsW[0]);
 return svg('0 0 550 540',`<ellipse cx="275" cy="515" rx="229" ry="20" fill="#7b3c3726"/>
 <path d="M168 427L122 495Q114 513 139 513H411Q435 513 429 495L384 427" fill="#ca4644" stroke="#682d3d" stroke-width="6"/>
 <rect x="210" y="125" width="130" height="97" rx="20" fill="#a8c5ce" stroke="#445975" stroke-width="6"/>
 ${group(275,335,1,dialW(g))}
 ${group(275,106,1,`<path fill="#ebfffe" stroke="#496177" stroke-width="6" d="M-212 0L-182 30Q-174 37-152 37H152Q174 37 182 30L212 0Z"/>
 ${stacksW(bagsW[0],366,103)}
 <rect x="-220" y="-4" width="440" height="14" rx="7" stroke="#496177" stroke-width="5" fill="#b2cfd8"/>${targetW(440,106,0)}`)}`,'marketDialW','指針磅，最小一格 20 克')
}
function armPtW(deg,i){
 const t=deg*Math.PI/180,x=(i?1:-1)*296;
 return [540+x*Math.cos(t),112+x*Math.sin(t)]
}
function beamW(){
 const deg=instrumentW();
 const pans=bagsW.map((list,i)=>{
  const [x,y]=armPtW(deg,i),col=i===sideW&&!state.challenge?'#c45717':'#21516a';
  const label=labelsW?unitW(massW(list),formatW):scaleW&&state.challenge?(i?'右':'左'):'';
  return group(x,y,1,`<path d="M-162 180L0 0L162 180" stroke="#496067" stroke-width="5" fill="none"/>
   <circle r="11" fill="#fff1a2" stroke="#633949" stroke-width="6"/>
   ${group(0,178,1,stacksW(list,285,109))}
   <path fill="${i===sideW&&!state.challenge?'#ffbc49':'#51c0ab'}" stroke="${col}" stroke-width="6" d="M-188 179H188Q179 213 127 216H-127Q-179 213-188 179Z"/>
   ${label?`<rect x="-109" y="224" width="218" height="47" rx="20" fill="white"/>
   <text text-anchor="middle" font-size="30" y="258">${label}</text>`:''}
   ${group(0,180,1,targetW(386,151,i))}`).replace('<g ',`<g class="hangerW" data-pan="${i}" `)
 }).join('');
 return svg('0 0 1080 448',`<ellipse cx="540" cy="381" rx="159" ry="16" fill="#8f422c37"/>
 <path d="M528 108H552L600 357H480Z" fill="#ffd471" stroke="#793d32" stroke-width="6"/>
 <rect x="426" y="350" width="228" height="34" rx="16" fill="#dd7152" stroke="#78384a" stroke-width="5"/>
 <g class="armW" transform="rotate(${deg} 540 112)">
 <rect x="230" y="97" width="620" height="29" rx="14" stroke="#295169" stroke-width="6" fill="#3d978c"/>
 <path d="M540 17L528 100H552L540 17Z" fill="#ce3b41" stroke="#773340" stroke-width="4"/></g>
 <circle cx="540" cy="112" r="27" fill="#fff3b6" stroke="#883843" stroke-width="6"/>
 <path d="M516 9Q540 5 564 9M540 0V15" stroke="#4b3c58" stroke-width="6" fill="none"/>
 ${face(540,283,1.32)}${pans}`,'balanceW','比較兩邊的重量')
}
function shelfW(){
 return `<div class="shelfW">${waresW.map(([name,g],i)=>`<button class="goodW ${i===6?'':'drag'}" ${i===6?'data-act="parcelW"':`data-good="${i}"`} aria-label="${i===6?'自訂重量':name}">
 ${svg('0 0 118 107',goodW(59,101,1,i),'pieceW')}
 <span>${i===6?icon('pencil',20)+'包裹':name}</span></button>`).join('')}</div>`
}
function switchesW(){
 return `<div class="row topW">${segment('scaleW',['指針磅','天平'],+scaleW,'量度工具')}${segment('formatW',['g','kg 和 g'],formatW,'單位')}
 ${scaleW?segment('sideW',['左盤','右盤'],sideW,'放置貨物'):''}
 ${btn('undoW',icon('undo'),'round',0,'取走最後一件',!bagsW[sideW].length?'disabled':'')}
 ${btn('clearW',icon('clear'),'round',0,'清空秤盤',!bagsW[sideW].length?'disabled':'')}
 ${scaleW?btn('showW',icon(labelsW?'eyeoff':'eye'),'round',0,'顯示重量'):''}</div>`
}
function displayW(){
 const {l,choices}=taskW;
 const g=massW(bagsW[0]);
 const challenge=state.challenge;
 const readout=btn('showW',(labelsW?unitW(g,formatW):'？')+icon(labelsW?'eyeoff':'eye'),'btn sumW',0,'顯示或隱藏重量');
 const answers=challenge?`<div class="answersW">${choices.map(x=>btn('guessW',l===2?relationW(x):unitW(x,formatW),'btn yellow',x)).join('')}</div>`:'';
 const section=scaleW?beamW():machineW();
 stage.innerHTML=`<section class="stallW ${scaleW?'twinW':'singleW'}">
 ${challenge?'':switchesW()}
 <div class="mainW">
 <div class="deviceW">${section}</div>
 <div class="stockW">${challenge?`${state.solved&&!scaleW?`<b class="sumW">${unitW(g,formatW)}</b>`:''}${answers}`:(scaleW?'':readout)+shelfW()}</div>
 </div></section>`
}
function repaintW(from){
 displayW();
 const to=instrumentW();
 if(from===to||reduce())return;
 const arm=$('.armW'),needle=$('.needleW'),trays=$$('.hangerW');
 tween(440,t=>{
  const deg=from+(to-from)*t;
  if(arm){
   arm.setAttribute('transform',`rotate(${deg} 540 112)`);
   trays.forEach((el,i)=>el.setAttribute('transform',`translate(${armPtW(deg,i).join(' ')})`))
  }else needle.setAttribute('transform',`rotate(${deg})`)
 })
}
function fitsW(list,v){
 return massW(list)+v.g<=2000&&(v.id===5||list.filter(p=>p.id!==5).length<5)
}
function putW(v,index=sideW,origin,indexOf){
 if(!fitsW(bagsW[index],v)){toast('每盤最多 2 kg，貨物最多 5 件。');return}
 const from=instrumentW();sideW=index;
 if(origin!==undefined)bagsW[origin].splice(indexOf,1);
 bagsW[index].push(v);repaintW(from)
}
function removeW(index,j){
 const from=instrumentW();
 if(bagsW[index].length)bagsW[index].splice(j,1);
 sideW=index;repaintW(from)
}
function pickupW(el,e){
 if(state.challenge)return;
 const stock=el.hasAttribute('data-good'),origin=stock?undefined:+el.dataset.tray;
 let j=-1,ghost;
 if(!stock){
  const item=document.elementsFromPoint(e.clientX,e.clientY).map(a=>a.closest('[data-item]')).find(Boolean);
  if(item)j=+item.dataset.item
 }
 const v=stock?packetW(+el.dataset.good):bagsW[origin][j];
 function clear(){ghost?.remove();$$('.dropW').forEach(p=>p.classList.remove('dropW'))}
 function target(ev){return document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-tray]')}
 return {
  move(ev){
   if(!v||!ghost&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<9)return;
   if(!ghost){
    ghost=document.createElement('div');ghost.className='ghostW';
    ghost.innerHTML=svg('0 0 120 115',goodW(60,106,1,v.id));stage.append(ghost)
   }
   ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';
   $$('.dropW').forEach(p=>p.classList.remove('dropW'));target(ev)?.classList.add('dropW')
  },
  end(ev){
   const pan=target(ev);clear();
   if(ghost&&v){
    if(pan){const dest=+pan.dataset.tray;if(origin!==dest)putW(v,dest,origin,j)}
    else if(!stock)removeW(origin,j)
   }else if(stock)putW(v);
   else if(j>=0)removeW(origin,j);
   else{sideW=origin;displayW()}
  },cancel:clear
 }
}
run({
 init(){
  drag('[data-good],[data-tray]',pickupW);
  stage.addEventListener('keydown',e=>{
   const el=e.target;
   if(!el.matches('[data-good],[data-tray]')||![' ','Enter'].includes(e.key))return;
   e.preventDefault();
   const key=el.hasAttribute('data-good')?'good':'tray',v=+el.dataset[key];
   if(key==='good')putW(packetW(v));else{sideW=v;displayW()}
   $(`[data-${key}="${v}"]`)?.focus({preventScroll:true})
  })
 },
 newRound(l,c){taskW=c?fresh(()=>questionW(l),taskW):{l:-1}},
 reset:restoreW,draw:displayW,
 prompt:()=>scaleW?'比較兩邊的重量。':formatW?'用公斤和克表示。':'包裹重多少克？',
 action(k,n){
  if(state.challenge){
   if(k!=='guessW'||state.solved)return;
   const ok=n===taskW.answer;
   feedback(ok,ok?scaleW?(n===0?'天平平衡，兩邊一樣重。':'較低的一邊較重。'):formatW?taskW.a+' g ＝ '+unitW(taskW.a,1):'每小格 20 g，合共 '+n+' g。':
    scaleW?'比較兩個秤盤的高度。':formatW?'1 kg 是 1000 g。每小格 20 g。':'200 g 分成 10 小格。');
   if(ok){labelsW=true;displayW()}
   return
  }
  const from=instrumentW();
  if(k==='scaleW'){scaleW=!!n;sideW=scaleW?1:0}
  if(k==='formatW')formatW=n;
  if(k==='sideW')sideW=n;
  if(k==='undoW'){removeW(sideW,-1);return}
  if(k==='clearW'){bagsW[sideW]=[];repaintW(from);return}
  if(k==='parcelW'){
   const remain=2000-massW(bagsW[sideW]);
   if(remain<20||!fitsW(bagsW[sideW],packetW(6,20))){toast('請先取走一些貨物。');return}
   integerPad('包裹重量（g）',Math.min(remain,1040),20,remain,v=>putW(packetW(6,v)),v=>v%20===0,'請輸入 20 的倍數，每小格是 20 g。');return
  }
  if(k==='showW')labelsW=!labelsW;
  displayW()
 },
 solution(){
  const {l,a,b,answer}=taskW;
  if(l===2)return `<div>${relationW(answer)}</div><p>左邊 ${a} g，右邊 ${b} g。</p>`;
  return `<div>${a} g${l===1?' ＝ '+unitW(a,1):''}</div><p>一小格是 20 g。由 ${Math.floor(a/200)*200} g 開始，再數 ${a%200/20} 小格。</p>`
 }
})
