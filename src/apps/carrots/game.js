const namesB=['小兔','紅蘿蔔'],optionsB=['小兔多','一樣多','紅蘿蔔多'];
let qB,nB,spacingB,linksB,showB;
function spanB(n,row){
 const size=Math.min(row ? .9 : 1,(row?10:9)/n);
 const max=n>1?(n>=18?973:904):0;
 const min=n>=18?max:Math.min(max,(n-1)*Math.max(52,Math.ceil(size*(row?84:94)+3)));
 return {size,min,max}
}
function startB(n){return n.map((v,i)=>{const {min,max}=spanB(v,i);return i?min:max})}
function posB(n,span,i,row){
 const k=n[row];
 return [76+(k===1?0:i*span[row]/(k-1)),row?359:123,spanB(k,row).size]
}
function fruitB(n,span,i,links){
 const who=links[i];
 if(who===-1)return posB(n,span,i,1);
 const [x,y,s]=posB(n,span,who,0);
 return [x,y+114,.76*s]
}
function pairB(a,total,i,j){
 const next=a.slice();
 if(i<0||i>=a.length||j< -1||j>=total||j!==-1&&a.includes(j))return next;
 next[i]=j;return next
}
function assignB(links,total,once){
 const updated=links.slice();
 for(let i=0;i<total;i++){
  if(updated.includes(i))continue;
  const j=updated.indexOf(-1);
  if(j<0)break;
  updated[j]=i;
  if(once)break
 }
 return updated
}
function compareB([a,b]){return 1+Math.sign(b-a)}
function promptB(l){
 const a=rand(2,l===2?9:20),b=rand(0,3)===1?a:clamp(a+pick([-2,-1,1,2]),1,l===2?9:20);
 return {n:[a,b],l,answer:l===1?Number(a>b):compareB([a,b]),flip:!!rand(0,1)}
}
function nearestB(x,y){
 if(y<24||y>279)return -1;
 let idx=-1,min=63;
 for(let i=0;i<nB[0];i++){
  const d=Math.abs(posB(nB,spacingB,i,0)[0]-x);
  if(d<=min){idx=i;min=d}
 }
 return idx
}
function sliderB(i){
 const span=spacingB[i],{min,max}=spanB(nB[i],i);
 if(min>=max||state.solved||state.challenge&&qB.l===2)return '';
 return group(164+span,i?355:119,1,`<g class="handleB drag" tabindex="0" role="slider" aria-label="調整${namesB[i]}間距" aria-valuemin="${min}" aria-valuemax="${max}" aria-valuenow="${span}" data-i="${i}">
 <circle r="31" fill="#fff4b6" stroke="#93492b" stroke-width="5"/><path d="M-19 0H19M-9-10L-19 0-9 10M9-10L19 0 9 10" stroke="#86351c" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" fill="none"/></g>`)
}
function sceneB(){
 const pets=repeat(nB[0],i=>{
  const [x,y,z]=posB(nB,spacingB,i,0);
  const paired=linksB.includes(i);
  return `<g class="hareB" data-i="${i}">${paired?`<rect x="${x-46*z}" y="${y-z*76-7}" width="${92*z}" height="${z*117+120}" rx="${35*z}" fill="#fffbd0" stroke="#388e53" stroke-width="3" stroke-dasharray="9 6"/>`:''}
  ${rabbitB(x,y,z)}<rect x="${x-46*z}" y="${y-z*79}" width="${92*z}" height="${140*z}" fill="transparent"/></g>`
 });
 const carrots=repeat(nB[1],i=>{
  const [x,y,z]=fruitB(nB,spacingB,i,linksB);
  return `<g class="vegB drag" data-i="${i}" data-at="${linksB[i]}" role="button" tabindex="0" aria-label="${linksB[i]===-1?'配給一隻小兔':'取回'}紅蘿蔔" transform="translate(${x} ${y}) scale(${z})">
  ${carrotB(0,0)}<rect x="${-Math.max(39,25/z)}" y="${-Math.max(65,31/z)}" width="${Math.max(78,50/z)}" height="${Math.max(124,62/z)}" fill="transparent"/></g>`
 });
 return `${pets}${carrots}${sliderB(0)}${sliderB(1)}<g id="floatingB" pointer-events="none"></g>`
}
function refreshB(){
 $('#farmB').innerHTML=sceneB();
 const missing=linksB.includes(-1)&&linksB.filter(v=>v!==-1).length<nB[0];
 for(const el of $$('[data-act=oneB],[data-act=allB]'))el.disabled=!missing||state.solved;
 $('[data-act=undoB]').disabled=!linksB.some(v=>v!==-1)||state.solved
}
function toolsB(){
 return `<div class="row linksB">
 ${btn('undoB',icon('undo',25),'round',0,'放回全部紅蘿蔔')}
 ${btn('oneB',imageLabel('plus','配一對'),'btn')}
 ${btn('allB','全配好','btn primary')}
 </div>`
}
function boxB(){
 const test=state.challenge,l=qB.l;
 const controls=nB.map((num,i)=>`<div class="row countersB">${namesB[i]} ${stepper('countB'+i,num,1,20,namesB[i]+'數量')}</div>`).join('');
 const head=`<div class="row topB ${showB?'':'mysteryB'}">${controls}${btn('showB',imageLabel(showB?'eyeoff':'eye','數量'),'btn')}${btn('mixB',icon('dice',27),'round',0,'換一組')}</div>`;
 const heading=['哪一種較多？','每隻小兔分一條夠嗎？','每隻小兔最多分一條。'][l];
 const actions=l===2?btn('check','核對','btn yellow'):(l===1?['足夠','不夠']:optionsB).map((s,i)=>btn('guessB',s,'btn yellow',i)).join('');
 const result=showB?`<strong class="outB">${optionsB[compareB(nB)]}</strong>`:'';
 stage.innerHTML=`<div class="farmB">
 ${test?`<h2>${heading}</h2>`:head}
 <div class="landB">${svg('0 0 1110 427',fenceB()+'<g id="farmB"></g>','yardB')}</div>
 <div class="row actionB">${test?(l===2?btn('undoB',imageLabel('undo','重來'),'btn'):toolsB())+actions:toolsB()+result}</div>
 </div>`;
 $('.yardB').removeAttribute('aria-hidden');
 if(!showB)$$('.countersB output').forEach(el=>el.textContent='?');
 refreshB();
 if(state.solved)$$('.actionB button').forEach(b=>b.disabled=true)
}
function connectB(next,source){
 if(state.solved)return;
 if(state.challenge)clearResult();
 stopAnimation();
 const prev=linksB;
 linksB=next;
 refreshB();
 const changed=linksB.map((v,i)=>v!==prev[i]?i:-1).filter(v=>v!==-1);
 if(!changed.length)return;
 const items=changed.map(i=>{
  const from=source||fruitB(nB,spacingB,i,prev),to=fruitB(nB,spacingB,i,linksB);
  return {from,to,g:$('.vegB[data-i="'+i+'"]')}
 });
 tween(500,t=>{
  items.forEach(({from,to,g})=>{
   const [x,y,z]=from.map((v,j)=>v+t*(to[j]-v));
   g.setAttribute('transform',`translate(${x} ${y-23*Math.sin(Math.PI*t)}) scale(${z})`)
  })
 })
}
function handB(i,x,y,dragged){
 const old=linksB[i],j=dragged?(y>279?-1:nearestB(x,y)):old>=0?-1:Array.from({length:nB[0]},(_,a)=>a).find(a=>!linksB.includes(a));
 if(j===undefined||j!==-1&&linksB.includes(j)&&j!==old){
  toast('每隻小兔只配一條。');refreshB();return
 }
 const s=fruitB(nB,spacingB,i,linksB)[2];
 connectB(pairB(linksB,nB[0],i,j),dragged?[x,y,s]:null)
}
function answerB(n){
 if(state.solved)return;
 stopAnimation();refreshB();
 const paired=linksB.filter(k=>k>=0).length;
 const ok=qB.l===2?paired===Math.min(...nB):n===qB.answer;
 const msg=nB[0]===nB[1]?'剛好每隻一條，兩邊一樣多。':nB[0]>nB[1]?'還有小兔沒分到，小兔較多。':'紅蘿蔔還有剩，紅蘿蔔較多。';
 if(ok)linksB=assignB(linksB,nB[0],false);
 feedback(ok,ok?msg:qB.l===2?'還可以再配一對。':'一隻配一條，看看哪邊有剩。');
 if(ok)boxB()
}
run({
 init(){
  drag('.handleB',(el,e)=>{
   if(state.solved)return;
   stopAnimation();
   const i=+el.dataset.i,svg=$('.yardB'),x=pointAt(svg,e).x,prev=spacingB[i],{min,max}=spanB(nB[i],i);
   const move=ev=>{spacingB[i]=clamp(Math.round(prev+pointAt(svg,ev).x-x),min,max);refreshB()};
   return {move,end:move,cancel(){spacingB[i]=prev;refreshB()}}
  });
  drag('.vegB',(el,e)=>{
   if(state.solved)return;
   stopAnimation();
   const i=+el.dataset.i,svg=$('.yardB'),first=pointAt(svg,e);
   let moving=false;
   return {move:ev=>{
    const p=pointAt(svg,ev);
    if(!moving&&Math.hypot(p.x-first.x,p.y-first.y)<7)return;
    moving=true;el.style.visibility='hidden';
    $('#floatingB').innerHTML=carrotB(p.x,p.y,.86,-13);
    const j=nearestB(p.x,p.y);
    $$('.hareB').forEach(g=>g.classList.toggle('litB',+g.dataset.i===j))
   },end:ev=>{const p=pointAt(svg,ev);handB(i,p.x,p.y,moving)},cancel:refreshB}
  });
  stage.addEventListener('keydown',e=>{
   if(state.solved)return;
   const i=+e.target.dataset.i;
   if(e.target.matches('.vegB')&&['Enter',' '].includes(e.key)){e.preventDefault();handB(i,0,0,false)}
   if(e.target.matches('.handleB')&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();const {min,max}=spanB(nB[i],i);
    spacingB[i]=clamp(spacingB[i]+(e.key==='ArrowLeft'?-48:48),min,max);
    refreshB();$$('.handleB').find(el=>+el.dataset.i===i)?.focus()
   }
  })
 },
 newRound(l,c){qB=c?fresh(()=>promptB(l),qB):{l:0,n:[7,7]}},
 reset(){
  nB=qB.n.slice();spacingB=startB(nB);
  if(qB.flip)spacingB=nB.map((v,i)=>spanB(v,i)[i?'max':'min']);
  linksB=Array(nB[1]).fill(-1);showB=false
 },
 draw:boxB,
 prompt:()=>qB.l===2?'拖一拖，直到不能再配。':'可以先試一隻配一條。',
 action(k,n){
  if(state.solved)return;
  if(k==='guessB'||k==='check'){answerB(n);return}
  if(k==='oneB'||k==='allB'||k==='undoB'){
   connectB(k==='undoB'?Array(nB[1]).fill(-1):assignB(linksB,nB[0],k==='oneB'));return
  }
  stopAnimation();
  if(k==='showB')showB=!showB;
  else{
   if(k==='mixB')nB=fresh(()=>promptB(0).n,nB);
   if(k==='countB0'||k==='countB1'){const i=+k.slice(-1);nB[i]=clamp(nB[i]+n,1,20)}
   spacingB=startB(nB);linksB=Array(nB[1]).fill(-1)
  }
  boxB()
 },
 solution(){
  const [a,b]=nB;
  return svg('0 0 1100 256',repeat(Math.max(a,b),i=>{
   const dx=Math.min(100,1030/Math.max(a,b)),x=550+(i-(Math.max(a,b)-1)/2)*dx,z=Math.min(.9,dx/103);
   return (i<a?rabbitB(x,72,z):'')+(i<b?carrotB(x,194,z):'')
  }))+'<p>小兔 '+a+' 隻，紅蘿蔔 '+b+' 條。</p>'+optionsB[compareB(nB)]
 }
})
