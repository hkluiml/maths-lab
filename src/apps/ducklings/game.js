const loD=t=>Math.max(1,t-9),hiD=t=>Math.min(9,t-1);
const pairsD=t=>Array.from({length:hiD(t)-loD(t)+1},(_,i)=>[loD(t)+i,t-loD(t)-i]);
const whereD=i=>i?845:255;
let qD,totalD,leftD,notesD,hideD,modeD;
function splitD(l){
 const total=l===0?rand(3,10):l===1?rand(11,17):rand(5,15);
 const pool=pairsD(total).map(p=>p[0]),answer=pick(pool);
 const left=pick(pool.filter(k=>k!==answer));
 return {total,left,l,answer,notes:l===2?pool.filter(k=>k!==answer):[]}
}
function spotsD(i,n){
 const rows=Math.ceil(n/3),cols=Math.ceil(n/rows);
 const size=rows===3?1:rows===2?1.08:n===3?1.1:n===2?1.36:1.6;
 const step=rows===2?126:96;
 const dx=n===2?181:132;
 return Array.from({length:n},(_,j)=>{
  const r=Math.floor(j/cols),stop=Math.min(cols,n-r*cols);
  return [whereD(i)+(j%cols-(stop-1)/2)*dx,187+(r-(rows-1)/2)*step,size]
 })
}
function transferD(i){
 const val=leftD+(i?1:-1);
 return val>=loD(totalD)&&val<=hiD(totalD)?val:null
}
function lakeD(){
 const drawing=[leftD,totalD-leftD].map((v,i)=>{
  const group=spotsD(i,v).map(([x,y,s],j)=>`<g class="birdD drag" data-pond="${i}" data-j="${j}" role="button" tabindex="0" aria-label="移一隻到${i?'左':'右'}池">
  ${duckD(x,y,s,!!i)}<rect x="${x-56*s}" y="${y-44*s}" width="${112*s}" height="${84*s}" fill="transparent"/></g>`).join('');
  return `<g class="lakeD" data-i="${i}">${pondD(whereD(i),180,1,i)}
   ${hideD===i?`<g class="lidD drag" role="button" tabindex="0" aria-label="揭開池塘"><rect x="${whereD(i)-233}" y="16" rx="127" width="466" height="329" fill="#4379aa"/>
   <rect x="${whereD(i)-214}" y="32" rx="108" width="428" height="295" fill="none" stroke="#99e6ff" stroke-dasharray="14 12" stroke-width="5"/>
   ${lilyD(whereD(i)-149,250,1.5)}
   <text x="${whereD(i)}" y="233" font-size="138" text-anchor="middle" style="fill:white">?</text></g>`:group}</g>`
 }).join('');
 const buttons=[0,1].map(i=>btn('moveD',icon(i?'back':'forward',38),'round',i,`移一隻到${i?'左':'右'}池`,transferD(i)===null||state.solved?'disabled':'')).join('');
 return `<div class="waterD">${svg('0 0 1100 365',drawing+'<g id="flightD" pointer-events="none"></g>','poolsD')}
 <div class="stack arrowsD">${buttons}</div></div>`
}
function formulaD(){
 const digits=[leftD,totalD-leftD].map((n,i)=>btn('lidD',`${hideD===i?'?':n}${icon(hideD===i?'eye':'eyeoff',20)}`,'digitD',i,'遮起或揭開'+(i?'右池':'左池')));
 const [a,b]=digits;
 return `<div class="row formulaD">${totalD} ${modeD===0?`= ${a} + ${b}`:modeD===1?`− ${a} = ${b}`:`− ${b} = ${a}`}</div>`
}
function bookD(){
 return `<div class="row recordsD">${pairsD(totalD).map(([a,b])=>{
  const saved=notesD.has(a);
  return btn('restoreD',saved?`${a} + ${b}`:'·','recordD'+(saved?' writtenD':''),a,saved?`左 ${a}，右 ${b}`:'待填',!saved||state.challenge?'disabled':`aria-pressed="${leftD===a}"`)
 }).join('')}</div>`
}
function sceneD(){
 const test=state.challenge,l=qD.l;
 const controls=`<div class="row switchD"><div class="row totalD">共 ${stepper('totalD',totalD,2,18,'小鴨總數')} 隻</div>
 ${segment('modeD',['合起來','減左池','減右池'],modeD,'橫式')}
 ${btn('swapD',imageLabel('swap','對調'),'btn')}</div>`;
 const ask=test?(l===2?'找回漏記的分法':l?`共 ${totalD} 隻，右池要有 ${totalD-qD.answer} 隻。`:`共 ${totalD} 隻，左池要有 ${qD.answer} 隻。`):'';
 const recording=notesD.has(leftD);
 stage.innerHTML=`<div class="duckParkD">
 ${test?`<h2>${ask}</h2>`:controls}
 <div class="areaD">${lakeD()}</div>
 <div class="row operationD">${test&&!state.solved?`<strong>共 ${totalD} 隻</strong>${btn('check','核對','btn yellow')}`:
 formulaD()+(test?'':btn('saveD',imageLabel(recording?'check':'plus',recording?'已記下':'記下'),'btn yellow',0,'',recording?'disabled':''))}</div>
 ${!test||l===2?bookD():''}
 </div>`;
 $('.poolsD').removeAttribute('aria-hidden')
}
function shiftD(side,origin){
 if(state.solved)return;
 stopAnimation();
 const changed=transferD(side);
 if(changed===null){
  sceneD();
  toast('每個池要有 1 至 9 隻小鴨。');return
 }
 if(state.challenge)clearResult();
 const [x,y,z]=origin||spotsD(side,side?totalD-leftD:leftD).at(-1);
 leftD=changed;
 sceneD();
 if(hideD===1-side||hideD===side)return;
 const [u,v,w]=spotsD(1-side,side?leftD:totalD-leftD).at(-1);
 const bird=$$('.birdD[data-pond="'+(1-side)+'"]').at(-1);
 bird.style.visibility='hidden';
 const wing=$('#flightD');
 tween(428,t=>{
  wing.innerHTML=duckD(x+(u-x)*t,y+(v-y)*t-53*Math.sin(Math.PI*t),z+(w-z)*t,!!side)
 },()=>{wing.innerHTML='';bird.style.visibility=''})
}
function answerD(){
 if(state.solved)return;
 const ok=leftD===qD.answer;
 const msg=qD.l===2?'看看哪個左池數量還未記下。':qD.l?`右池還要${leftD>qD.answer?'多':'少'}一些。`:`左池還要${leftD<qD.answer?'多':'少'}一些。`;
 feedback(ok,ok?`左池 ${leftD} 隻，右池 ${totalD-leftD} 隻，合共 ${totalD} 隻。`:msg);
 if(ok){notesD.add(leftD);sceneD()}
}
run({
 init(){
  drag('.lidD',()=>({end(){hideD=-1;sceneD()}}));
  drag('.birdD',(el,e)=>{
   if(state.solved)return;
   stopAnimation();
   $$('.birdD').forEach(el=>el.style.visibility='');
   $('#flightD').innerHTML='';
   const side=+el.dataset.pond,j=+el.dataset.j;
   if(transferD(side)===null){toast('每個池要有 1 至 9 隻小鴨。');return}
   const screen=$('.poolsD'),start=pointAt(screen,e),[x,y,z]=spotsD(side,side?totalD-leftD:leftD)[j];
   let moving=false,current=[x,y,z];
   const ghost=$('#flightD');
   return {move:ev=>{
    const p=pointAt(screen,ev);
    if(Math.hypot(p.x-start.x,p.y-start.y)<6&&!moving)return;
    moving=true;el.style.visibility='hidden';
    current=[clamp(x+p.x-start.x,88,1012),clamp(y+p.y-start.y,76,297),z];
    ghost.innerHTML=duckD(...current,!!side)
   },end:ev=>{
    const p=pointAt(screen,ev);
    if(!moving||Math.abs(p.x-whereD(1-side))<232&&p.y>10&&p.y<345)shiftD(side,current);
    else sceneD()
   },cancel:sceneD}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.matches('.lidD')&&['Enter',' '].includes(e.key)){e.preventDefault();hideD=-1;sceneD();return}
   if(e.target.matches('.birdD')&&['Enter',' '].includes(e.key)){e.preventDefault();shiftD(+e.target.dataset.pond)}
  })
 },
 newRound(l,c){qD=c?fresh(()=>splitD(l),qD):{total:8,left:3,notes:[],l:0}},
 reset(){totalD=qD.total;leftD=qD.left;notesD=new Set(qD.notes);hideD=-1;modeD=0},
 draw:sceneD,
 prompt:()=>qD.l===2?'把左池和右池的數量按次序看。':'把小鴨移到另一池。',
 action(k,n){
  if(k==='moveD'){shiftD(n);return}
  stopAnimation();
  if(k==='check'){sceneD();answerD();return}
  if(k==='totalD'){
   totalD=clamp(totalD+n,2,18);leftD=clamp(leftD,loD(totalD),hiD(totalD));
   hideD=-1;notesD.clear()
  }
  if(k==='lidD')hideD=hideD===n?-1:n;
  if(k==='restoreD'){leftD=n;hideD=-1}
  if(k==='modeD')modeD=n;
  if(k==='swapD')leftD=totalD-leftD;
  if(k==='saveD'){notesD.add(leftD);hideD=-1}
  sceneD()
 },
 solution(){
  const {answer,total}=qD;
  return `<div class="math">${total} = ${answer} + ${total-answer}</div><p>左池有 ${answer} 隻，右池有 ${total-answer} 隻。</p>`
 }
})
