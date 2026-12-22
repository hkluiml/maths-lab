const gridM=[[ [0,0],[2,0],[0,2] ],[[0,0],[2,0],[2,2],[0,2]],[[0,1],[1,0],[2,1],[2,3],[0,3]],[[0,1],[1,0],[3,0],[4,1],[3,2],[1,2]],[[0,0],[2,0],[2,2],[0,2]]];
const namesM=['三角形','四邊形','五邊形','六邊形','圓形'],widthM=16,heightM=8;
const pxM=x=>30+x*63;
const shiftM=(p,x,y)=>p.map(([a,b])=>[a+x,b+y]);
function rectM(p){
 const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]);
 const x=Math.min(...xs),y=Math.min(...ys);
 return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y}
}
function moveM(p,x,y){
 const b=rectM(p);
 return shiftM(p,clamp(Math.round(x),0,16-b.w)-b.x,clamp(Math.round(y),0,8-b.h)-b.y)
}
function rotateM(p,r=1,flip=false){
 const {x,y}=rectM(p);
 let q=flip?p.map(([u,v])=>[-u,v]):p;
 for(let i=0;i<r;i++)q=q.map(([u,v])=>[-v,u]);
 return moveM(q,x,y)
}
const tileM=(k,x,y,r=0,color=k)=>({p:moveM(rotateM(gridM[k],r),x,y),color,disc:k===4});
function composeM(l,n,turn,twist){
 const t=(x,y,r,c=0)=>tileM(0,x,y,r,c),s=(x,y)=>tileM(1,x,y,0,2);
 let solution;
 if(l===1){
  solution=[
   [t(0,0,2),t(2,0,3,1),s(1,2)],
   [t(0,0,2),s(2,0),t(4,0,3,1)],
   [s(0,0),t(2,0,0),t(0,2,0,1)]
  ][n]
 }else{
  solution=[[t(0,0,0),t(0,0,2,1)],[t(0,0,2),t(2,0,3,1)],[t(0,0,2),t(2,0,0,1)]][n]
 }
 const rotate=([x,y])=>[-y,x];
 for(let i=0;i<turn;i++)solution=solution.map(a=>({...a,p:a.p.map(rotate)}));
 const b=rectM(solution.flatMap(a=>a.p));
 const dx=11-Math.floor(b.w/2)-b.x,dy=4-Math.floor(b.h/2)-b.y;
 solution=solution.map(a=>({...a,p:shiftM(a.p,dx,dy)}));
 const pieces=l===2?[s(2,3)]:solution.map((a,i)=>({...a,p:moveM(rotateM(a.p,l===0?0:(twist+i)%4),i===2?4:1,i===2?3:i===0?1:5)}));
 return {l,n,turn,twist,solution,pieces}
}
function puzzleM(l){
 return composeM(l,rand(l===2?1:0,2),rand(0,3),l===0?0:rand(0,3))
}
function insideM(p,x,y){
 let yes=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[c,d]=p[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes
 }
 return yes
}
// Every allowed edge follows a grid line or diagonal. The four triangles
// per cell are indivisible, so their occupancy is an exact coverage test.
function maskM(tiles){
 let overlap=false;
 const keys=new Set();
 for(const {p,disc} of tiles){
  if(disc)return {overlap:true,keys};
  const b=rectM(p);
  for(let x=b.x;x<b.x+b.w;x++)for(let y=b.y;y<b.y+b.h;y++){
   for(const [a,d] of [[2,1],[3,2],[2,3],[1,2]])if(insideM(p,x+a/4,y+d/4)){
    const k=(4*x+a)*36+4*y+d;
    if(keys.has(k))overlap=true;
    keys.add(k)
   }
  }
 }
 return {overlap,keys}
}
function checkM(pieces,solution){
 const a=maskM(pieces),b=maskM(solution);
 if(a.overlap)return 'overlap';
 return a.keys.size===b.keys.size&&Array.from(a.keys).every(x=>b.keys.has(x))?'ok':'outside'
}
function borderM(pieces){
 const segments=new Map();
 for(const {p} of pieces){
  const pts=boundaryM(p);
  pts.forEach((a,i)=>{
   const b=pts[(i+1)%pts.length],k=[a.join(','),b.join(',')].sort().join(' ');
   if(segments.has(k))segments.delete(k);else segments.set(k,`M${a.map(pxM)}L${b.map(pxM)}`)
  })
 }
 return Array.from(segments.values()).join('')
}
function boundaryM(p){
 return p.flatMap(([x,y],i)=>{
  const [u,v]=p[(i+1)%p.length],m=Math.max(Math.abs(x-u),Math.abs(y-v));
  return Array.from({length:m},(_,k)=>[x+(u-x)*k/m,y+(v-y)*k/m])
 })
}
const crossM=([x,y],[s,t],[u,v])=>(s-x)*(v-y)-(t-y)*(u-x);
function chopM(p,i,j){
 const b=boundaryM(p),a=b[i],d=b[j];
 if(!a||!d||i===j)return null;
 const x=Math.abs(a[0]-d[0]),y=Math.abs(a[1]-d[1]);
 if(x&&y&&x!==y)return null;
 const side=p.map(q=>crossM(a,d,q));
 if(!side.some(n=>n>0)||!side.some(n=>n<0))return null;
 const cut=(i,j)=>{
  const seq=i<j?b.slice(i,j+1):b.slice(i).concat(b.slice(0,j+1));
  return seq.filter((pt,k)=>!k||k===seq.length-1||crossM(seq[k-1],pt,seq[k+1])!==0)
 };
 return [cut(i,j),cut(j,i)]
}
const availableM=(p,i)=>boundaryM(p).map((_,j)=>j).filter(j=>chopM(p,i,j));
let cardM,piecesM,currentM,historyM,cutModeM,firstM,clueM,orderM;
const copyM=a=>JSON.parse(JSON.stringify(a));
let exampleM;
function sceneM(n){
 if(n===1)return [
  tileM(2,3,1,0,1),tileM(2,5,1,0,0),tileM(2,7,1,0,1),
  tileM(1,3,4,0,1),{p:[[5,4],[7,4],[7,6],[5,6]],color:4,smile:true},tileM(1,7,4,0,1),
  tileM(0,10,2,2,2),tileM(0,12,2,3,2),{p:[[11,4],[13,4],[13,6],[11,6]],color:0},
  {...tileM(4,13,0,0,0),smile:true}
 ];
 if(n===2)return [
  {p:[[2,2],[5,2],[5,5],[2,5]],color:2},tileM(1,6,3,0,1),tileM(1,8,3,0,0),
  {p:[[10,1],[13,1],[13,5],[10,5]],color:3,smile:true}, {p:[[1,1],[6,1],[6,2],[1,2]],color:1},
  {p:[[6,2],[10,2],[10,3],[6,3]],color:1},tileM(4,2,5,0,4),tileM(4,6,5,0,4),tileM(4,10,5,0,4),
  tileM(0,13,3,3,1)
 ];
 return [
  {p:[[4,4],[7,1],[7,4]],color:1},{p:[[7,1],[10,4],[7,4]],color:0},
  {p:[[3,4],[11,4],[9,6],[5,6]],color:2,smile:true},
  {...tileM(4,12,1,0,0),smile:true},{...tileM(2,12,5,1,3),smile:true},{p:[[11,5],[12,6],[11,7]],color:5,disc:false},
  {p:[[1,2],[3,2],[4,3],[3,4],[1,4],[0,3]],color:4,smile:true}
 ]
}
function saveM(){
 historyM.push(copyM([piecesM,currentM,orderM,exampleM]));
 if(historyM.length>40)historyM.shift()
}
function stopCutM(){cutModeM=false;firstM=-1}
function pickM(i){
 orderM=orderM.filter(j=>j!==i);
 if(i>=0)orderM.push(i);
 currentM=i;stopCutM()
}
function renderPieceM(piece,i,preview=false){
 const {p,disc,color}=piece,b=rectM(p);
 const body=disc?[[pxM(b.x+1),pxM(b.y+1)],[63]]:p.map(q=>q.map(pxM));
 const active=!preview&&currentM===i&&!state.solved;
 const edge=disc?`<circle cx="${body[0][0]}" cy="${body[0][1]}" r="63"`:`<polygon points="${body.join(' ')}"`;
 return `<g ${preview?'':`data-piece="${i}" class="paperM drag" role="button" tabindex="0" aria-label="紙形 ${i+1}" aria-pressed="${active}"`}>
 ${artM(body,color,disc,4)}
 ${piece.smile?face(pxM(b.x+b.w/2),pxM(b.y+b.h/2),1.35):''}
 ${active?`${edge} fill="none" stroke="#38265e" stroke-width="6" stroke-linejoin="round" stroke-dasharray="11 8" pointer-events="none"/>`:''}
 </g>`
}
function targetM(){
 const outline=borderM(cardM.solution);
 return `<path id="outlineM" d="${outline}" fill="none" stroke="#676ba6" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 11"/>
 ${cardM.solution.map(a=>`<polygon points="${a.p.map(q=>q.map(pxM)).join(' ')}" fill="#7d8bd5" fill-opacity=".21" stroke="${clueM?'#7065a5':'none'}" stroke-width="3" stroke-dasharray="8 6"/>`).join('')}`
}
function dotsM(){
 if(!cutModeM)return '';
 const p=piecesM[currentM].p,b=boundaryM(p);
 const from=firstM<0?null:b[firstM].map(pxM);
 const options=from?availableM(p,firstM):b.map((_,i)=>i).filter(i=>availableM(p,i).length);
 const lines=from?options.map(i=>`<path d="M${from}L${b[i].map(pxM)}" stroke-width="4" stroke-dasharray="8 6" stroke="#51316c"/>`).join(''):'';
 return lines+b.map(([x,y],i)=>{
  if(i!==firstM&&!options.includes(i))return '';
  return `<g class="dotM drag" data-cut="${i}" tabindex="0" role="button" aria-label="剪線端點 ${i+1}" transform="translate(${pxM(x)} ${pxM(y)})">
  <circle r="31" fill="transparent"/><circle r="16" fill="${i===firstM?'#ff7d81':'#fff'}" stroke="#592b6e" stroke-width="5"/>
  <circle r="6" fill="#592b6e"/></g>`
 }).join('')
}
function previewM(k){
 const v=gridM[k],b=rectM(v);
 const scale=Math.min(40/b.w,38/b.h);
 const p=k===4?[[25,25],[19]]:v.map(([x,y])=>[25+(x-b.w/2)*scale,25+(y-b.h/2)*scale]);
 return svg('0 0 50 50',artM(p,k,k===4,2.3),'sampleM')
}
function refreshM(){
 const quiz=state.challenge,done=state.solved,a=piecesM[currentM],disc=!!a?.disc;
 const disabled=(test)=>test?'disabled':'';
 const scissors=svg('0 0 50 50',scissorsM(25,24,.94,-20),'scissorsM');
 const choose=quiz?btn('clueM',imageLabel(clueM?'eyeoff':'eye',clueM?'收起拼縫':'看拼縫'),'btn',0,'',`aria-pressed="${clueM}"`):
 `<div class="row addM">${repeat(5,i=>btn('addM',previewM(i),'addTileM',i,'加入'+namesM[i],disabled(piecesM.length>=40)))}</div>`;
 const rotate=btn('rotateM',imageLabel('rotate','轉動'),'btn',0,'轉動',disabled(done||!a||disc||cutModeM));
 const flip=btn('flipM',imageLabel('swap','翻轉'),'btn',0,'翻轉',disabled(done||!a||disc||cutModeM));
 const cutAllowed=a&&!disc&&boundaryM(a.p).some((_,i)=>availableM(a.p,i).length);
 const cut=info.junior||quiz&&cardM.l!==2?'':btn('cutM',scissors+(cutModeM?'取消':'剪開'),'btn '+(cutModeM?'primary':''),0,cutModeM?'取消剪開':'剪開',disabled(done||!cutAllowed||piecesM.length>=40));
 const undo=btn('undoM',icon('undo'),'round',0,'復原',disabled(done||!historyM.length));
 const remove=quiz?'':btn('sampleM',icon('dice'),'round',0,'換一幅拼圖')+btn('dropM',icon('clear'),'round',0,'移除所選紙形',disabled(!a))+btn('clearM','清空','btn',0,'清空拼圖',disabled(!piecesM.length));
 const check=quiz?btn('checkM',imageLabel('check','拼好了'),'btn primary',0,'',disabled(done||cutModeM)):'';
 const board=svg('0 0 1068 564',`<defs>
 <pattern id="gridLinesM" x="30" y="30" width="63" height="63" patternUnits="userSpaceOnUse">
 <path d="M63 0H0V63" fill="none" stroke="#c8d4e8" stroke-width="2.8"/><circle r="4.5" fill="#9cabcd"/></pattern>
 </defs><rect x="4" y="4" width="1060" height="556" fill="#fffefa" stroke="#fff" stroke-width="8" rx="28"/>
 <rect x="30" y="30" width="1008" height="504" fill="url(#gridLinesM)" stroke="#c8d4e8" stroke-width="2"/>
 ${quiz?targetM():''}
 <g fill="#9378dd" opacity=".7"><path d="M4 66 66 4H96L4 96Z"/><path d="M1064 498 1002 560H972L1064 468Z"/></g>
 <g id="sheetM">${orderM.map(i=>renderPieceM(piecesM[i],i)).join('')}</g>
 ${dotsM()}`,'tableM','彩紙拼砌板');
 const tip=cutModeM?`<div class="hintM">${firstM<0?'選剪線的起點':'選另一點剪開'}</div>`:'';
 stage.innerHTML=`<div class="deskM"><div class="boardM">${board}</div>
 <div class="buttonsM row">${choose}${cutModeM?tip:rotate+flip}${cut}${undo}${remove}${check}</div></div>`
}
function tapDotM(j){
 if(!cutModeM||state.solved)return;
 if(firstM===j){firstM=-1;refreshM();return}
 if(firstM<0){firstM=j;refreshM();return}
 const a=piecesM[currentM],split=chopM(a.p,firstM,j);
 if(!split)return;
 saveM();
 piecesM[currentM]={...a,p:split[0],smile:false};
 piecesM.push({p:split[1],color:(a.color+1)%6,disc:false});
 pickM(piecesM.length-1);refreshM()
}
function afterChangeM(){
 stopCutM();
 if(state.challenge&&!state.solved)clearResult();
 refreshM()
}
function freshSpaceM(k){
 const last=tileM(k,7,3);
 for(let r=0;r<6;r++)for(let c=0;c<8;c++){
  const t=tileM(k,Math.round((c+1)*1.7)-1,1+r);
  if(!piecesM.some(a=>{
   const b=rectM(a.p),d=rectM(t.p);
   return d.x<b.x+b.w&&d.x+d.w>b.x&&d.y<b.y+b.h&&d.y+d.h>b.y
  }))return t
 }
 return last
}
run({
 init(){
  drag('.dotM',(el,e)=>({end(ev){if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<25)tapDotM(+el.dataset.cut)}}));
  drag('.paperM',(el,e)=>{
   if(state.solved||cutModeM)return;
   const i=+el.dataset.piece,svg=$('.tableM'),a=pointAt(svg,e),p=piecesM[i].p,b=rectM(p);
   const previous=orderM.slice();
   let next=p;
   $('#sheetM').append(el);
   function change(ev){
    const d=pointAt(svg,ev);
    next=moveM(p,b.x+(d.x-a.x)/63,b.y+(d.y-a.y)/63);
    const u=rectM(next);
    el.setAttribute('transform',`translate(${(u.x-b.x)*63} ${(u.y-b.y)*63})`)
   }
   return {move:change,end(ev){
    change(ev);
    if(JSON.stringify(p)!==JSON.stringify(next))saveM();
    piecesM[i].p=next;pickM(i);afterChangeM()
   },cancel(){orderM=previous;refreshM()}}
  });
  stage.addEventListener('keydown',e=>{
   if(state.solved)return;
   const el=e.target,press=['Enter',' '].includes(e.key);
   if(el.matches('.dotM')&&press){
    e.preventDefault();tapDotM(+el.dataset.cut);
    $('.dotM')?.focus({preventScroll:true});return
   }
   if(!el.matches('.paperM')||cutModeM)return;
   const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];
   if(!d&&!press)return;
   e.preventDefault();
   const i=+el.dataset.piece;
   if(d){
    const a=piecesM[i],b=rectM(a.p);
    saveM();a.p=moveM(a.p,b.x+d[0],b.y+d[1])
   }
   pickM(i);afterChangeM();$(`[data-piece="${i}"]`).focus({preventScroll:true})
  })
 },
 newRound(l,c){
  cardM=c?fresh(()=>puzzleM(l),cardM):{pieces:sceneM(0)}
 },
 reset(){
  piecesM=copyM(cardM.pieces);orderM=piecesM.map((_,i)=>i);
  historyM=[];exampleM=0;clueM=false;currentM=0;stopCutM()
 },
 draw:refreshM,
 prompt:()=>cardM.l===2?'先把正方形剪開，再拼滿陰影。':'用齊所有紙形，拼滿陰影。',
 action(k,n){
  if(k==='clueM'){clueM=!clueM;refreshM();return}
  if(state.solved)return;
  if(k==='checkM'){
   const result=checkM(piecesM,cardM.solution);
   const ok=result==='ok';
   feedback(ok,ok?'剛好填滿，沒有重疊！':result==='overlap'?'有紙片疊在一起。把它們分開看看。':'有紙片在陰影外。試試轉動或翻轉。');
   if(ok){stopCutM();currentM=-1;refreshM()}
   return
  }
  if(k==='undoM'&&historyM.length){
   [piecesM,currentM,orderM,exampleM]=historyM.pop();afterChangeM();return
  }
  if(k==='cutM'){
   cutModeM=!cutModeM;firstM=-1;refreshM();return
  }
  if(k==='rotateM'||k==='flipM'){
   const a=piecesM[currentM];
   saveM();a.p=rotateM(a.p,k==='rotateM'?1:0,k==='flipM')
   }else if(!state.challenge&&k==='sampleM'){
   saveM();exampleM=(exampleM+1)%3;piecesM=sceneM(exampleM);orderM=piecesM.map((_,i)=>i);currentM=0
  }else if(!state.challenge&&k==='addM'){
   saveM();piecesM.push(freshSpaceM(n));pickM(piecesM.length-1)
  }else if(!state.challenge&&k==='dropM'&&currentM>=0){
   saveM();
   piecesM.splice(currentM,1);
   orderM=orderM.filter(i=>i!==currentM).map(i=>i>currentM?i-1:i);
   pickM(orderM.at(-1)??-1)
  }else if(!state.challenge&&k==='clearM'){
   saveM();piecesM=[];orderM=[];pickM(-1)
  }else return;
  afterChangeM()
 },
 solution(){
  const v=cardM.solution,b=rectM(v.flatMap(a=>a.p));
  const fragment=v.map((a,i)=>renderPieceM(a,i,true)).join('');
  return svg(`${pxM(b.x)-12} ${pxM(b.y)-12} ${63*b.w+24} ${63*b.h+24}`,fragment,'exampleM','其中一種拼法')+
   `<p>${cardM.l===2?'沿着對角剪開正方形，轉動兩塊三角形。':'找出長度相同的邊，把兩條邊靠在一起。'}</p>`
 }
})
