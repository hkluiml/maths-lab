let mirrorTask,axis,ink,board,autoPair,amount,backups,inspectPair;
const axes=['M12 2V22','M2 12H22','M3 3 21 21','M3 21 21 3'].map(d=>svg('0 0 24 24',`<path d="${d}" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>`)),axisLabels=['直軸','橫軸','左上至右下','左下至右上'];
const tiles=['#fffdf7','#ed6686','#509dd8','#50b486','#ffbb46','#9464cd'];
const border=['#c1d9d2','#ac3559','#2766a2','#267e68','#ba7429','#6640a5'];
const blank=()=>Array(64).fill(0);
function reflected(i,a){
 const x=i%8,y=Math.floor(i/8);
 return [(7-x)+8*y,x+8*(7-y),y+8*x,7-y+8*(7-x)][a]
}
function sideOf(i,a){
 const x=i%8,y=Math.floor(i/8);
 return Math.sign([x-3.5,y-3.5,x-y,x+y-7][a])
}
function seedArt(){
 const pic=['122.','1221','.122','..12','..33','.241','.111','..2.'];
 const m=blank();
 for(let j=0;j<8;j++)for(let i=0;i<4;i++)m[j*8+i]=m[j*8+7-i]=Number(pic[j][i])||0;
 for(let p of [19,27,35,43,51])m[p]=m[reflected(p,0)]=5;
 return {a:0,art:m}
}
function halfWing(l){
 const a=l<2?l:rand(2,3);
 const cells=shuffled(Array.from({length:64},(_,i)=>i).filter(i=>sideOf(i,a)<0));
 const n=rand(5,10),art=blank();
 for(let p of cells.slice(0,n))art[p]=1;
 if(a>=2)art[a===2?27:28]=1;
 return {a,art}
}
function differentCells(board,a){
 return board.flatMap((v,i)=>sideOf(i,a)>0&&v!==board[reflected(i,a)]?[i]:[])
}
function axisLine(k){
 const path=['M4-.14V8.14','M-.14 4H8.14','M-.1-.1 8.1 8.1','M-.1 8.1 8.1-.1'][k];
 return `<path d="${path}" stroke="white" stroke-width=".13" fill="none"/><path d="${path}" stroke="#7b245e" stroke-width=".074" fill="none" stroke-dasharray=".21 .125"/>`
}
function foldMatrix(k,f){
 const c=Math.cos(f*Math.PI),m=(1+c)/2,v=(1-c)/2;
 return [[c,0,0,1,(1-c)*4,0],[1,0,0,c,0,(1-c)*4],[m,v,v,m,0,0],[m,-v,-v,m,8*v,8*v]][k]
}
function tileAt(n,i,cls){
 const x=i%8,y=Math.floor(i/8),locked=state.challenge&&sideOf(i,axis)<=0;
 return `<g class="${cls}" transform="translate(${x} ${y})"><rect x=".028" y=".028" width=".944" height=".944" rx=".13" fill="${n?tiles[n]:locked?'#eaf3ec':tiles[0]}" stroke="${border[n]}" stroke-width=".031"/>
 ${n?'<path d="M.15 .31Q.15 .15 .32 .15H.53" stroke="#fff8" stroke-linecap="round" stroke-width=".077" fill="none"/>':''}</g>`
}
function refreshMirror(){
 const flaps=foldMatrix(axis,amount);
 const diff=differentCells(board,axis);
 $('#glass').innerHTML=board.map((v,i)=>tileAt(amount>0&&sideOf(i,axis)<0?0:v,i,'fixed')).join('')+
 (amount>0?`<g id="flap" transform="matrix(${flaps.join(' ')})" opacity=".74">
 ${board.map((n,i)=>sideOf(i,axis)<0?tileAt(n,i,'moving'):'').join('')}</g>`:'')+
 axisLine(axis)+(inspectPair||amount>.999?diff.map(i=>group(i%8+.5,Math.floor(i/8)+.5,1,`<g stroke="#822047" stroke-width=".064" fill="none"><circle r=".34" fill="#fff3cb" />${board[i]?'<path d="M-.14-.14 .14 .14M.14-.14-.14 .14"/>':'<circle r=".1" fill="#c1564c"/>'}</g>`)).join(''):'');
 $$('#pad button').forEach((b,i)=>{
  b.setAttribute('aria-label',`第 ${Math.floor(i/8)+1} 行第 ${i%8+1} 格，${['空白','粉紅','藍','綠','黃','紫'][board[i]]}${state.challenge&&sideOf(i,axis)<=0?'，題目':''}`);
  b.setAttribute('aria-pressed',board[i]!==0)
 });
 $('[data-act=unpaint]').disabled=!backups.length||state.solved;
 $('[data-act=foldIt]').textContent=amount>.999?'打開':'摺合';
 $('#foldRange').value=Math.round(amount*100);
 $('#artboard').classList.toggle('folded',amount>0);
 if($('#mirrorNote'))$('#mirrorNote').textContent=amount>.999?(diff.length?'有 '+diff.length+' 對未重合。':board.some(Boolean)?'兩邊完全重合！':'先畫一個圖案。'):amount>0?'沿虛線摺合':autoPair?'畫一格，另一邊會跟着畫。':'試把兩邊畫成對稱。'
}
function pushDrawing(m=board){backups.push(m.slice());if(backups.length>72)backups.shift()}
function plot(i,v){
 if(i<0||i>=64||state.solved||state.challenge&&sideOf(i,axis)<=0)return false;
 board[i]=v;
 if(autoPair)board[reflected(i,axis)]=v;
 return true
}
function touchCell(i){
 if(state.solved)return;
 if(amount>0){stopAnimation();amount=0;refreshMirror();return}
 if(state.challenge&&sideOf(i,axis)<=0){toast('在虛線的另一邊畫。');return}
 pushDrawing();plot(i,board[i]===ink?0:ink);
 inspectPair=false;refreshMirror();clearResult()
}
function setFolding(n){amount=clamp(n,0,1);refreshMirror()}
function gardenDecor(){
 const flower=(x,y,z,c)=>group(x,y,z,`${repeat(6,i=>group(0,0,1,`<ellipse cy="-38" rx="20" ry="30" fill="${c}"/>`,i*60))}<circle r="31" fill="#ffd671" stroke="#eb9451" stroke-width="3"/>${face(0,0,.93)}`);
 const fly=(x,y,z,c)=>group(x,y,z,`<g stroke="#485065" stroke-width="4">${[-1,1].map(k=>`<g transform="scale(${k} 1)"><path d="M0 0Q-4-47-45-49" fill="none" stroke-linecap="round"/><path d="M-4 0C-106-121-121 11-64 18C-116 49-38 116-4 17Z" fill="${c}"/><circle cx="-62" cy="-15" r="15" fill="white" stroke="none"/><circle cx="-49" cy="43" r="10" fill="#fff4ae" stroke="none"/></g>`).join('')}<ellipse rx="14" ry="42" cy="17" fill="#61516a"/></g>`,-22);
 return `<div class="meadow">${svg('0 0 1400 711',`${cloud(89,117,1.4)}${cloud(1268,232,1.7,'#fff9')}
 ${fly(1264,106,.73,'#ed7596')}${fly(90,209,.55,'#8d7bdb')}${flower(1340,572,1.03,'#ff977a')}${flower(1261,638,.73,'#ec91be')}${flower(96,604,.88,'#f785ac')}`)}</div>`
}
function drawMirror(){
 stage.innerHTML=`${gardenDecor()}<div class="mirrorRoom">
 <div id="artboard"><svg viewBox="0 0 8 8" id="glass" aria-hidden="true"></svg>
 <div id="pad" class="drag" aria-label="八乘八方格畫板" role="group">${repeat(64,i=>`<button data-pixel="${i}"></button>`)}</div></div>
 <div class="studio">
 ${state.challenge?'<h2>補畫另一半</h2>':`<div class="row axisBtns">${axes.map((v,j)=>btn('axis',v,'btn',j,axisLabels[j],`aria-pressed="${axis===j}"`)).join('')}</div>
 <div class="row pens">${tiles.slice(1).map((c,i)=>btn('brush','<i></i>','round',i+1,['粉紅','藍','綠','黃','紫'][i],`style="--paint:${c}" aria-pressed="${ink===i+1}"`)).join('')}
 ${btn('brush',icon('eraser'),'round',0,'擦膠',`aria-pressed="${ink===0}"`)}</div>
 ${segment('pair',['自己畫','對稱畫'],+autoPair,'畫法')}`}
 <div class="row crease">${btn('foldIt','摺合','btn primary')}<input id="foldRange" type="range" min="0" max="100" aria-label="摺合程度"></div>
 <div class="row">${btn('unpaint',icon('undo'),'round','','復原')}${btn('wipe',imageLabel('clear','清空'),'btn')}${state.challenge?btn('check','檢查','btn yellow'):btn('wing','蝴蝶','btn yellow')}</div>
 ${state.challenge?'':'<p id="mirrorNote" role="status"></p>'}
 </div></div>`;
 refreshMirror()
}
function mirrorReset(){
 axis=mirrorTask.a;board=mirrorTask.art.slice();ink=1;autoPair=!state.challenge;amount=0;backups=[];inspectPair=false
}
function mirrorCheck(){
 const diff=differentCells(board,axis);
 stopAnimation();amount=0;inspectPair=true;
 const ok=diff.length===0;
 feedback(ok,ok?'沿虛線摺起來，剛好重合！':diff.some(i=>!board[i])?'看看圈起來的格，還欠哪一格？':'有些格多塗了，點一下擦掉。');
 refreshMirror()
}
run({
 init(){
  drag('#pad',(el,e)=>{
   if(state.solved)return;
   stopAnimation();
   if(amount>0){amount=0;refreshMirror();return}
   const r=el.getBoundingClientRect(),index=ev=>{
    const x=Math.floor(8*(ev.clientX-r.x)/r.width),y=Math.floor(8*(ev.clientY-r.y)/r.height);
    return x<0||y<0||x>=8||y>=8?-1:y*8+x
   };
   const begin=board.slice(),p=index(e),v=board[p]===ink?0:ink;
   if(p<0||state.challenge&&sideOf(p,axis)<=0){toast('在虛線的另一邊畫。');return}
   let prev=p,changed=false;
   function move(ev){
    const i=index(ev);if(i===-1)return;
    const x=prev%8,y=Math.floor(prev/8),dx=i%8-x,dy=Math.floor(i/8)-y;
    const n=Math.max(Math.abs(dx),Math.abs(dy),1);
    for(let j=0;j<=n;j++)if(plot(Math.round(x+dx*j/n)+8*Math.round(y+dy*j/n),v))changed=true;
    prev=i;refreshMirror()
   }
   inspectPair=false;clearResult();move(e);
   return {move,end(ev){move(ev);if(changed)pushDrawing(begin);refreshMirror()},cancel(){board=begin;refreshMirror()}}
  });
  stage.addEventListener('click',e=>{if(!e.detail&&e.target.dataset.pixel!==undefined)touchCell(+e.target.dataset.pixel)});
  stage.addEventListener('input',e=>{if(e.target.id==='foldRange'){stopAnimation();setFolding(+e.target.value/100)}})
 },
 newRound(l,c){mirrorTask=c?fresh(()=>halfWing(l),mirrorTask):seedArt()},
 reset:mirrorReset,draw:drawMirror,
 action(k,n){
  if(k==='foldIt'){const start=amount,to=amount>.999?0:1;tween(940,t=>setFolding(start+t*(to-start)));return}
  if(state.solved)return;
  if(k==='check'){mirrorCheck();return}
  if(!['axis','brush','pair','wipe','unpaint','wing'].includes(k))return;
  stopAnimation();amount=0;inspectPair=false;clearResult();
  if(k==='axis')axis=n;
  if(k==='brush')ink=n;
  if(k==='pair')autoPair=!!n;
  if(k==='wipe'){pushDrawing();board=state.challenge?mirrorTask.art.slice():blank()}
  if(k==='unpaint'&&backups.length)board=backups.pop();
  if(k==='wing'){mirrorReset()}
  drawAgain()
 },
 prompt:()=>'對應的格離虛線一樣遠。',
 solution:()=>`<p>沿虛線摺疊時，每對格子會重合。</p>${svg('-.3 -.3 8.6 8.6',board.map((_,i)=>tileAt(mirrorTask.art[sideOf(i,axis)>0?reflected(i,axis):i],i,'answerTile')).join('')+axisLine(axis),'mirrorSolution')}`
})
