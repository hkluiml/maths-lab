
const sumM=v=>v.reduce((a,b)=>a+b,0);
const meanM=v=>sumM(v)/v.length;
const towerColor=['#f98c56','#319dba','#8367c1','#189c80','#d55979'];
const presetsM=[[9,3,6,2],[8,4,0,8],[7,2,9,4],[8,3,3,5,1]];
let meanQ,heights,startH,selectH,meanLine,balanced,editH,exampleH;
function meanTask(level){
 let a;
 const n=level===0?4:pick([4,5]);
 do{
  a=Array.from({length:n},()=>rand(level===1?1:0,10));
  if(level===1)a[rand(0,n-1)]=0;
 }while(level===2?Number.isInteger(meanM(a)):
  !Number.isInteger(meanM(a))||Math.max(...a)-Math.min(...a)<3||a.reduce((s,x)=>s+Math.abs(x-meanM(a)),0)>14);
 return {level,a}
}
function transferM(h,i,j){
 let a=h.slice();
 if(i<0||j<0||i===j||!a[i]||a[j]>=10)return a;
 a[i]--;a[j]++;return a
}
function movingHeights(h,t){
 const m=meanM(h);
 return h.map(v=>v+(m-v)*t)
}
function stackM(i,d){
 const n=Math.ceil(d-1e-8);
 return repeat(n,j=>`<span class="floorM" style="height:${10*Math.min(1,d-j)}%;bottom:${10*j}%">
 ${j===n-1&&d-j>.6?svg('-32 -12 64 26',face(0,1,1,'#103a51'),'faceM'):'<i></i>'}</span>`)
}
function cityM(){
 return `<div class="skylineM">${svg('0 0 1340 620',`${cloud(245,167,1.68,'#fffa')}${cloud(1048,89,2.05,'#fffb')}
 <circle cx="1240" cy="127" r="54" fill="#fff2a6"/>
 ${repeat(22,i=>{
  const h=(i*191%160)+90;
  return group(i*66,610-h,1,`<rect width="74" height="${h+10}" fill="${i%2?'#74bcca':'#69adc7'}"/><rect width="48" x="12" y="-10" height="11" fill="#69adc7"/>${repeat(8,j=>`<path d="M9 ${21+j*26}h56" stroke="#bce4e9" stroke-dasharray="12 8" stroke-width="9"/>`)}`)
 })}
 <path d="M0 530Q224 424 461 516T930 512Q1173 423 1340 505V630H0" fill="#53b48a"/>
 <path d="M0 570Q323 593 643 562T1340 547V630H0" fill="#b6d889"/>`)}</div>`
}
function towerReadout(){
 const m=meanM(heights),c=state.challenge;
 return `<span>總數 <b id="totalM">${sumM(heights)}</b></span>
 <span>共 <b>${heights.length}</b> 欄</span>
 ${!c||state.solved?`<span>平均數 <b id="readM">${meanLine||state.solved?fmt(m,2):'？'}</b></span>`:''}`
}
function meanDraw(){
 const c=state.challenge,free=(!c||meanQ.level===0)&&!balanced&&!state.solved;
 const m=meanM(heights),data=balanced?heights.map(()=>m):heights;
 const names='甲乙丙丁戊';
 const column=(v,i)=>`<div class="townColumn" style="--tone:${towerColor[i]}">
 <div class="columnM ${free&&!editH?'drag':''}" data-tower="${i}" ${free&&!editH?`role="button" tabindex="0"`:''} aria-label="${names[i]}欄 ${fmt(v,2)} 層">
 <span class="topLabel" style="bottom:${v*10}%">${fmt(v,2)}</span>
 <div class="blocksM">${stackM(i,v)}</div></div>
 <b class="nameM">${names[i]}</b>
 ${editH?`<div class="row editRowM">${[-1,1].map(s=>btn('heightM',icon(s<0?'minus':'plus',20),'round',(i+1)*s,names[i]+(s>0?'加一':'減一'),v+s>10||v+s<0?'disabled':'')).join('')}</div>`:''}
 </div>`;
 stage.innerHTML=`${cityM()}<div class="meanSpace">
 <div class="meanTop">${towerReadout()}</div>
 <div class="cityPlot ${editH?'editingM':''}">
 <div class="boardM">
 ${repeat(11,i=>`<div class="lineM" style="bottom:${10*i}%"><b>${i}</b></div>`)}
 <div class="meanLine" style="bottom:${m*10}%" ${meanLine||state.solved?'':'hidden'}></div>
 ${data.map(column).join('')}
 </div></div>
 ${c?`<div class="row testMean">${meanQ.level===0?'':`平均數 ${field('ansM','平均數',4,true)}`}${btn('check','檢查','btn primary')}</div>`:
 `<div class="meanCtrls">
 ${segment('sampleM',['高低塔','空一欄','半層','五座塔'],exampleH,'數據例子')}
 <div class="row meanActions">
 ${btn('editM',editH?'改好了':'改數據','btn')}
 ${btn('showM',meanLine?'藏平均線':'平均線','btn yellow')}
 ${btn('equalM',balanced?'回到原圖':'自動分配','btn primary')}</div></div>`}
 </div>`;
 updatePick()
}
function updatePick(){
 $$('[data-tower]').forEach((el,i)=>{el.classList.toggle('pickedM',i===selectH);if(el.hasAttribute('role'))el.setAttribute('aria-pressed',String(i===selectH))})
}
function sendHeight(i,j){
 const before=heights,old=$$('.columnM');
 heights=transferM(heights,i,j);
 if(before[i]===heights[i]){
  if(i!==j)toast('選一座未滿的塔。');
  selectH=-1;return updatePick()
 }
 const source=old[i].querySelector('.floorM:last-child').getBoundingClientRect();
 selectH=-1;meanDraw();
 const tile=$$('.columnM')[j].querySelector('.floorM:last-child'),to=tile.getBoundingClientRect();
 const dx=source.left-to.left,dy=source.top-to.top;
 if(!reduce())tile.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx/2}px,${Math.min(0,dy)-34}px)`},{transform:'none'}],{duration:430,easing:'ease-in-out'})
}
function tapColumn(i){
 if(selectH!==-1)return sendHeight(selectH,i);
 if(heights[i]<=0)return toast('先選有積木的塔。');
 selectH=i;updatePick()
}
function resetCity(){heights=startH.slice();selectH=-1;meanLine=editH=balanced=false}
function equalM(){
 selectH=-1;editH=false;
 if(balanced){balanced=false;meanLine=false;meanDraw();return}
 balanced=true;meanLine=true;meanDraw();
 const tiles=$$('.blocksM'),labels=$$('.topLabel');
 tween(1050,t=>{
  const a=movingHeights(heights,t);
  a.forEach((v,i)=>{
   tiles[i].innerHTML=stackM(i,v);
   labels[i].style.bottom=10*v+'%';
   labels[i].textContent=t<1?'':fmt(v,2)
  })
 })
}
function verifyMean(){
 if(!state.challenge||state.solved)return;
 const m=meanM(heights);
 if(!meanQ.level){
  if(heights.some(x=>x!==m))return feedback(false,'把高塔的一層移到矮塔。')
 }else{
  const x=numberOf('ansM');
  if(!Number.isFinite(x))return feedback(false,'先填上平均數。');
  if(Math.abs(x-m)>1e-8)return feedback(false,meanQ.level===1?'空欄也要計在欄數裏。':'用總數除以欄數，可有小數。')
 }
 selectH=-1;feedback(true,`平均每欄 ${fmt(m,2)} 層！`);meanDraw();
 if($('#ansM')){$('#ansM').value=fmt(m,2);$('#ansM').disabled=true}
}
run({
 init(){
  drag('.columnM.drag',(el,e)=>{
   stopAnimation();const i=+el.dataset.tower,x=e.clientX,y=e.clientY;
   const columns=$$('.columnM'),bands=columns.map(a=>a.getBoundingClientRect());
   const which=ev=>bands.findIndex(r=>ev.clientX>=r.x&&ev.clientX<r.right&&ev.clientY>=r.y-32&&ev.clientY<=r.bottom+38);
   let shift=false;
   const move=ev=>{
    shift=shift||Math.hypot(x-ev.clientX,y-ev.clientY)>9;
    if(!shift)return;
    columns.forEach((a,k)=>a.classList.toggle('targetM',k===which(ev)));
    const top=el.querySelector('.floorM:last-child');
    if(top)top.style.transform=`translate(${ev.clientX-x}px,${ev.clientY-y}px)`
   };
   const clear=()=>{columns.forEach(a=>a.classList.remove('targetM'));const t=el.querySelector('.floorM:last-child');if(t)t.style.transform=''};
   return {move,end(ev){
    clear();const j=which(ev);
    if(shift){if(j>=0&&j!==i&&heights[i]>0)sendHeight(i,j)}
    else tapColumn(i)
   },cancel:clear}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.matches('.columnM.drag')&&['Enter',' '].includes(e.key)){e.preventDefault();tapColumn(+e.target.dataset.tower)}
  })
 },
 newRound(l,c){meanQ=c?fresh(()=>meanTask(l),meanQ):{a:presetsM[0]}},
 reset(){exampleH=0;startH=meanQ.a;resetCity()},
 draw:meanDraw,
 prompt:()=>meanQ.level===0?'把積木移到每座塔一樣高。':'平均每欄有多少層？',
 action(k,n){
  stopAnimation();
  if(k==='sampleM'){exampleH=n;startH=presetsM[n];resetCity();drawAgain()}
  if(k==='showM'){meanLine=!meanLine;drawAgain()}
  if(k==='editM'){editH=!editH;balanced=false;selectH=-1;drawAgain()}
  if(k==='heightM'){const i=Math.abs(n)-1;heights[i]=clamp(heights[i]+Math.sign(n),0,10);exampleH=-1;drawAgain()}
  if(k==='equalM')equalM();
  if(k==='check')verifyMean()
 },
 solution(){
  const a=meanQ.a;
  return `<p>${a.join(' + ')} = ${sumM(a)}</p><p>共 ${a.length} 欄。${a.includes(0)?'數值為 0 也算一欄。':''}</p>${sumM(a)} ÷ ${a.length} = ${fmt(meanM(a),2)}`
 }
})
