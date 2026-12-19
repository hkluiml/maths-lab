
const quadNames=['四邊形','梯形','平行四邊形','長方形','菱形','正方形'];
const quadExamples=[
 [[1,1],[6,0],[7,4],[2,6]],[[2,1],[6,1],[8,5],[0,5]],[[2,1],[8,1],[6,5],[0,5]],
 [[1,1],[7,1],[7,5],[1,5]],[[0,3],[4,0],[8,3],[4,6]],[[4,0],[7,3],[4,6],[1,3]],
 [[2,1],[6,1],[6,5],[2,5]],[[0,2],[6,0],[7,3],[1,5]],[[0,4],[2,0],[6,2],[4,6]],
 [[1,2],[5,0],[7,4],[5,5]],[[1,2],[5,0],[7,3],[3,5]],[[1,0],[6,0],[8,4],[3,4]]
];
let pegQ,pins,selectQ,markersQ,revealQ,choicesQ,shapeIndex;
const minusQ=(p,q)=>[p[0]-q[0],p[1]-q[1]];
const crossQ=(a,b)=>a[0]*b[1]-a[1]*b[0];
const dotQ=(a,b)=>a[0]*b[0]+a[1]*b[1];
function quadFacts(points){
 const v=points.map((a,i)=>minusQ(points[(i+1)%4],a)),d=v.map(e=>dotQ(e,e));
 const turns=v.map((e,i)=>crossQ(e,v[(i+1)%4]));
 const valid=turns.every(x=>x>0)||turns.every(x=>x<0);
 const parallel=[0,1].map(i=>crossQ(v[i],v[i+2])===0);
 const right=v.map((e,i)=>dotQ(v[(i+3)%4],e)===0);
 const count=parallel.filter(Boolean).length,rectangle=right.every(Boolean),rhombus=d.every(x=>x===d[0]);
 const names=valid?[true,count===1,count===2,rectangle,rhombus,rectangle&&rhombus].flatMap((t,i)=>t?[i]:[]):[];
 return {valid,names,count,parallel,right,v,d}
}
const pinPos=([x,y])=>[55+x*76,55+y*76];
function pinsAt(p,i,x,y){
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>8||y<0||y>6)return null;
 const next=p.map((a,j)=>i===j?[x,y]:a);
 const f=quadFacts(next);
 if(!f.valid||Math.min(...f.d)<4||Math.sign(crossQ(f.v[0],f.v[1]))!==Math.sign(crossQ(minusQ(p[1],p[0]),minusQ(p[2],p[1]))))return null;
 return next
}
function pegTask(level){
 const sample=level===2?rand(1,quadExamples.length-1):rand(0,quadExamples.length-1);
 const flip=rand(0,1),turn=rand(0,1),model=quadExamples[sample].map(([x,y])=>[flip?8-x:x,turn?6-y:y]);
 const f=quadFacts(model),goal=f.names.at(-1);
 if(level===2){
  const candidates=[];
  for(let i=0;i<4;i++)for(const [dx,dy] of [[1,0],[-1,0],[0,-1],[0,1],[1,1],[-1,-1]]){
   const p=pinsAt(model,i,model[i][0]+dx,model[i][1]+dy);
   if(p&&!quadFacts(p).names.includes(goal))candidates.push({a:p,moved:i})
  }
  if(!candidates.length)throw new Error('missing construction');
  return {level,goal,model,...pick(candidates)}
 }
 return {level,model,goal,a:model}
}
function edgeNote(i,f){
 const a=pinPos(pins[i]),b=pinPos(pins[(i+1)%4]),v=minusQ(b,a);
 const L=Math.hypot(...v),ang=Math.atan2(v[1],v[0])*180/Math.PI;
 const lenMatches=[...new Set(f.d.filter(n=>f.d.filter(q=>q===n).length>=2))],same=lenMatches.indexOf(f.d[i])+1;
 const tick=same&&markersQ[1]?repeat(same,j=>`<path class="equalQ" d="M${(j-same/2+.5)*10-5} -13l10 26" stroke="#762843" stroke-width="5" stroke-linecap="round"/>`):'';
 const arrows=markersQ[0]&&f.parallel[i%2]?repeat(1+i%2,j=>`<path class="parallelQ" d="M${-10+j*12} -12l12 12-12 12" stroke="#09467b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`):'';
 const vertex=f.right[i]&&markersQ[2]?(()=>{
  const e=f.v[i],u=minusQ(pins[(i+3)%4],pins[i]),q=v=>v.map(k=>k*33/Math.hypot(...v));
  const x=q(e),y=q(u);
  return group(...a,1,`<path class="rightQ" d="M${x}l${y}l${-x[0]},${-x[1]}" stroke="#256038" stroke-width="4.5" fill="none"/>`)
 })():'';
 const at=t=>a.map((p,j)=>p+t*v[j]);
 return vertex+group(...at(arrows ? .38 : .5),1,tick,ang)+group(...at(tick ? .66 : .5),1,arrows,ang+(i>=2?180:0))
}
function pinArt(){
 const f=quadFacts(pins),move=!state.challenge||pegQ.level===2&&!state.solved;
 return `<polygon points="${pins.map(pinPos).join(' ')}" fill="#94e2cea6" stroke="#4851a2" stroke-linejoin="round" stroke-width="10"/>
 ${repeat(4,i=>edgeNote(i,f))}
 ${pins.map((v,i)=>`<g class="knot ${move?'drag':''}" data-pin="${i}" transform="translate(${pinPos(v)})" ${move?`tabindex="0" role="button" aria-label="頂點 ${'ABCD'[i]}，用方向鍵移動"`:''}>
 <circle r="33" fill="transparent"/><circle r="21" cy="4" fill="#994342"/><circle r="21" fill="${selectQ===i?'#ffcd35':'#ff8761'}" stroke="#fff" stroke-width="4"/>
 <text y="8" font-size="24" text-anchor="middle" style="fill:#5e271c">${'ABCD'[i]}</text></g>`).join('')}`
}
function updatePins(){
 $('#pinDrawing').innerHTML=pinArt();
 if($('#pinNames'))$('#pinNames').innerHTML=revealQ?quadFacts(pins).names.map(i=>`<span>${quadNames[i]}</span>`).join(''):'有甚麼名稱？'
}
function pinBoard(){
 return `<svg id="pins" viewBox="0 0 718 566" aria-label="九乘七個釘的釘板" role="group">
 <rect x="7" y="12" rx="41" width="704" height="548" fill="#a3623b"/>
 <rect x="7" y="4" rx="41" width="704" height="548" fill="#ffdf9b" stroke="#e7a661" stroke-width="8"/>
 <rect x="26" y="21" rx="28" width="666" height="513" fill="#ffedbd" stroke="#f9c478" stroke-width="3"/>
 ${repeat(63,i=>group(...pinPos([i%9,Math.floor(i/9)]),1,`<circle r="9" cy="3" fill="#9d6839"/><circle r="8.5" fill="#c18f5f"/><circle r="3.3" cx="-2" cy="-2" fill="#ffe2ae"/>`))}
 <g id="pinDrawing"></g></svg>`
}
function renderPegs(){
 const c=state.challenge,l=pegQ.level;
 const labels=(name,i)=>btn('markerQ',name,'chip',i,'',`aria-pressed="${markersQ[i]}"`);
 const choices=(arr)=>arr.map((s,i)=>btn('pickQ',s,'chip',i,'',`aria-pressed="${choicesQ.has(i)}"`)).join('');
 const data=`<div class="row signQ">${['平行','等長','直角'].map(labels).join('')}</div>`;
 stage.innerHTML=`<div class="pegSpace">${pinBoard()}<div class="pegDesk plate">
 ${!c?`<div class="choicesQ">${['自由形','梯形','平行四邊形','長方形','菱形','正方形'].map((s,i)=>btn('modelQ',s,'chip',i,'',`aria-pressed="${shapeIndex===i}"`)).join('')}</div>
 ${data}
 <div id="pinNames"></div>
 <div class="row">${btn('spinQ','翻轉','btn')}${btn('namesQ',revealQ?'藏起名稱':'揭開名稱','btn primary')}</div>`:
 `<h2 id="questQ">${l===0?'有幾對對邊平行？':l===1?'選出所有適用名稱':'拼出'+quadNames[pegQ.goal]}</h2>
 ${l!==0?data:''}
 ${l===2?'<div class="tipQ">拖動頂點，或先點頂點再點釘。</div>':`<div class="choicesQ ${l===0?'pairsQ':''}">${choices(l===0?['沒有','一對','兩對']:quadNames)}</div>`}
 ${btn('check','檢查','btn primary')}`}</div></div>`;
 updatePins()
}
function clearModels(){
 shapeIndex=-1;$$('[data-act=modelQ]').forEach(b=>b.setAttribute('aria-pressed','false'))
}
function pegTry(i,x,y){
 const next=pinsAt(pins,i,x,y);
 if(!next)return false;
 pins=next;clearModels();updatePins();return true
}
function pegCheck(){
 if(!state.challenge||state.solved)return;
 const f=quadFacts(pins),l=pegQ.level;
 const ok=l===0?choicesQ.has(f.count):l===1?(f.names.length===choicesQ.size&&f.names.every(i=>choicesQ.has(i))):f.names.includes(pegQ.goal);
 if(!ok){
  if(l===0)return feedback(false,'沿兩條對邊看，方向是否相同？');
  if(l===1)return feedback(false,[...choicesQ].some(i=>!f.names.includes(i))?'有名稱不適用，再看邊和角。':'還有其他名稱也適用。');
  return feedback(false,['','只要一對對邊平行。','要有兩對對邊平行。','四個角都要是直角。','四邊要一樣長。','四邊等長，四個角都是直角。'][pegQ.goal])
 }
 feedback(true,l===0?`答對！有 ${f.count} 對。`:'答對了！看看邊和角的記號。');
 selectQ=-1;markersQ=[true,true,true];renderPegs()
}
run({
 init(){
  drag('.knot.drag',(el,e)=>{
   const i=+el.dataset.pin,start=pins,svg=$('#pins'),old=selectQ;let moved=false;
   const move=ev=>{
    moved=moved||Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)>8;
    if(!moved)return;
    selectQ=i;
    const p=pointAt(svg,ev);return pegTry(i,Math.round((p.x-55)/76),Math.round((p.y-55)/76))
   };
   return {move,end(ev){if(move(ev)===false)toast('四個角要保持向外。');selectQ=moved||old===i?-1:i;updatePins()},cancel(){pins=start;selectQ=-1;updatePins()}}
  });
  stage.addEventListener('pointerdown',e=>{
   if(selectQ<0||!e.target.closest('#pins')||e.target.closest('.knot')||state.solved)return;
   const p=pointAt($('#pins'),e);
   if(pegTry(selectQ,Math.round((p.x-55)/76),Math.round((p.y-55)/76)))selectQ=-1;else toast('試另一顆釘。');
   updatePins()
  });
  stage.addEventListener('keydown',e=>{
   const direction={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowRight:[1,0],ArrowDown:[0,1]}[e.key];
   if(!direction||!e.target.closest('.knot.drag'))return;
   e.preventDefault();const i=+e.target.closest('.knot').dataset.pin;
   pegTry(i,pins[i][0]+direction[0],pins[i][1]+direction[1]);
   $(`[data-pin="${i}"]`).focus({preventScroll:true})
  })
 },
 newRound(l,c){pegQ=c?fresh(()=>pegTask(l),pegQ):{a:quadExamples[5],level:-1}},
 reset(){pins=pegQ.a;choicesQ=new Set();shapeIndex=5;selectQ=-1;markersQ=state.challenge?[false,false,false]:[true,false,true];revealQ=false},
 draw:renderPegs,prompt:()=>['只看對邊。','同一個圖形可有多個名稱。','試用邊和角的記號。'][state.level],
 action(k,n,b){
  if(k==='markerQ'){markersQ[n]=!markersQ[n];b.setAttribute('aria-pressed',String(markersQ[n]));updatePins()}
  if(k==='modelQ'){shapeIndex=n;pins=quadExamples[n];selectQ=-1;drawAgain()}
  if(k==='namesQ'){revealQ=!revealQ;drawAgain()}
  if(k==='spinQ'){pins=pins.map(([x,y])=>[8-x,y]);selectQ=-1;updatePins()}
  if(k==='pickQ'&&!state.solved){
   if(pegQ.level===0)choicesQ=new Set([n]);else if(choicesQ.has(n))choicesQ.delete(n);else choicesQ.add(n);
   drawAgain()
  }
  if(k==='check')pegCheck()
 },
 solution(){
  const l=pegQ.level,f=quadFacts(pegQ.model);
  if(l===2){
   const i=pegQ.moved,[x,y]=pegQ.model[i];
   return `<p>先按重設。從最初位置把 ${'ABCD'[i]} 移到左起第 ${x+1} 列、上起第 ${y+1} 行。</p>${quadNames[pegQ.goal]}`
  }
  return `<p>平行對邊有 ${f.count} 對。等長記號相同的邊長度相等。</p>${f.names.map(i=>quadNames[i]).join('、')}`
 }
})
