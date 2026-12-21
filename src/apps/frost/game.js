const spacingJ=[0,6,-9],faultsJ=['排好','留空','重疊'];
let qJ,rowsJ,unitJ,faultJ,measuresJ,savedJ,countJ,farJ;
const pairJ=rows=>rows.map(a=>a.slice());
const piecesJ=(start,len,unit,fault)=>{
 const width=unit*43,count=len/unit;
 return Array.from({length:count},(_,i)=>[start+i*(width+spacingJ[fault]),width])
};
function movedJ([x,len],dx,resize){
 const l=resize?clamp(len+2*Math.round(dx/2),4,16):len;
 return [clamp(resize?x:x+Math.round(dx),0,18-l),l]
}
function makeJ(level){
 const lengths=[4,6,8,10,12,14,16];
 const a=pick(lengths),b=level===2||rand(0,3)===0?a:pick(lengths.filter(v=>v!==a));
 const rows=[a,b].map(l=>[rand(0,18-l),l]);
 const answer=level===2?rand(0,1):a===b?2:Number(a<b);
 const f=[0,0];if(level===2)f[1-answer]=rand(1,2);
 const u=pick([1,2]);
 return {level,rows,answer,far:level===1,fault:f,unit:[u,u]}
}
function handleJ(x,y,i){
 return group(x+37,y,1,`<g class="drag stretchJ" data-i="${i}" tabindex="0" role="slider" aria-label="調整 ${'AB'[i]} ${farJ?'距離':'長度'}" aria-valuemin="4" aria-valuemax="16" aria-valuenow="${rowsJ[i][1]}">
 <circle r="32" fill="#fff9df" stroke="#835029" stroke-width="3"/><path d="M-19 0H19M-10-10L-20 0l10 10M10-10L20 0 10 10" fill="none" stroke="#95532e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`)
}
function layerJ(){
 const rows=rowsJ.map(([x,len],i)=>{
  const y=106+i*195,l=110+x*43,r=l+len*43;
  const size=unitJ[i],blocks=piecesJ(l,len,size,faultJ[i]);
  const fail=!!faultJ[i];
  const label=measuresJ&&countJ&&!fail?`<text x="986" y="${y+94}" font-size="34" text-anchor="middle" class="countJ">${len/size} 塊</text>`:'';
  return `<g class="lineJ" data-i="${i}" data-x="${x}" data-len="${len}" data-fault="${faultJ[i]}">
  <circle cx="48" cy="${y}" r="33" fill="${i?'#ac3652':'#116659'}"/>
  <text x="48" y="${y+15}" font-size="43" text-anchor="middle" style="fill:white">${'AB'[i]}</text>
  <path d="M105 ${y+31}H905" stroke="#89beda" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  ${measuresJ?`<g class="frozenJ">${blocks.map(([p,w])=>iceJ(p,y+82,w,size-1)).join('')}</g>
  <path d="M${l} ${y+22}v95M${r} ${y+22}v95" fill="none" stroke="${fail&&!state.challenge?'#c9344c':'#305679'}" stroke-width="3" stroke-dasharray="7 5"/>${label}`:''}
  <g class="${state.solved||qJ.level===2?'fixedJ':'drag bodyJ'}" data-i="${i}" role="button" tabindex="0" aria-label="移動 ${'AB'[i]}">
  ${farJ?flagsJ(l,y,len*43,i):scarfJ(l,y,len*43,i)}
  <rect x="${l-12}" y="${y-59}" width="${len*43+18}" height="104" fill="transparent"/></g>
  ${state.challenge?'':handleJ(r,y,i)}
  </g>`
 }).join('');
 const lead=110+rowsJ[0][0]*43;
 return `<rect x="1" y="7" width="1042" height="411" rx="30" fill="#fcfffd" stroke="#fff" stroke-width="5"/>
 <path d="M9 90Q160 16 323 63Q503-15 683 56Q875-9 1037 72V18H9Z" fill="#e6f7ff"/>
 <path d="M27 230H1010" stroke="#b9dce9" stroke-width="3" stroke-dasharray="10 9"/>
 ${snowBearJ(985,57,.78)}
 ${rowsJ[0][0]===rowsJ[1][0]?`<path class="alignedJ" d="M${lead} 19V400" stroke="#9453a2" stroke-width="5" stroke-dasharray="11 8"/>`:''}
 ${rows}`
}
function redrawJ(){
 $('#fieldJ').innerHTML=layerJ()
}
function iceOptionsJ(){
 const toggles=[0,1].map(i=>`<div class="row unitJ"><b>${'AB'[i]}</b>${segment('sizeJ'+i,['小冰磚','大冰磚'],unitJ[i]-1,'AB'[i]+' 的單位')}</div>`).join('');
 return `<div class="row choicesJ">${toggles}<div class="row unitJ"><b>B</b>${segment('faultJ',faultsJ,faultJ[1],'B 的排法')}</div>
 ${btn('countJ',imageLabel(countJ?'eyeoff':'eye','數量'),'btn',0,'',`aria-pressed="${countJ}"`)}</div>`
}
function sceneJ(){
 const l=qJ.level,c=state.challenge;
 const wide=btn('alignJ',imageLabel('swap',savedJ?'放回':'對齊'),'btn primary',0,'',`aria-pressed="${!!savedJ}"`);
 const controls=`<div class="row toolsJ">${segment('farJ',['比長短','比距離'],Number(farJ),'比較方法')}${wide}
 ${btn('bricksJ',imageLabel('grid','冰磚'),'btn',0,'',`aria-pressed="${measuresJ}"`)}
 ${btn('diceJ',icon('dice',26),'round',0,'換一組')}</div>`;
 const ask=['哪條圍巾較長？','哪對旗杆相距較遠？','哪一排量得對？'][l];
 const answers=(l===2?['A','B']:['A','B',farJ?'一樣遠':'一樣長']).map((t,i)=>btn('pickJ',t,'btn yellow',i,'',state.solved?'disabled':'')).join('');
 stage.innerHTML=`<div class="snowJ">
 ${c?'':controls}<div class="paperJ">${svg('0 0 1044 426','<g id="fieldJ"></g>','canvasJ')}</div>
 ${c?`<div class="row answerJ">${l===2?'':wide}<strong>${ask}</strong>${answers}</div>`:measuresJ?iceOptionsJ():''}</div>`;
 $('.canvasJ').removeAttribute('aria-hidden');redrawJ()
}
function alignJ(){
 stopAnimation();
 const saved=pairJ(rowsJ);
 const next=savedJ||rowsJ.map(a=>[0,a[1]]);
 savedJ=savedJ?null:saved;
 tween(580,t=>{
  rowsJ=next.map(([x,len],i)=>[saved[i][0]*(1-t)+x*t,len]);redrawJ()
 },()=>{rowsJ=next;sceneJ()})
}
function settleJ(){
 stopAnimation();
 rowsJ=rowsJ.map(([x,len])=>[Math.round(x),len])
}
function responseJ(n){
 if(state.solved)return;
 const {level,answer,fault}=qJ,ok=n===answer;
 const bad=fault[1-answer]===1?'有空隙':'疊在一起';
 const explanation=level===2?`${'AB'[answer]} 排得正好，另一排${bad}。`:answer===2?`兩邊一樣${farJ?'遠':'長'}。`:`${'AB'[answer]} 較${farJ?'遠':'長'}。`;
 feedback(ok,ok?explanation:level===2?'看冰磚有沒有重疊或留下空隙。':'對齊左端，看看右邊到哪裏。');
 if(ok){if(!savedJ&&level!==2)alignJ();else sceneJ()}
}
run({
 init(){
  drag('.bodyJ,.stretchJ',(el,e)=>{
   settleJ();
   const i=+el.dataset.i,resize=el.classList.contains('stretchJ'),origin=rowsJ[i].slice(),old=savedJ;
   const svg=$('.canvasJ'),start=pointAt(svg,e).x;
   const move=ev=>{
    const d=(pointAt(svg,ev).x-start)/43;
    const next=movedJ(origin,d,resize);
    if(rowsJ[i][0]===next[0]&&rowsJ[i][1]===next[1])return;
    savedJ=null;rowsJ[i]=next;redrawJ()
   };
   return {move,end(ev){move(ev);sceneJ()},cancel(){rowsJ[i]=origin;savedJ=old;sceneJ()}}
  });
  stage.addEventListener('keydown',e=>{
   if(!e.target.matches('.bodyJ,.stretchJ')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();settleJ();savedJ=null;
   const resize=e.target.matches('.stretchJ'),i=+e.target.dataset.i;
   rowsJ[i]=movedJ(rowsJ[i],(resize?2:1)*(e.key==='ArrowLeft'?-1:1),resize);
   sceneJ();$$(resize?'.stretchJ':'.bodyJ')[i].focus()
  })
 },
 newRound(l,c){qJ=c?fresh(()=>makeJ(l),qJ):{level:0,rows:[[0,12],[8,8]],far:false,fault:[0,0],unit:[2,1]}},
 reset(){
  rowsJ=pairJ(qJ.rows);unitJ=qJ.unit.slice();faultJ=qJ.fault.slice();farJ=qJ.far;
  measuresJ=qJ.level===2;savedJ=null;countJ=false
 },
 draw:sceneJ,
 prompt:()=>qJ.level===2?'每一塊都要剛好接着下一塊。':'可以拖動或按「對齊」。',
 action(k,n){
  if(k==='alignJ'){settleJ();alignJ();return}
  settleJ();
  if(k==='pickJ'){responseJ(n);return}
  if(k==='farJ')farJ=!!n;
  if(k==='bricksJ')measuresJ=!measuresJ;
  if(k==='sizeJ0'||k==='sizeJ1')unitJ[+k.slice(-1)]=1+n;
  if(k==='faultJ')faultJ[1]=n;
  if(k==='countJ')countJ=!countJ;
  if(k==='diceJ'){rowsJ=fresh(()=>makeJ(0).rows,rowsJ);savedJ=null}
  sceneJ()
 },
 solution(){
  const {answer,level,fault,rows}=qJ;
  if(level===2)return `<b>${'AB'[answer]} 排得正好。</b><p>${'AB'[1-answer]} 的冰磚${fault[1-answer]===1?'之間有空隙':'疊在一起'}。</p>`;
  return svg('0 0 860 234',`<path d="M91 6V222" stroke="#8552a3" stroke-width="5" stroke-dasharray="8 5"/>`+
  rows.map(([,len],i)=>`<text x="21" y="${80+i*109}" font-size="42">${'AB'[i]}</text>${farJ?flagsJ(91,65+i*109,43*len,i):scarfJ(91,65+i*109,43*len,i)}`).join(''))+(answer===2?'一樣':'AB'[answer]+' 較')+(farJ?'遠':'長')
 }
})
