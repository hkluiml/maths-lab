const unitsV=['一拃','掌闊','指闊'],loV=[8,4,1],hiV=[25,12,3],sizesV=[15,7,2];
let lessonV,kindV,unitV,sizeV,placedV,rulerV,wishV,measuresV;
function scaleV(size,unit){
 const limit=Math.ceil(size/unit);
 // The same ribbon must retain its width as a different body reference is chosen.
 const extent=Math.max(...Array.from({length:25},(_,i)=>Math.ceil(size/(i+1))*(i+1)));
 const scale=Math.min(880/extent,18);
 return {limit,extent,scale,gap:unit*scale,width:size*scale,full:Math.floor(size/unit),left:size%unit}
}
function questV(l){
 const kind=pick([0,1]),unit=rand(loV[kind],hiV[kind]);
 let size=rand(Math.max(unit+1,12),60),options,answer,guess;
 if(l===1&&size%unit===0)size+=size===12?1:-1;
 if(l===0){
  // All three are possible estimates. Only one is nearest to the actual length.
  const error=pick([-2,-1,1,2]);
  answer=size+error;
  options=shuffled([answer,size-rand(5,10),size+rand(6,12)])
 }else if(l===1){
  answer=size%unit;
  const extra=shuffled(Array.from({length:unit},(_,i)=>i).filter(a=>a!==answer));
  options=shuffled([answer,...extra.slice(0,2)])
 }else{
  const delta=pick([-1,0,1])*rand(2,7);
  guess=size+delta;answer=Math.sign(delta);
  options=[-1,0,1]
 }
 return {l,kind,unit,size,options,answer,guess}
}
function referenceV(){
 const {scale,gap,width,limit,extent,full}=scaleV(sizeV,unitV),known=rulerV||state.solved;
 const start=105,end=start+width;
 const cap=placedV*gap;
 const reads=scale>=39?1:scale>=24?2:5;
 
 const drawTicks=repeat(extent+1,i=>{
  const long=i%reads===0;
  return `<path d="M${start+scale*i} 163v${long?29:17}" stroke="#695038" stroke-width="${long?3:1.8}"/>
  ${!long?'':`<text x="${start+scale*i}" y="225" font-size="28" text-anchor="middle">${i}</text>`}`
 });
 const tapes=repeat(placedV,i=>{
  const x=start+gap*i;
  return `<rect x="${x+1}" y="268" width="${gap-2}" height="48" rx="${Math.min(10,gap/5)}" fill="${['#62c8c9','#89dfc0'][i%2]}" stroke="#186465" stroke-width="2"/>
  ${gap>=44||(i+1)%5===0?`<text x="${x+gap/2}" y="302" font-size="28" text-anchor="middle">${i+1}</text>`:''}
  ${gap>=55&&i!==placedV-1?`<path d="M${x+gap} ${known?241:154}V260" stroke="#318486" stroke-width="3" stroke-dasharray="6 7"/>`:''}`
 });
 const q=placedV>0?(placedV-1)*gap:0;
 const note=state.challenge&&!known&&lessonV.l===1&&placedV===full;
 const label=known?`${sizeV} cm`:'';
 const hx=start+q;
 const hY=[415,436,454][kindV];
 const hMax=[176,110,53],hand=handV(kindV,0,0,Math.min(gap,hMax[kindV]));
 return svg('0 0 1060 517',`<rect width="1060" height="517" rx="25" fill="#fffbec"/>
 <defs><pattern id="dotsV" patternUnits="userSpaceOnUse" width="26" height="26"><circle cx="13" cy="13" r="2.6" fill="#eaae8b" opacity=".43"/></pattern></defs>
 <rect x="7" y="7" width="1046" height="503" rx="21" fill="url(#dotsV)"/>
 ${spoolV(52,82,.86)}
 <rect id="ribbonV" x="105" y="65" width="${width}" height="79" fill="#ef6388" stroke="#b02c5a" stroke-width="3" rx="5"/>
 <path d="M105 74H${end}M105 135H${end}" stroke="#ffeddb" stroke-width="4" stroke-dasharray="10 7"/>
 ${repeat(Math.floor(width/56),i=>group(133+i*56,104,1,`<path d="M0 16Q-25 0-16-11Q-9-19 0-9Q9-19 16-11Q25 0 0 16Z" fill="#ffd9bd"/>`))}
 ${known?`<g id="ticksV"><rect x="85" y="163" width="${extent*scale+40}" height="77" rx="9" fill="#ffdd76" stroke="#ca8123" stroke-width="3"/>
 ${drawTicks}<text x="48" y="209" font-size="27" text-anchor="middle">cm</text></g>`:''}
 ${tapes}
 <path d="M105 39V${known?162:264}" stroke="#996241" stroke-width="3" stroke-dasharray="8 8"/>
 <path id="endV" d="M${end} 40V${known?191:264}" stroke="#96385a" stroke-width="4" stroke-dasharray="9 6"/>
 ${known?`<rect x="${end-56}" y="9" width="112" height="47" rx="13" fill="#96385a"/><text id="measureV" x="${end}" y="44" font-size="30" text-anchor="middle" style="fill:#fff">${label}</text>
 <path d="M${end-9} 155h18l-9 13Z" fill="#96385a"/>`:''}
 ${note?`${repeat(sizeV-full*unitV+1,i=>`<path d="M${start+cap+i*scale} 219v25" stroke="#773a61" stroke-width="3"/>`)}<path d="M${start+cap} 243v9H${end}v-9" stroke-width="4" stroke="#953453" fill="none"/><text x="${(start+cap+end)/2}" y="201" font-size="39" text-anchor="middle" style="fill:#96385a">?</text>`:''}
 <g id="cursorV" data-count="${placedV}">
 <path d="M${hx} 328v49M${hx+gap} 328v49" stroke="#1f7970" stroke-width="3" fill="none" stroke-dasharray="6 5"/>
 ${group(hx,hY,1,`<g transform="scale(${gap/Math.min(gap,hMax[kindV])} 1)">${hand}</g>`)}
 </g>
 <text x="1015" y="485" style="fill:#754c4b" font-size="21" text-anchor="end">示意圖</text>`,'clothV'+(state.challenge?'':' drag'),'以永備尺估量布帶長度')
}
const movementV=(x,size,unit)=>{
 const {gap,limit}=scaleV(size,unit);
 return clamp(Math.round((x-105)/gap+.5),1,limit)
};
const reasonV=n=>n===0?'一樣':n>0?'估長了':'估短了';
function replaceV(){
 const quiz=state.challenge,limit=scaleV(sizeV,unitV).limit;
 const top=quiz?`<span>${unitsV[kindV]}約 ${unitV} cm</span>`:
 `${segment('unitV',unitsV,kindV,'永備尺')}${btn('lengthV','約 '+unitV+' cm '+icon('pencil',21),'btn lengthV',0,'更改永備尺的長度')}
 ${btn('objectV',imageLabel('pencil','布帶長度'),'btn',0,'設定布帶長度')}
 ${btn('randomV',icon('dice'),'round',0,'換一條布帶')}`;
 const readEst=quiz&&lessonV.l===2?`<span>估計 ${lessonV.guess} cm</span>`:'';
 const many=`<div class="row placedV">${btn('lessV',icon('minus'),'round',0,'少放一次',placedV<=1?'disabled':'')}
 <span id="manyV">${placedV} 次</span>
 ${btn('moreV',icon('plus')+'多放一次','btn primary',0,'多放一次',placedV>=limit?'disabled':'')}</div>`;
 const ask=btn('wishV','估計 '+(wishV||'?')+' cm '+icon('pencil',20),'btn wishV');
 const compare=wishV&&rulerV?`<span class="diffV">${wishV===sizeV?'剛剛好':reasonV(Math.sign(wishV-sizeV))+' '+Math.abs(wishV-sizeV)+' cm'}</span>`:'';
 const rulers=btn('rulerV',imageLabel(rulerV?'eyeoff':'eye',rulerV?'收起尺':'用尺量'),'btn yellow');
 const choices=quiz?lessonV.options.map((v,i)=>btn('chooseV',lessonV.l===2?reasonV(v):v+' cm','btn yellow',v)).join(''):'';
 stage.innerHTML=`<div class="clothShopV">
 <div class="row upperV">${top}${readEst}</div>
 <div class="cutV">${referenceV()}</div>
 <div class="row lowerV">${quiz?choices+(!state.solved?btn('rulerV',imageLabel(rulerV?'eyeoff':'eye',rulerV?'收起尺':'用尺量'),'btn'):''):many+ask+rulers+compare}</div></div>`
}
function freshV(k,n){
 kindV=k;unitV=measuresV[k];sizeV=n;placedV=1;rulerV=false;wishV=null
}
run({
 init(){
  drag('.clothV.drag',()=>{
   const old=placedV;
   function move(e){
    const m=movementV(pointAt($('.clothV'),e).x,sizeV,unitV);
    if(m!==placedV){placedV=m;replaceV()}
   }
   return {move,end:move,cancel(){placedV=old;replaceV()}}
  })
 },
 newRound(l,c){lessonV=c?fresh(()=>questV(l),lessonV):{kind:0,unit:15,size:38}},
 reset(){
  measuresV=sizesV.slice();measuresV[lessonV.kind]=lessonV.unit;
  freshV(lessonV.kind,lessonV.size);
  if(state.challenge)placedV=Math.floor(sizeV/unitV)
 },
 draw:replaceV,
 prompt:()=>['哪個估計最接近布帶的長度？','最後餘下的一截長多少厘米？','比較估計和布帶的實際長度。'][lessonV.l],
 action(k,n){
  if(state.challenge){
   if(k==='rulerV'&&!state.solved){rulerV=!rulerV;replaceV();return}
   if(k!=='chooseV'||state.solved)return;
   const {l,answer}=lessonV,ok=answer===n;
   feedback(ok,ok?(l===0?`實際長 ${sizeV} cm，最接近 ${answer} cm。`:l===1?`餘下 ${answer} cm，共 ${sizeV} cm。`:`${reasonV(n)}。實際長 ${sizeV} cm。`):l===1?'看最後一小段，和一整段比較。':'先數完整的段，再看餘下的一截。');
   if(ok)replaceV();
   return
  }
  if(k==='lengthV'){
   integerPad(unitsV[kindV]+'約多少厘米？',unitV,loV[kindV],hiV[kindV],v=>{
    measuresV[kindV]=v;freshV(kindV,sizeV);replaceV()
   });return
  }
  if(k==='objectV'){integerPad('布帶長度（厘米）',sizeV,12,60,v=>{freshV(kindV,v);replaceV()});return}
  if(k==='wishV'){integerPad('估計長度（厘米）',wishV||unitV,1,99,v=>{wishV=v;replaceV()});return}
  if(k==='unitV')freshV(n,sizeV);
  if(k==='rulerV')rulerV=!rulerV;
  if(k==='randomV')freshV(kindV,fresh(()=>rand(12,60),sizeV));
  if(k==='moreV')placedV=Math.min(scaleV(sizeV,unitV).limit,placedV+1);
  if(k==='lessV')placedV=Math.max(1,placedV-1);
  drawAgain()
 },
 solution(){
  const {full,left}=scaleV(sizeV,unitV);
  const {l,guess,answer}=lessonV;
  const why=l===1?'最後的一截不夠一整段。':l===0?`三個估計中，${answer} cm 跟實際相差 ${Math.abs(answer-sizeV)} cm，最接近。`:`估計 ${guess} cm，${reasonV(answer)}。`;
  return `<div>${unitsV[kindV]}約 ${unitV} cm</div><p>${full} 個完整的長度，共約 ${full*unitV} cm。${left?'餘下 '+left+' cm。':''}</p><div>布帶長 ${sizeV} cm</div><p>${why}</p>`
 }
})
