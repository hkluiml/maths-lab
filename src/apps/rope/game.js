const scaleZ=70,yZ=338;
const minZ=l=>Math.ceil(2*l/Math.PI);
function shapeZ(l,c){
 const span=l*scaleZ,gap=c*scaleZ,x=600-span/2;
 if(c>=l-1e-8)return {span,gap:span,x,curve:0,r:0,rise:0};
 // The arc is l cm long. Solve sin(u) / u = c / l for its half-angle.
 let low=0,high=Math.PI/2;
 for(let j=0;j<44;j++){
  const mid=(low+high)/2;
  if(Math.sin(mid)/mid>gap/span)low=mid;else high=mid
 }
 const curve=(low+high)/2,r=span/(2*curve);
 return {span,gap,x,curve,r,rise:r*(1-Math.cos(curve))}
}
function bendPointZ(q,t,offset=0){
 const a=(2*t-1)*q.curve;
 if(!q.curve)return [q.x+t*q.span,yZ-offset];
 return [q.x+q.gap/2+(q.r+offset)*Math.sin(a),yZ+q.r*Math.cos(q.curve)-(q.r+offset)*Math.cos(a)]
}
function bendLineZ(q,lo=0,hi=1){
 const a=bendPointZ(q,lo),b=bendPointZ(q,hi);
 return 'M'+a.join(' ')+(q.curve?'A'+q.r+' '+q.r+' 0 0 1 ':'L')+b.join(' ')
}
function toGapZ(l,rise){
 let a=minZ(l),b=l;
 for(let j=0;j<18;j++){
  const mid=(a+b)/2;
  if(shapeZ(l,mid).rise>rise)a=mid;else b=mid
 }
 return (a+b)/2
}
function taskMakerZ(l){
 const total=rand(7,12),gap=rand(minZ(total),total-1);
 const askingGap=l===1||l===2&&!!rand(0,1);
 const answer=l===2?+askingGap:askingGap?gap:total;
 const options=l===2?[-1,0,1]:shuffled([total,gap,pick([total+1,gap-1])]);
 return {l,total,gap,answer,options,askingGap}
}
let taskZ,lengthZ,gapZ,rememberZ,tapeZ,rulerZ,openZ;
function setZ(length,gap){
 lengthZ=length;gapZ=gap;rememberZ=gap;openZ=[false,false]
}
function loadZ(){
 setZ(taskZ.total,taskZ.gap);
 tapeZ=!state.challenge||taskZ.l===0;
 rulerZ=!state.challenge||taskZ.l===1
}
function printZ(x,y,n,w=46){
 return `<rect x="${x-w/2}" y="${y-21}" width="${w}" height="42" rx="16" fill="#fffdf1"/><text x="${x}" y="${y+11}" font-size="31" text-anchor="middle" style="fill:#9e3443">${n}</text>`
}
function flexibleZ(q){
 const n=lengthZ;
 const rope=`<path d="${bendLineZ(q)}" stroke="#9e2839" stroke-width="40" fill="none" stroke-linecap="round"/>
 <path d="${bendLineZ(q)}" stroke="#fa6b66" stroke-width="31" fill="none" stroke-linecap="round"/>`;
 if(!tapeZ)return rope+`<path d="${bendLineZ(q)}" stroke="#ffd8a4" stroke-width="13" stroke-linecap="round" stroke-dasharray="4 18" fill="none"/>`;
 return rope+repeat(n,i=>`<path d="${bendLineZ(q,i/n,(i+1)/n)}" stroke="${i%2?'#ffbb46':'#fff19c'}" stroke-width="29" fill="none"/>`)+repeat(n+1,i=>{
  const [x,y]=bendPointZ(q,i/n,44);
  return `<path stroke="#91343c" stroke-width="4" d="M${bendPointZ(q,i/n,-15).join(' ')}L${bendPointZ(q,i/n,17).join(' ')}"/>
  ${i>0&&i<n?printZ(x,Math.min(y,yZ-53),i):''}`
 })
}
function straightZ(q){
 const n=lengthZ;
 return `<rect x="${q.x-20}" y="${yZ+38}" width="${q.span+99}" height="88" rx="14" fill="#e5fcff" stroke="#245d7b" stroke-width="5"/>
 <rect x="${q.x}" y="${yZ+41}" width="${q.gap}" height="25" fill="#6ad1ed"/>
 ${repeat(n+1,j=>{
  const k=q.x+j*scaleZ;
  return `<path d="M${k} ${yZ+38}v31" stroke="#105d79" stroke-width="4"/>
   <text x="${k}" y="${yZ+110}" font-size="34" text-anchor="middle" style="fill:#0d4766">${j}</text>`
 })}
 <text x="${q.x+q.span+45}" y="${yZ+108}" text-anchor="middle" font-size="28" style="fill:#0d4766">cm</text>
 ${[q.x,q.x+q.gap].map(x=>`<path d="M${x} ${yZ}v43" stroke="#133957" stroke-width="5" stroke-dasharray="6 6"/>`).join('')}`
}
function pictureZ(c){
 const q=shapeZ(lengthZ,c),to=q.x+q.gap;
 const movable=!state.challenge;
 return `${cloud(74,86,1.03)}${cloud(1130,52,1.22)}
 <path d="M0 294Q94 238 212 285T484 302Q700 280 811 316Q954 219 1200 299V393Q874 371 603 391T0 380Z" fill="#9dd975" opacity=".74"/>
 <path d="M${q.x-42} ${yZ+12}l42-12 M${to+42} ${yZ+12}l-42-12" stroke="#723e34" stroke-width="19" stroke-linecap="round"/>
 <path d="M${q.x-42} ${yZ+12}l42-12 M${to+42} ${yZ+12}l-42-12" stroke="#ffb966" stroke-width="12" stroke-linecap="round"/>
 ${squirrelZ(q.x-86,yZ-12,.82)}${squirrelZ(to+86,yZ-12,.82,-1)}
 ${rulerZ?straightZ(q):''}
 ${flexibleZ(q)}
 ${[q.x,to].map((x,i)=>`<circle cx="${x}" cy="${yZ}" r="26" fill="${i?'#ffe655':'#fff5d6'}" stroke="#843b37" stroke-width="5"/>${tapeZ?`<text x="${x}" y="${yZ+10}" font-size="29" text-anchor="middle" style="fill:#90323e">${i?lengthZ:0}</text>`:`<circle cx="${x}" cy="${yZ}" r="6.6" fill="#433543"/>`}`).join('')}
 ${movable?`<g class="drag bendZ" data-handle="arc" tabindex="0" role="slider" aria-label="繩的彎曲程度" aria-valuemin="0" aria-valuemax="${lengthZ-minZ(lengthZ)}" aria-valuenow="${lengthZ-Math.round(c)}">
 <path d="${bendLineZ(q,.32,.68)}" stroke-width="84" fill="none" stroke="transparent"/>
 <ellipse cx="${q.x+q.gap/2}" cy="${yZ-q.rise}" rx="63" ry="43" fill="transparent"/></g>
 <g class="drag endZ" data-handle="end" tabindex="0" role="slider" aria-label="移動右端" aria-valuemin="${minZ(lengthZ)}" aria-valuemax="${lengthZ}" aria-valuenow="${Math.round(c)}">
 <circle cx="${to}" cy="${yZ}" r="45" fill="transparent"/></g>`:''}`
}
function readingsZ(){
 return ['繩長','兩端相距'].map((s,i)=>btn('revealZ',`${s} <strong>${openZ[i]?(i?gapZ:lengthZ):'?'}</strong> cm${icon(openZ[i]?'eyeoff':'eye',22)}`,'btn measureZ',i)).join('')
}
function drawZ(){
 const q=taskZ,c=state.challenge,change=gapZ===lengthZ;
 const top=c?`<strong class="askZ">${q.l===2?(q.askingGap?'兩端的距離':'繩的長度')+'會怎樣改變？':q.l?'兩端相距多少厘米？':'繩長多少厘米？'}</strong>`:readingsZ();
 const press=(k,s,yes)=>btn(k,s,'btn',0,'',`aria-pressed="${yes}"`);
 const bottom=c?`<div class="row optionsZ">${q.options.map(n=>btn('chooseZ',q.l===2?['變短','不變','變長'][n+1]:n+' cm','btn yellow',n)).join('')}</div>`:
 `<div class="row togglesZ">${press('tapeZ','軟尺',tapeZ)}${press('rulerZ','直尺',rulerZ)}
 ${btn('stretchZ',imageLabel('expand',change?'彎回':'拉直'),'btn yellow')}
 ${btn('ropeZ',imageLabel('swap','換繩'),'btn')}</div>`;
 stage.innerHTML=`<section class="woodZ"><div class="row readingsZ">${top}</div><div class="fieldZ">${svg('0 0 1200 490',pictureZ(gapZ),'sceneZ','量度繩長和兩端的距離')}</div>${bottom}</section>`
}
function animateZ(gap){
 const from=gapZ;
 stopAnimation();
 if(gap<lengthZ)rememberZ=gap;
 gapZ=gap;
 drawZ();
 const node=$('.sceneZ');
 node.innerHTML=pictureZ(from);
 if(openZ[1])$$('.measureZ strong')[1].textContent='…';
 tween(735,t=>node.innerHTML=pictureZ(from+t*(gap-from)),()=>{if(openZ[1])$$('.measureZ strong')[1].textContent=gapZ})
}
function pullZ(el,e){
 if(state.challenge)return;
 stopAnimation();
 const scene=$('.sceneZ'),origin=pointAt(scene,e),old=gapZ,rise=shapeZ(lengthZ,old).rise;
 const vertical=el.dataset.handle==='arc';
 function move(ev,end=false){
  const {x,y}=pointAt(scene,ev);
  const next=vertical?toGapZ(lengthZ,rise+origin.y-y):old+(x-origin.x)/scaleZ;
  const c=clamp(next,minZ(lengthZ),lengthZ);
  if(end){
   gapZ=Math.round(c);
   if(gapZ<lengthZ)rememberZ=gapZ;
   drawZ()
  }else{
   if(openZ[1])$$('.measureZ strong')[1].textContent='…';
   scene.innerHTML=pictureZ(c)
  }
 }
 return {move,end(ev){move(ev,true)},cancel:drawZ}
}
function whyZ(){
 const {total,gap,l,askingGap}=taskZ;
 if(l===2)return askingGap?`兩端從相距 ${gap} cm 變成 ${total} cm。`:`這條繩仍然長 ${total} cm。`;
 return l?'直尺量兩端之間的距離。':'軟尺沿着繩量，每格是 1 cm。'
}
run({
 init(){
  drag('[data-handle]',pullZ);
  stage.addEventListener('keydown',e=>{
   const target=e.target.dataset.handle;
   if(!target)return;
   const next={ArrowUp:gapZ-1,ArrowDown:gapZ+1,ArrowLeft:gapZ-1,ArrowRight:gapZ+1,Home:minZ(lengthZ),End:lengthZ}[e.key];
   if(next===undefined)return;
   e.preventDefault();
   stopAnimation();gapZ=clamp(next,minZ(lengthZ),lengthZ);if(gapZ<lengthZ)rememberZ=gapZ;
   drawZ();$(`[data-handle=${target}]`).focus({preventScroll:true})
  })
 },
 newRound(l,c){taskZ=c?fresh(()=>taskMakerZ(l),taskZ):{total:12,gap:8,l:-1}},
 reset:loadZ,draw:drawZ,
 prompt:()=>taskZ.l===2?'把同一條繩拉直。':taskZ.l===1?'看兩個端點。':'順着彎繩數。',
 action(k,n){
  if(state.challenge){
   if(k!=='chooseZ'||state.solved)return;
   const ok=n===taskZ.answer;
   feedback(ok,ok?whyZ():taskZ.l===2?'繩子沒有剪短，也沒有接長。':taskZ.l===1?'由 0 開始，看看右端對着哪條刻度。':'沿着繩子，從 0 開始數有多少格。');
   if(ok){
    tapeZ=rulerZ=true;
    if(taskZ.l===2)animateZ(lengthZ);else drawZ()
   }
   return
  }
  if(k==='stretchZ'){animateZ(gapZ===lengthZ?rememberZ:lengthZ);return}
  if(k==='ropeZ'){
   const l=fresh(()=>rand(6,12),lengthZ);
   setZ(l,rand(minZ(l),l-1))
  }
  if(k==='tapeZ')tapeZ=!tapeZ;
  if(k==='rulerZ')rulerZ=!rulerZ;
  if(k==='revealZ')openZ[n]=!openZ[n];
  stopAnimation();drawZ()
 },
 solution(){
  const {l,gap,total}=taskZ;
  return `<div>繩長 ${total} cm</div><div>兩端原本相距 ${gap} cm</div><p>${whyZ()}</p>`
 }
})
