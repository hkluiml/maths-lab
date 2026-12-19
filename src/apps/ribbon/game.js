let sampleR, ribbonR, placedR, cursorR, linedR, exposedR, editorR;
const rgcd=(a,b)=>b?rgcd(b,a%b):a;
function partR(a,b){
 const g=rgcd(a,b),n=a/g,d=b/g;
 return {n,d}
}
function ratioR(a,c,b,d){
 // Smallest common subunit of the two original measures. No rounding in the quotient.
 const grid=c*d/rgcd(c,d),total=a*(grid/c),unit=b*(grid/d),full=Math.floor(total/unit),left=total%unit;
 return {a,c,b,d,grid,total,unit,full,left,need:full+Number(left!==0),rest:partR(left,grid),last:partR(left,unit),answer:partR(total,unit)}
}
function ribbonTask(l){
 const pool=[];
 for(let c=2;c<=6;c++)for(let d=2;d<=6;d++)for(let a=1;a<=Math.floor(c*1.5);a++)for(let b=1;b<d;b++){
  if(rgcd(a,c)!==1||rgcd(b,d)!==1)continue;
  const r=ratioR(a,c,b,d);
  if(r.need>6||r.grid>24)continue;
  if(l===0&&(!r.left&&r.full>=2)||l===1&&r.left&&r.full>=1&&r.unit<=9||l===2&&r.left&&r.last.d<=10&&r.rest.d!==r.last.d)pool.push(r)
 }
 return pick(pool)
}
function showRatR({n,d},mixed=false){
 if(d===1)return String(n);
 return mixed&&n>d?`${Math.floor(n/d)}${frac(n%d,d)}`:frac(n,d)
}
const rawR=(n,d)=>d===1?String(n):frac(n,d);
const mRatR=x=>showRatR(x,true);
function cutsR(r){
 const span=Math.max(r.grid,Math.ceil(r.need*r.unit/r.grid)*r.grid);
 return {span,p:960/span}
}
function giftR(x,y,z=1){
 return group(x,y,z,`<path d="M-5-13Q-48-51-44-19Q-40-6 0-10Q40-6 44-19Q48-51 5-13Z" fill="#ffa62b" stroke="#ae411d" stroke-width="3"/>
 <rect x="-40" y="-6" width="80" height="63" rx="8" fill="#ef7983" stroke="#9a354c" stroke-width="3"/>
 <path d="M-41 7H41" stroke="#ae364d" stroke-width="6"/>
 <rect x="-46" y="-10" width="92" height="19" rx="5" fill="#ff999e" stroke="#9a354c" stroke-width="3"/>
 <path d="M0-9V56" stroke="#ffd15f" stroke-width="16"/>
 <circle cy="-13" r="10" fill="#ffd15f" stroke="#ae411d" stroke-width="3"/>${face(0,33,1)}`)
}
function ribbonSVG(){
 const r=ribbonR,{p,span}=cutsR(r),tail=70+r.total*p,each=p*r.unit,cx=Math.min(tail,70+cursorR*each);
 const active=placedR===r.need,finished=active&&r.left>0;
 const meter=r.grid*p;
 const txt=(x,y,t,s=26,ink='#703458')=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" style="fill:${ink}">${t}</text>`;
 const cells=(w,h,x,y)=>linedR?repeat(w-1,i=>`<path d="M${x+(i+1)*p} ${y}v${h}" stroke="white" stroke-opacity=".9" stroke-width="2"/>`):'';
 let bottom=repeat(Math.ceil(cursorR),i=>{
  const xx=70+each*i,fill=Math.min(1,cursorR-i)*Math.min(each,(r.total-i*r.unit)*p);
  const remain=i===r.full&&r.left,odd=i%2===1;
  return `<g class="cutR" data-piece="${i}">
   <rect x="${xx}" y="191" width="${each}" height="65" fill="${remain?'#ffedc9':'#e1f7ed'}" stroke="${remain?'#9d6228':'#185958'}" stroke-dasharray="6 5" stroke-width="3" rx="9"/>
   <rect x="${xx+2}" y="193" width="${Math.max(0,fill-4)}" height="61" fill="${remain?'#ffa339':odd?'#0e888a':'#35b396'}" rx="7"/>
   ${cells(r.unit,61,xx,193)}
   ${remain?`<path d="M${tail} 95V266" stroke="#ac5214" stroke-width="4" stroke-dasharray="9 6" />`:''}
   ${txt(xx+each/2,292,remain?(exposedR?r.last.n+'/'+r.last.d:'?'):i+1,26,remain?'#965411':'#1e635d')}
  </g>`
 });
 const mark=(x,y,w,color)=>`<path d="M${x} ${y-9}v9h${w}v-9" stroke="${color}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 const scissor=`<path d="M-9-11 22 22 0-11Z M9-11-22 22 0-11Z" fill="#c6ecff" stroke="#385577" stroke-width="2.6"/><circle r="4" fill="#405c7a"/>
 <circle cx="-11" cy="-17" r="9" fill="white" stroke="#b1356c" stroke-width="6"/><circle cx="11" cy="-17" r="9" fill="white" stroke="#b1356c" stroke-width="6"/>`;
 return `<defs>
 <pattern id="weaveR" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M3 0V22" stroke="#ffd3d9" stroke-width="7" opacity=".28"/></pattern>
 </defs>
 <path d="M70 45H1030" stroke="#714626" stroke-width="4" />
 ${repeat(span/r.grid+1,i=>`<path d="M${70+i*meter} 34v24" stroke="#714626" stroke-width="4"/>${txt(70+i*meter,26,i+' m',25,'#714626')}`)}
 ${repeat(span/r.grid*r.c-1,i=>`<path d="M${70+(i+1)*meter/r.c} 41v11" stroke="#714626" stroke-width="2"/>`)}
 <rect x="70" y="67" width="${p*r.total}" height="61" rx="7" fill="#ee6f89" stroke="#a62b56" stroke-width="3"/>
 <rect x="70" y="67" width="${p*r.total}" height="61" rx="7" fill="url(#weaveR)"/>
 <path d="M70 76H${tail} M70 120H${tail}" stroke="white" stroke-width="2" stroke-dasharray="6 6" stroke-opacity=".78"/>
 ${cells(r.total,60,70,67)}
 ${repeat(r.a-1,i=>`<path d="M${70+(i+1)*meter/r.c} 67v61" stroke="#8f275a" stroke-width="3"/>`)}
 ${repeat(Math.min(r.full,placedR),i=>`<path d="M${70+(i+1)*each} 64V193" stroke="#245b6c" stroke-width="3" stroke-dasharray="6 5"/>`)}
 ${bottom}
 ${placedR===0?`<rect x="70" y="191" width="${each}" height="65" rx="8" fill="#baeee3" stroke="#197569" stroke-width="3" stroke-dasharray="8 5"/>${cells(r.unit,60,70,193)}${mark(70,270,each,'#096454')}${txt(70+each/2,298,'1 段',25,'#136459')}`:''}
 ${!active?`<path d="M${cx+28} 159h47l-12-11m12 11-12 11" stroke="#a93161" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`:''}
 <g id="shearsR" transform="translate(${cx} 161)"><rect x="-30" y="-31" width="60" height="58" fill="transparent"/>${scissor}</g>
 ${finished?`<path d="M${70+r.full*each} 264v6h${each}v-6" stroke="#a8570a" stroke-width="3" fill="none"/>`:''}
 <rect class="drag" id="dragR" x="17" y="62" width="1066" height="205" fill="transparent"/>`
}

function ribbonOptions(r,l){
 const corr=l===0?{n:r.full,d:1}:l===1?r.last:r.answer,arr=[corr];
 const add=(n,d)=>{const v=partR(n,d);if(n>=0&&d>0&&!arr.some(x=>x.n===v.n&&x.d===v.d))arr.push(v)};
 if(l===0){add(r.full-1,1);add(r.full+1,1)}
 if(l===1){add(r.left,r.grid);add(r.unit-r.left,r.unit);add(1,2);add(1,3);add(1,4)}
 if(l===2){add(r.full*r.grid+r.left,r.grid);add(r.need,1);add(r.full,1)}
 return shuffled(arr.slice(0,3))
}
function eqR(r){
 return `${rawR(r.a,r.c)} ÷ ${rawR(r.b,r.d)} = <b>${mRatR(r.answer)}</b>`
}
function revealR(){
 const r=ribbonR;
 if(!exposedR)return '';
 if(!r.left)return `<div class="oneR">剛好量出 ${r.full} 段</div><div class="ansR">${eqR(r)}</div>`;
 const scale=`<div class="zoomR" aria-label="一段分成 ${r.unit} 格，餘下 ${r.left} 格">${repeat(r.unit,i=>`<i class="${i<r.left?'solidR':''}"></i>`)}</div>`;
 return `<div class="restR"><div id="restR">餘 ${mRatR(r.rest)} m</div>${scale}<div id="lastR">= ${mRatR(r.last)} 段</div></div><div class="ansR">${eqR(r)}</div>`
}
function ribbonBtns(){
 return sectionR('oneR','量一段',placedR===ribbonR.need,'btn primary')+sectionR('allR','排滿',placedR===ribbonR.need,'btn')+sectionR('undoR',icon('undo',24),!placedR||state.solved,'round','收回一段')
}
function sectionR(act,label,disabled,cls,aria=''){
 return btn(act,label,cls,'',aria,disabled?'disabled':'')
}
function ribbonDraw(){
 const r=ribbonR,edit=!state.challenge,answered=exposedR||state.solved;
 const card=(i,v)=>`<${edit?'button':'div'} class="lengthR ${i?'shortR':''}" ${edit?'data-act="editR" data-n="'+i+'"':''}><span>${i?'每段':'全長'}</span><b>${v}</b> m ${edit?icon('down'):''}</${edit?'button':'div'}>`;
 const question=state.challenge?['能剪出多少完整的段？','餘下的長度相當於一段的幾分之幾？','全長相當於多少段？'][state.level]:'';
 const answers=state.challenge?`<div class="solveR"><span>${question}</span><div class="row">${sampleR.answers.map((v,i)=>btn('chooseR',mRatR(v)+' 段','btn optionR',i)).join('')}</div></div>`:'';
 stage.innerHTML=`<div class="wrapR">
 <div class="ribbonTop">${svg('0 0 118 113',giftR(59,44,1.1),'giftR')}${card(0,rawR(r.a,r.c))}${card(1,rawR(r.b,r.d))}
 ${btn('lineR',imageLabel('grid','等分格'),'btn',0,'',`aria-pressed="${linedR}"`)}</div>
 <div class="plankR plate">
 ${svg('0 0 1100 308',ribbonSVG(),'measureR','按每段的長度量度上方的綵帶')}
 <div class="row controlsR">${ribbonBtns()}${edit?btn('exposeR',imageLabel(exposedR?'eyeoff':'eye',exposedR?'遮起':'揭開'),'btn yellow'):''}</div>
 </div>
 <div class="ribbonFoot ${answered?'wideR':''}">${answered?revealR():answers||`<div class="ansR">${rawR(r.a,r.c)} ÷ ${rawR(r.b,r.d)} = <b>?</b></div>`}</div></div>`
}
function setCutsR(n,motion=true){
 if(state.solved)return;
 stopAnimation();exposedR=false;
 placedR=clamp(n,0,ribbonR.need);
 const before=cursorR;
 if(!motion||before===placedR){
  cursorR=placedR;ribbonDraw();return
 }
 ribbonDraw();
 tween(Math.min(1150,245*Math.abs(before-placedR)),t=>{
  cursorR=before+t*(placedR-before);
  $('.measureR').innerHTML=ribbonSVG()
 },()=>{cursorR=placedR;ribbonDraw()})
}
function editR(){
 const {a,c,b,d}=ribbonR,seg=editorR===1;
 const n=seg?b:a,den=seg?d:c;
 const title=seg?'每段長度':'綵帶全長';
 modal(`<h2>${title}</h2>
 <div class="row editR"><div class="stack"><div class="row">分子 ${stepper('nR',n,1,den*(seg?1:2),'分子')}</div>
 <div class="row">分母 ${stepper('dR',den,1,8,'分母')}</div></div>
 <div class="row">${rawR(n,den)} m</div></div>
 <div class="row presetsR">${[[1,4],[1,3],[1,2],[2,3],[3,4],seg?[1,1]:[3,2]].map(([x,y])=>btn('presetR',rawR(x,y),'btn',x*10+y)).join('')}</div>
 <div class="center">${btn('doneR','完成','btn primary')}</div>`)
}
function updateLengthR(k,n){
 let {a,c,b,d}=ribbonR;
 const seg=editorR===1;
 let num=seg?b:a,den=seg?d:c;
 if(k==='nR')num+=n;
 if(k==='dR')den+=n;
 if(k==='presetR'){num=Math.floor(n/10);den=n%10}
 num=Math.min(num,den*(seg?1:2));
 ribbonR=seg?ratioR(a,c,num,den):ratioR(num,den,b,d);
 setCutsR(0,false);
 if(k!=='presetR')editR();else closeModal()
}
function resultR(i){
 if(state.solved)return;
 const r=ribbonR,x=sampleR.answers[i],l=state.level;
 const correct=[r.full*x.d===x.n,r.left*x.d===x.n*r.unit,r.total*x.d===x.n*r.unit][l];
 if(correct){
  stopAnimation();placedR=cursorR=r.need;exposedR=true;ribbonDraw();
  feedback(true,['全長剛好用完。',`一段有 ${r.unit} 格，餘下 ${r.left} 格。`,`${r.total} 格中，每 ${r.unit} 格算一段。`][l])
 }else feedback(false,['數一數完整放得下多少段。','把每段的格數當作分母。','先數完整段，再看餘下的部分。'][l])
}
run({
 init(){
  drag('#dragR',(el,e)=>{
   if(state.solved)return;
   const old=placedR;
   const move=ev=>{
    const {x}=pointAt($('.measureR'),ev);
    const r=ribbonR,dist=(x-70)/cutsR(r).p;
    const n=r.left&&dist>=r.total-r.left/2?r.need:Math.round(dist/r.unit);
    if(n!==placedR||cursorR!==placedR)setCutsR(n,false)
   };
   move(e);return {move,end:move,cancel:()=>setCutsR(old,false)}
  })
 },
 newRound(l,c){
  const prev=sampleR?ratioR(sampleR.a,sampleR.c,sampleR.b,sampleR.d):null;
  sampleR=c?fresh(()=>ribbonTask(l),prev):ratioR(2,3,1,4);
  if(c)sampleR.answers=ribbonOptions(sampleR,l)
 },
 reset(){ribbonR={...sampleR};placedR=cursorR=0;linedR=exposedR=false},
 draw:ribbonDraw,
 action(k,n){
  if(k==='lineR'){linedR=!linedR;ribbonDraw()}
  if(k==='oneR')setCutsR(placedR+1);
  if(k==='undoR')setCutsR(placedR-1);
  if(k==='allR')setCutsR(ribbonR.need);
  if(k==='exposeR'){
   stopAnimation();exposedR=!exposedR;
   if(exposedR)placedR=cursorR=ribbonR.need;
   else cursorR=placedR;
   ribbonDraw()
  }
  if(k==='editR'){stopAnimation();cursorR=placedR;ribbonDraw();editorR=n;editR()}
  if(k==='nR'||k==='dR'||k==='presetR')updateLengthR(k,n);
  if(k==='doneR')closeModal();
  if(k==='chooseR')resultR(n)
 },
 prompt:()=>state.level?'可按「排滿」，再開等分格。':'每段都要一樣長。',
 solution(){
  const r=ribbonR;
  return `<p>1 米分成 ${r.grid} 格，全長有 ${r.total} 格，每段長 ${r.unit} 格。</p>${eqR(r)}`+
   (r.left?`<p>完整的有 ${r.full} 段。餘下 ${r.left} 格，是 ${mRatR(r.rest)} 米，相當於 ${mRatR(r.last)} 段。</p>`:'')
 }
})
