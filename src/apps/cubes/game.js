let baseSolid,solid,spin,overhead,gap,chosenLayer,tool,peekCount,undoStack;
const colors=[
 ['#8deadc','#22b6ab','#118886','#1e646b'],
 ['#ffe390','#ffb539','#e98a23','#ab5d27'],
 ['#ffa99a','#f87060','#d85252','#9d414c'],
 ['#c5b4fc','#9a82e5','#7055cc','#543993']];
const heightOf=s=>Math.max(...s.h),volumeOf=s=>s.h.reduce((a,b)=>a+b,0);
function arrange(w,d,type=0,h=3){
 return {w,d,h:Array.from({length:w*d},(_,i)=>{
  const x=i%w,y=Math.floor(i/w);
  if(type===1)return Math.min(h,w-x);
  if(type===2&&x>=Math.ceil(w/2)&&y>=Math.floor(d/2))return 0;
  return h
 })}
}
function layerCounts(s){return Array.from({length:heightOf(s)},(_,i)=>s.h.filter(h=>h>i).length)}
function cubeTask(l){
 const w=rand(3,5),d=rand(2,4),h=rand(2,l===1?Math.min(w,4):4);
 return arrange(w,d,l,h)
}
function boxPlan(s,rad,top,offset,only){
 const co=top?1:Math.cos(rad),sn=top?0:Math.sin(rad);
 const sinEl=top?1:.493,cosEl=top?0:Math.sqrt(1-sinEl*sinEl);
 const project=(x,y,z=0)=>[x*co-y*sn,(x*sn+y*co)*sinEl-z*cosEl];
 const {w,d}=s;
 let shapes=[],bounds=[project(0,0),project(w,0),project(w,d),project(0,d)];
 const cell=(i,j,h)=>[[i,j,h],[i+1,j,h],[i+1,j+1,h],[i,j+1,h]].map(p=>project(...p));
 const depth=(i,j)=>i*sn+j*co;
 const ids=s.h.map((v,k)=>k).sort((a,b)=>depth(a%w,Math.floor(a/w))-depth(b%w,Math.floor(b/w)));
 const elevation=heightOf(s);
 for(let k of ids){
  const x=k%w,y=Math.floor(k/w);
  shapes.push({k,z:-1,face:0,points:cell(x,y,0)})
 }
 for(let z=0;z<elevation;z++){
  if(only&&z!==only-1)continue;
  for(const k of ids){
   const h=s.h[k];if(h<=z)continue;
   const x=k%w,y=Math.floor(k/w);
   const base=only?0:z*(1+offset);
   const p=cell(x,y,base),q=cell(x,y,base+1);
   const wall=(j,id)=>shapes.push({k,z,face:id,points:[p[j],p[(j+1)%4],q[(j+1)%4],q[j]]});
   const occupied=(i,j)=>i>=0&&j>=0&&i<w&&j<d&&s.h[i+j*w]>z;
   if(!top){
    if(Math.abs(sn)>1e-5&&!occupied(x+Math.sign(sn),y))wall(sn>0?1:3,sn*co>0?2:1);
    if(Math.abs(co)>1e-5&&!occupied(x,y+Math.sign(co)))wall(co>0?2:0,sn*co>0?1:2)
   }
   if(h===z+1||only||offset>0&&!top)shapes.push({k,z,face:0,points:q});
   bounds.push(...q)
  }
 }
 const xx=bounds.map(q=>q[0]),yy=bounds.map(q=>q[1]),x0=Math.min(...xx),y0=Math.min(...yy),dx=Math.max(...xx)-x0,dy=Math.max(...yy)-y0;
 return {shapes,box:[x0,y0,dx,dy]}
}
function showSolid(){
 const {shapes,box:[x,y,width,height]}=boxPlan(solid,spin*Math.PI/180,overhead,gap,chosenLayer);
 const fmtPt=q=>q.map(a=>a.toFixed(4)).join(',');
 const margin=.23;
 const items=shapes.map(({k,z,points,face})=>{
  const c=z<0?['#fff9db','','','#ba9769']:colors[z];
  const num=chosenLayer?Number(solid.h[k]>=chosenLayer):solid.h[k];
  const txt=overhead&&!face&&(z>=0||num===0)?`<text x="${points[0][0]+.5}" y="${points[0][1]+.67}" style="font-size:.5px;fill:${num?'#17344a':'#947d58'}" text-anchor="middle" pointer-events="none">${num}</text>`:'';
  const access=overhead&&!state.challenge&&!face&&(z>=0||num===0)?` role="button" aria-label="第 ${k%solid.w+1} 欄第 ${1+Math.floor(k/solid.w)} 行，有 ${num} 粒" tabindex="0"`:'';
  return `<polygon data-cell="${k}" data-layer="${z+1}" points="${points.map(fmtPt).join(' ')}" fill="${c[face]}" stroke="${c[3]}" stroke-linejoin="round" stroke-width="${z<0?.024:.036}"${access}/>${txt}`
 }).join('');
 const v=$('#solid');
 v.setAttribute('viewBox',[x-margin,y-margin,width+2*margin,height+2*margin].join(' '));
 v.setAttribute('aria-label',overhead?'俯視圖，各格顯示積木高度':chosenLayer?`只顯示第 ${chosenLayer} 層`:'單位立方體組成的立體，可拖動旋轉');
 v.dataset.angle=fmt(spin);v.innerHTML=items
}
function workshop(){
 return `<div class="workshop">${svg('0 0 1300 730',`<defs><pattern id="peg" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="11" cy="12" r="3" fill="#e1ae5f55"/></pattern></defs><rect width="1300" height="730" fill="url(#peg)"/>
 <g transform="translate(84 551) rotate(-17) scale(.89)">
 <rect x="-56" y="-44" width="112" height="88" rx="25" fill="#76d7c5" stroke="#1b6b67" stroke-width="5"/>
 <path d="M0-45V-72" stroke="#216758" stroke-width="6"/><circle cy="-73" r="11" fill="#f57859"/>
 <rect x="-43" y="-31" width="86" height="47" rx="18" fill="#23596b"/>
 ${face(0,-12,1.31,'#d9fef2')}<path d="M-24 29H24" stroke="#1b6b67" stroke-width="5" stroke-dasharray="4 6"/></g>`)}</div>`
}
function layers(){
 return `<div class="row layers">${btn('layer','全部','chip',0,'顯示全部層',`aria-pressed="${!chosenLayer}"`)}
 ${repeat(heightOf(solid),z=>btn('layer',z+1,'round',z+1,`第 ${z+1} 層`,`style="--ly:${colors[z][0]}" aria-pressed="${chosenLayer===z+1}"`))}</div>`
}
function totalDisplay(){
 const h=layerCounts(solid),c=chosenLayer;
 return `<div class="cubeMath">${c?`第 ${c} 層`:'體積'}　<b>${peekCount?(c?h[c-1]:volumeOf(solid)):'?'}</b> cm³</div>`
}
function editBlock(k){
 if(state.challenge||chosenLayer||!Number.isInteger(k)||k<0||k>=solid.h.length)return;
 const was=solid.h[k],after=clamp(was+(tool===0?1:-1),0,4);
 if(was===after){toast(after===4?'最多疊四層。':'這裏沒有積木。');return}
 undoStack.push(solid.h.slice());if(undoStack.length>80)undoStack.shift();
 solid.h[k]=after;drawAgain()
}
function startSolid(){solid={...baseSolid,h:baseSolid.h.slice()};spin=36;overhead=false;gap=0;chosenLayer=0;tool=0;peekCount=false;undoStack=[]}
function cubeSolution(){
 const counts=layerCounts(baseSolid),v=volumeOf(baseSolid);
 const line=baseSolid.h.every(h=>h===baseSolid.h[0])?`<p>長方體　${baseSolid.w} × ${baseSolid.d} × ${counts.length} = ${v}</p>`:'';
 return `<p>從底層向上數</p>${counts.join(' + ')} = ${v} cm³${line}`
}
run({
 init(){
  drag('#solid',(el,e)=>{
   if(animation)return;
   const k=e.target.dataset.cell,old=spin;
   let moved=false;
   function move(ev){
    const dx=ev.clientX-e.clientX;
    if(Math.hypot(dx,ev.clientY-e.clientY)>6)moved=true;
    if(!overhead&&moved){spin=old+dx*.62;showSolid()}
   }
   return {move,end(ev){
    move(ev);
    if(!moved&&k!==undefined)editBlock(+k)
   },cancel(){spin=old;showSolid()}}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.dataset.cell!==undefined&&[' ','Enter'].includes(e.key)){
    e.preventDefault();const k=+e.target.dataset.cell;editBlock(k);
    $(`#solid [data-cell="${k}"][tabindex]`)?.focus()
   }
  })
 },
 newRound(l,c){baseSolid=c?fresh(()=>cubeTask(l),baseSolid):arrange(4,3,1,3)},
 reset:startSolid,
 draw(){
  const c=state.challenge;
  stage.innerHTML=`${workshop()}<div class="cubeStage">
  <div class="blockView">
  <svg id="solid" xmlns="http://www.w3.org/2000/svg" class="drag" role="group"></svg>
  <div class="row cubeNav">
   ${btn('turn',icon('rotate'),'round',-90,'向左轉',overhead?'disabled':'')}
   ${btn('topView',imageLabel('grid',overhead?'立體':'俯視'),'btn','','',`aria-pressed="${overhead}"`)}
   ${btn('separate',gap?'合起':'分層','btn primary','','',`aria-pressed="${!!gap}"`)}
   ${btn('turn',icon('rotate'),'round',90,'向右轉',overhead?'disabled':'')}
  </div></div>
  <div class="cubeData">
   <div class="unitC"><i></i> = 1 cm³</div>
   ${layers()}
   ${c?`<p class="askCubes">整個立體的體積</p><div class="row cubeGuess">${field('cubeAnswer','體積')} cm³ ${btn('check','檢查','btn primary')}</div>`:
   `<div class="row resultC">${totalDisplay()}${btn('peek',icon(peekCount?'eyeoff':'eye'),'round','','顯示或隱藏體積')}</div>
   <div class="row">${segment('tool',['加一粒','減一粒'],tool,'拼積木')}${btn('undoBlock',icon('undo'),'round','','上一步',undoStack.length?'':'disabled')}</div>
   <div class="row buildOptions">${btn('example','換立體','btn yellow')}${btn('clearBlock','清空','btn')}</div>`}
   <div class="cubeHint">${overhead?'每格顯示該位置的粒數':chosenLayer?'現在只看其中一層':c?'左右拖動，從不同方向數':'左右拖動旋轉 · 點積木加減'}</div>
  </div></div>`;
  showSolid()
 },
 prompt:()=>'底層有被遮住的積木嗎？',
 action(k,n){
  if(k==='turn'){
   const a=spin;tween(450,t=>{spin=a+n*t;showSolid()});return
  }
  if(k==='check'){
   if(state.solved)return;
   if(numberOf('cubeAnswer')===volumeOf(solid)){feedback(true,`${layerCounts(solid).join(' + ')} = ${volumeOf(solid)} cm³`);$('#cubeAnswer').disabled=true}
   else feedback(false,chosenLayer?'還要計入其他層。':'逐層數，別忘記被遮住的積木。');
   return
  }
  if(!['topView','separate','layer','tool','peek','undoBlock','example','clearBlock'].includes(k))return;
  const answer=$('#cubeAnswer')?.value;
  stopAnimation();
  if(k==='topView'){overhead=!overhead;gap=0;chosenLayer=0}
  if(k==='separate'){
   overhead=false;chosenLayer=0;
   const start=gap,dest=gap?0:.79;
   tween(540,t=>{gap=start+(dest-start)*t;showSolid()},()=>{gap=dest;const v=$('#cubeAnswer')?.value;drawAgain();restore();if(state.challenge)$('#cubeAnswer').value=v});
   return
  }
  if(k==='layer'){chosenLayer=chosenLayer===n?0:n;gap=0}
  if(k==='tool'){tool=n;chosenLayer=0}
  if(k==='peek')peekCount=!peekCount;
  if(k==='undoBlock'&&undoStack.length){chosenLayer=0;solid.h=undoStack.pop()}
  if(k==='example'){baseSolid=fresh(()=>cubeTask(rand(0,2)),baseSolid);startSolid()}
  if(k==='clearBlock'){undoStack.push(solid.h.slice());solid.h.fill(0);chosenLayer=0;overhead=true;tool=0}
  function restore(){if(state.challenge){$('#cubeAnswer').value=answer;$('#cubeAnswer').disabled=state.solved}}
  drawAgain();restore()
 },
 solution:cubeSolution
})
