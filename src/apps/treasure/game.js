const originU={x:286,y:245},unitU=60,degreeU=Math.PI/180;
const mapColorsU=['#aa2549','#146148','#1457a1'];
const knobU={x:369,y:107};
function turnU(x,y,a){
 const r=a*degreeU;
 return {x:x*Math.cos(r)-y*Math.sin(r),y:x*Math.sin(r)+y*Math.cos(r)}
}
function goalU(o){
 const v=turnU(o.n*unitU,0,o.a);
 return {x:originU.x+v.x,y:originU.y+v.y}
}
function aimU(which,p){
 const dx=p.x-originU.x,dy=p.y-originU.y;
 const n=clamp(Math.round(Math.hypot(dx,dy)/unitU),2,8);
 const a=clamp(Math.round(Math.atan2(dy,dx)/degreeU),...(which===0?[-22,-13]:[14,24]));
 return {a,n}
}
function closestU(a){return (a%360+540)%360-180}
function limitU(x,y,a){
 const c=turnU(knobU.x,knobU.y,a);
 const vertices=[[-18,0],[498,0],[498,75],[-18,75]].map(p=>turnU(...p,a));
 vertices.push({x:c.x-36,y:c.y-36},{x:c.x+36,y:c.y+36});
 function edge(v,k,max){
  return clamp(v,5-Math.min(...vertices.map(p=>p[k])),max-5-Math.max(...vertices.map(p=>p[k])))
 }
 return {x:edge(x,'x',1080),y:edge(y,'y',560),a}
}
function matchU(r,goals){
 if(Math.hypot(r.x-originU.x,r.y-originU.y)>.05)return -1;
 return goals.findIndex(o=>Math.abs(closestU(r.a-o.a))<.05)
}
function snapU(r,target){
 const near=Math.hypot(r.x-originU.x,r.y-originU.y)<=31;
 const goal=target.find(o=>Math.abs(closestU(r.a-o.a))<4.5);
 const a=goal?goal.a:r.a;
 return limitU(near?originU.x:r.x,near?originU.y:r.y,a)
}
function prizeU(l){
 const b=rand(2,8),c=l===2&&rand(1,4)===1?b:rand(2,8);
 const goals=[{a:rand(-22,-14),n:b},{a:rand(15,24),n:c}];
 const x=l===2?b===c?2:+(b<c):goals[l].n;
 const options=l===2?[0,1,2]:shuffled([x,x-1,x+1]);
 return {goals,l,x,options}
}
let taskU,targetsU,rulerU,showU;
function zeroU(){
 targetsU=taskU.goals.map(o=>({...o}));showU=false;
 rulerU=taskU.l===0?{...originU,a:0}:{x:226,y:381,a:0}
}
function islandU(){
 return `<rect width="1080" height="560" rx="47" fill="#50bccf"/>
 ${repeat(23,i=>`<path d="M${24+i*97%1015} ${17+i*143%530}q13 10 26 0t26 0" stroke="#a0ebee" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
 <path d="M165 85Q195 18 347 43Q444 61 501 32Q654-10 828 39Q933 68 893 151Q872 206 958 243Q1066 295 988 394Q933 481 828 467Q757 456 679 497Q579 532 490 506Q395 477 316 503Q135 539 132 433Q134 362 68 299Q11 225 100 177Q134 167 165 85Z" stroke="#b8f6e1" stroke-width="16" fill="#fff0bc"/>
 <path d="M168 160Q202 58 336 83Q447 105 529 58Q598 31 651 63Q544 122 420 121Q270 108 168 160ZM872 246Q1014 296 929 392Q890 447 825 417Q918 343 872 246Z" fill="#f5d892"/>
 ${palmU(196,136,.85)}${palmU(139,147,.52)}${pirateU(76,451,.78)}${compassU(1005,84,.92)}
 ${repeat(30,i=>`<ellipse cx="${139+i*109%780}" cy="${66+i*37%371}" rx="4" ry="2" fill="#ddaf50" opacity=".4"/>`)}
 ${sparkle(950,432,12,'#fffdd7')}${sparkle(84,51,15)}${sparkle(848,503,13,'#fffdd7')}`
}
function meterU(){
 return `<g class="meterU" transform="translate(${rulerU.x} ${rulerU.y}) rotate(${rulerU.a})">
 <g class="bodyU drag" data-thing="move" tabindex="0" role="button" aria-label="移動直尺，按一下對好起點">
 <rect x="-18" y="5" width="516" height="75" rx="12" fill="#905122" opacity=".32"/>
 <rect x="-18" width="516" height="75" rx="12" fill="#ffe260" fill-opacity=".96" stroke="#9e5424" stroke-width="3.5"/>
 <path d="M-11 70H490" stroke="#ed9b2e" stroke-width="6" stroke-linecap="round"/>
 ${repeat(9,i=>`<path class="markU" d="M${unitU*i} 0v23" stroke="${i?'#713e1d':'#bc2538'}" stroke-width="${i?4:6}"/>
 <text x="${unitU*i}" y="58" text-anchor="middle" font-size="31" style="fill:${i?'#65371e':'#ad1932'}">${i}</text>`)}
 <text x="31" y="36" font-size="18" text-anchor="middle" style="fill:#784021">cm</text></g>
 <g transform="translate(${knobU.x} ${knobU.y})" class="rotU drag" data-thing="rotate" tabindex="0" role="button" aria-label="轉動直尺">
 <circle r="35" fill="#15729c" stroke="white" stroke-width="5"/><path d="M-17 4A18 18 0 1 1 6 18M-26-3L-17 8 -7-4" fill="none" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
 </g></g>`
}
function hidePinU(r,o){
 const p=goalU(o),delta=turnU(p.x-r.x,p.y-r.y,-r.a);
 return delta.x>=-48&&delta.x<535&&delta.y>-14&&delta.y<159
}
function markerU(p,i,below=false){
 const col=mapColorsU[i],tag='ABC'[i];
 const label=`<g transform="translate(${i?14:-36} ${below?60:i?-38:-28})"><circle r="23" fill="${col}" stroke="white" stroke-width="3"/><text font-size="30" y="11" text-anchor="middle" style="fill:white">${tag}</text></g>`;
 return `<g class="pinU drag" transform="translate(${p.x} ${p.y})" data-thing="${i}" tabindex="0" role="button" aria-label="${i?'把尺對準 '+tag:'把刻度 0 對準 A'}">
  <path d="M0 0L${below?'14 60':i?'14-38':'-36-28'}" stroke="${col}" stroke-width="5"/>
  ${label}<circle r="14" fill="${col}" stroke="white" stroke-width="3"/>
  <circle r="4" fill="white"/><circle r="31" fill="transparent"/>
 </g>`
}
function routesU(){
 const m=matchU(rulerU,targetsU);
 return targetsU.map((o,i)=>{
  const v=goalU(o);
  const picture=i? palmU(v.x+82,Math.min(v.y+70,494),.62):chestU(v.x+83,v.y-.5,.61);
  return picture+`<path d="M${originU.x} ${originU.y}L${v.x} ${v.y}" stroke="${mapColorsU[i+1]}" stroke-linecap="round" stroke-width="${i===m?6:4}" stroke-dasharray="${i===m?'none':'6 10'}" opacity="${i===m?1:.67}"/>`+(i===1&&m===0&&hidePinU(rulerU,o)?markerU(v,2,true):'')
 }).join('')
}
function frontU(){
 const m=matchU(rulerU,targetsU);
 const spans=m<0?'':group(originU.x,originU.y,1,repeat(targetsU[m].n,k=>`<path class="pieceU" d="M${unitU*k+2}-2h56" stroke="${k%2?'#fe7957':'#07857d'}" stroke-width="8"/>`),targetsU[m].a);
 return spans+markerU(originU,0)+targetsU.map((o,i)=>i===1&&m===0&&hidePinU(rulerU,o)?'':markerU(goalU(o),i+1)).join('')
}
function compareU(t){
 const b=t[0].n,c=t[1].n;
 return b===c?'一樣長':(b>c?'AB':'AC')+' 較長'
}
function footerU(){
 const answer=targetsU.map((o,i)=>btn('goU','A 到 '+(i?'C':'B')+(showU?'　'+o.n+' cm':''),'btn pinBtnU',i+1)).join('');
 const choose=taskU.options?.map((v,i)=>btn('pickU',taskU.l===2?['AB 較長','AC 較長','一樣長'][i]:v+' cm','btn '+(state.solved&&taskU.x===v?'primary':''),v)).join('')||'';
 return `<div class="row actionsU">
 ${btn('goU','對準 A','btn yellow',0)}
 ${state.challenge?choose:answer+btn('readU',icon(showU?'eyeoff':'eye')+(showU?compareU(targetsU):'看距離'),'btn primary')+btn('randomU',icon('dice'),'round','','換圖')}
 </div>`
}
function drawU(){
 const board=svg('0 0 1080 560',islandU()+`<g id="routesU">${routesU()}</g>${meterU()}<g id="frontU">${frontU()}</g>`,'oceanU','拖動尺身和藍色轉鈕量度 A 到 B 和 A 到 C 的距離');
 stage.innerHTML=`<div class="treasureU">${board}${footerU()}</div>`
}
function paintU(gone=false){
 const r=rulerU;
 $('.meterU').setAttribute('transform',`translate(${r.x} ${r.y}) rotate(${r.a})`);
 if(gone){
  $('#routesU').innerHTML=routesU();
  $('#frontU').innerHTML=frontU();
  $('.actionsU').outerHTML=footerU()
 }
}
function gotoU(i){
 stopAnimation();
 const prev=rulerU;
 let a=i?targetsU[i-1].a:prev.a;
 let to=limitU(originU.x,originU.y,a);
 if(Math.abs(to.x-originU.x)>.1||Math.abs(to.y-originU.y)>.1){a=0;to={...originU,a}}
 const delta=closestU(a-prev.a);
 $('.pieceU')?.parentNode.remove();
 tween(585,t=>{
  rulerU=limitU(prev.x+t*(to.x-prev.x),prev.y+t*(to.y-prev.y),prev.a+delta*t);
  paintU()
 },()=>{
  rulerU=to;paintU(true);
  if(!reduce())$$('.pieceU').forEach((el,j)=>el.animate([{opacity:0},{opacity:1}],{duration:160,delay:j*165,fill:'backwards'}))
 })
}
function tapU(key){
 if(key==='rotate')return gotoU(matchU(rulerU,targetsU)===0?2:1);
 gotoU(key==='move'?0:+key)
}
function gripU(el,e){
 stopAnimation();
 const svg=$('.oceanU'),start=pointAt(svg,e),prev={...rulerU};
 const key=el.dataset.thing,g=Number(key)-1,old=targetsU.map(o=>({...o}));
 let shifted=false;
 function move(ev){
  const p=pointAt(svg,ev),x=p.x-start.x,y=p.y-start.y;
  if(!shifted&&Math.hypot(x,y)<7)return;
  shifted=true;
  if(key==='rotate'){
   const angle=Math.atan2(p.y-prev.y,p.x-prev.x)-Math.atan2(start.y-prev.y,start.x-prev.x);
   rulerU=snapU({...prev,a:closestU(prev.a+angle/degreeU)},targetsU)
  }else if(key==='move'||key==='0'){
   rulerU=snapU({...prev,x:prev.x+x,y:prev.y+y},targetsU)
  }else if(!state.challenge){
   const pt=goalU(old[g]);
   targetsU[g]=aimU(g,{x:pt.x+x,y:pt.y+y});
   if(matchU(prev,old)===g)rulerU={...originU,a:targetsU[g].a}
  }
  paintU(true)
 }
 return {move,end(ev){
  move(ev);if(!shifted)tapU(key)
 },cancel(){rulerU=prev;targetsU=old;paintU(true)}}
}
function keyU(e){
 const key=e.target.dataset.thing;
 if(key===undefined)return;
 if(['Enter',' '].includes(e.key)){e.preventDefault();tapU(key);return}
 const h=({ArrowRight:1,ArrowLeft:-1})[e.key]||0,v=({ArrowDown:1,ArrowUp:-1})[e.key]||0;
 if(!h&&!v)return;
 e.preventDefault();stopAnimation();
 if(key==='rotate')rulerU=limitU(rulerU.x,rulerU.y,closestU(rulerU.a+(h+v)*1));
 else if(key==='move')rulerU=limitU(rulerU.x+5*h,rulerU.y+5*v,rulerU.a);
 else if(+key&&!state.challenge){
  const o=targetsU[+key-1];o.n=clamp(o.n+h,2,8);o.a=clamp(o.a+v,...(+key===1?[-22,-13]:[14,24]))
 }
 paintU(true);$('[data-thing="'+key+'"]')?.focus({preventScroll:true})
}
run({
 init(){drag('[data-thing]',gripU);stage.addEventListener('keydown',keyU)},
 newRound(l,c){
  taskU=c?fresh(()=>prizeU(l),taskU):{l:-1,goals:[{n:6,a:-21},{n:4,a:18}]}
 },
 reset:zeroU,draw:drawU,
 prompt:()=>taskU.l===2?'A 到 B 和 A 到 C，哪段較長？':'A 到 '+(taskU.l?'C':'B')+' 有多少厘米？',
 action(k,n){
  if(k==='goU')return gotoU(n);
  if(state.challenge){
   if(k!=='pickU'||state.solved)return;
   const {l,x}=taskU,ok=n===x;
   feedback(ok,ok?'A 到 B 長 '+targetsU[0].n+' cm，A 到 C 長 '+targetsU[1].n+' cm。':
   l===2?'分別點 B 和 C，比較對着的刻度。':matchU(rulerU,targetsU)!==l?'把 0 對準 A，轉到另一點。':'數一數兩點之間有多少格。');
   if(ok&&l<2)gotoU(l+1);return
  }
  if(k==='randomU'){
   stopAnimation();targetsU=fresh(()=>prizeU(1).goals,targetsU);showU=false;
   rulerU={x:226,y:381,a:0};drawU()
  }else if(k==='readU'){showU=!showU;$('.actionsU').outerHTML=footerU()}
 },
 solution(){
  const {goals:g,l}=taskU;
  return l===2?`A 到 B　${g[0].n} cm<br>A 到 C　${g[1].n} cm<div class="math">${compareU(g)}</div>`:
   `<div class="math">${g[l].n} cm</div><p>刻度 0 對準 A，${l?'C':'B'} 對着刻度 ${g[l].n}。</p>`
 }
})
