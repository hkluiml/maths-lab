const figuresY='零一二三四五六七八九';
function wordY(n){
 if(n<10)return figuresY[n];
 if(n===100)return '一百';
 return (n<20?'':figuresY[Math.floor(n/10)])+'十'+(n%10?figuresY[n%10]:'')
}
function makeY(l){
 const n=l===0?rand(1,20):l===1?rand(21,99):rand(1,10)*10;
 const gap=l===1?rand(0,1):-1,x=gap<0?n:+String(n)[gap];
 const other=l===2?[n/10,n===100?1:n+1]:l===0?[n-1,n===20?2:n+1]:
  shuffled(Array.from({length:10},(_,i)=>i).filter(k=>k!==x)).slice(0,2);
 return {n,gap,l,x,options:shuffled([...other,x])}
}
function linesY(n){
 const v=String(n);
 return [...v].map((c,i)=>({c,x:186+(i-(v.length-1)/2)*112-50}))
}
function beadRowsY(n){
 return Array.from({length:Math.ceil(n/10)},(_,i)=>Math.min(10,n-10*i))
}
let taskY,valueY,guideY,pathsY,progressY,movingY;
function clearY(){
 progressY=0;movingY=false;pathsY=[]
}
function resetY(){
 valueY=taskY.n;guideY=true;clearY()
}
function beadsY(n){
 const rows=beadRowsY(n),pitch=Math.min(70,358/Math.max(1,rows.length));
 if(n===0)return svg('0 0 347 300',`<rect x="17" y="116" width="313" height="68" rx="26" fill="#18493d" stroke="#9bcaad" stroke-dasharray="7 6" stroke-width="3"/>
 <text x="173" y="235" font-size="29" text-anchor="middle" style="fill:#ffffed">沒有點子</text>`,'beadsY','沒有點子');
 const large=n<=20;
 const body=rows.map((count,j)=>{
  const top=large?j*119+22:j*pitch+12,h=large?99:pitch-6,d=large?40:12.8;
  const w=large?274:341;
  const c=large?5:10,u=large?49:31.5;
  const base=large?75:24;
  const dot=count===10?'#ffde6a':'#ffa599';
  return `<rect x="${(350-w)/2}" y="${top}" width="${w}" height="${h}" rx="${h*.24}" fill="#173f38" stroke="${count===10?'#7fbca3':'#689b84'}" stroke-width="2.8"/>
   ${repeat(10,i=>{
    const x=base+i%c*u+(!large&&i>=5?16:0),y=top+h/2+(large?(i<5?-22:22):0);
    return i<count?`<circle class="beanY" fill="${dot}" cx="${x}" cy="${y}" r="${large?18:d}"/>
    <ellipse cx="${x-(large?6:4)}" cy="${y-(large?6:4)}" rx="${large?5:3.4}" ry="${large?3.5:2.8}" fill="#fffabc" transform="rotate(-34 ${x} ${y})"/>`:
     `<circle fill="none" stroke="#699484" stroke-width="2.5" stroke-dasharray="4 4" cx="${x}" cy="${y}" r="${large?17:d-1}"/>`
   })}`
 }).join('');
 return svg('0 0 350 '+(large?rows.length*119+25:rows.length*pitch+20),body,'beadsY','一排十粒的點子圖')
}
function refY(){
 const blank=state.challenge&&!state.solved,single=blank&&taskY.gap<0;
 const lines=single?[{x:136,c:null}]:linesY(valueY);
 return lines.map(({c,x},i)=>{
  const hidden=single||blank&&taskY.gap===i;
  const paths=hidden?'':penShapesY[+c].map(d=>`<path d="${d}" class="faintY"/><path d="${d}" class="exampleY" visibility="hidden"/>`).join('');
  const width=single?240:106,center=x+50;
  return `<rect x="${center-width/2}" y="22" rx="7" width="${width}" height="165" fill="${hidden?'#43877355':'#123b3330'}" stroke="#acd9c574" stroke-width="1.6"/>
  <path d="M${center-width/2} 104.5h${width}M${center} 22V187" stroke="#e9fbdd4f" stroke-dasharray="4 5" stroke-width="1.45"/>
  ${hidden?`<text class="missingY" x="${center}" y="139" font-size="108" text-anchor="middle" style="fill:#acf1e354">?</text>`:`<g class="writtenY" data-digit="${c}" transform="translate(${x} 29)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none">${paths}</g>`}`
 }).join('')
}
function schoolY(){
 const c=state.challenge,n=valueY;
 const words=`<span>${wordY(n)}</span>`;
 const pad=svg('0 0 372 218',refY()+`<g class="inkY">${pathsY.map(d=>`<path d="${d}"/>`).join('')}</g>
 <g class="flyY" visibility="hidden">${pencilBee(17.2,-12.5,.26)}</g>`,'slateY drag '+(guideY||c?'':'plainY')+(c?' testY':''),'在方格中直接書寫數字');
 const count=c?`<div class="wordY">${words}</div>`:
  `<div class="row editY">${btn('changeY',icon('minus'),'round',-1,'少一粒',n?'':'disabled')}
  ${btn('editY',words+icon('pencil',21),'wordY','','改數')}
  ${btn('changeY',icon('plus'),'round',1,'多一粒',n===100?'disabled':'')}</div>`;
 return `<div class="boardY">
   <div class="quantY">${count}${beadsY(n)}</div>
   <div class="writingY">${pad}</div>
   <div class="chalkY"><i></i><i></i><i></i></div>
  </div>`
}
function playCaptionY(){
 return movingY?imageLabel('pause','暫停'):progressY===0?imageLabel('play','看寫法'):progressY>=1?imageLabel('reset','再寫'):imageLabel('play','繼續')
}
function drawY(){
 const control=state.challenge?`<div class="row optionsY">${taskY.options.map(x=>btn('pickY',x,'btn '+(state.solved&&x===taskY.x?'primary':''),x)).join('')}</div>`:
  `${btn('playY',playCaptionY(),'btn primary')}
   ${btn('guideY',imageLabel(guideY?'eye':'eyeoff','底稿'),'btn','','顯示或隱藏底稿',`aria-pressed="${guideY}"`)}`;
 stage.innerHTML=`<div class="workY">
  ${schoolY()}
  <div class="row actionsY">${control}
   ${btn('undoY',imageLabel('undo','退一筆'),'btn','','',pathsY.length?'':'disabled')}
   ${btn('wipeY',imageLabel('eraser','擦掉'),'btn')}
   ${state.challenge?'':btn('diceY',icon('dice'),'round','','換一個數')}
  </div>
 </div>`;
 if(progressY>0)animatePenY(progressY);
 else if(!state.challenge&&guideY&&!pathsY.length){
  const [first]=penPiecesY(),p=first.el.getPointAtLength(0);
  placeY($('.flyY'),p,first.start)
 }
}
function penPiecesY(){
 return $$('.exampleY').map(el=>({el,length:el.getTotalLength(),start:el.parentNode.transform.baseVal.getItem(0).matrix}))
}
function placeY(bee,p,start){
 bee.setAttribute('transform',`translate(${p.x+start.e} ${p.y+start.f})`);
 bee.setAttribute('visibility','visible')
}
function animatePenY(t,pieces=penPiecesY()){
 const total=pieces.reduce((sum,v)=>sum+v.length,0)+Math.max(0,pieces.length-1)*29;
 let d=t*total;
 const bee=$('.flyY');
 bee.setAttribute('visibility','hidden');
 for(const {el,length,start} of pieces){
  const u=clamp(d,0,length);
  el.setAttribute('visibility',d<0?'hidden':'visible');
  el.setAttribute('stroke-dasharray',u+' '+(length+2));
  if(d>=0&&d<length&&t<1){
   placeY(bee,el.getPointAtLength(u),start)
  }
  d-=length+29
 }
}
function pauseY(){
 stopAnimation();movingY=false;
 const b=$('[data-act=playY]');if(b)b.innerHTML=playCaptionY()
}
function playY(){
 if(movingY){pauseY();return}
 if(progressY>=1)progressY=0;
 const parts=penPiecesY(),start=progressY,
 duration=parts.reduce((sum,q)=>sum+q.length*5.3+165,0);
 movingY=true;
 $('[data-act=playY]').innerHTML=playCaptionY();
 tween(duration*(1-start),u=>{
  progressY=start+(1-start)*u;animatePenY(progressY,parts)
 },pauseY,t=>t)
}
function traceY(el,e){
 if(state.challenge&&state.solved)return;
 if(movingY)pauseY();
 $('.flyY').setAttribute('visibility','hidden');
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 $('.inkY').append(path);
 let data='',old;
 function add(ev){
  const p=pointAt(el,ev),x=+clamp(p.x,1,371).toFixed(2),y=+clamp(p.y,2,216).toFixed(2);
  if(old&&Math.hypot(old.x-x,old.y-y)<.33)return;
  data+=old?`L${x} ${y}`:`M${x} ${y}l.01 .01`;
  old={x,y};
  path.setAttribute('d',data)
 }
 add(e);
 return {move:add,end(ev){
  add(ev);pathsY.push(data);$('[data-act=undoY]').disabled=false
 },cancel(){path.remove()}}
}
function nextY(n){
 stopAnimation();valueY=n;clearY();drawY()
}
run({
 init(){drag('.slateY',traceY)},
 newRound(l,c){taskY=c?fresh(()=>makeY(l),taskY):{n:12,l:-1}},
 reset:resetY,draw:drawY,
 prompt:()=>taskY.l===1?'問號應填哪個數字？':'看點子，選出正確的寫法。',
 action(k,n){
  if(k==='pickY'&&state.challenge&&!state.solved){
   const ok=n===taskY.x;
   feedback(ok,ok?wordY(valueY)+'寫作 '+valueY+'。':
    taskY.l===2?'沒有散粒，個位也要寫 0。':taskY.l===1?taskY.gap?valueY%10?'只數最後不足十粒的部分。':'個位沒有散粒，應該寫甚麼？':'十粒一組，先數有多少組。':valueY<10?'逐粒點算，看看有多少粒。':'先找滿十粒的一組，再數餘下的。');
   if(ok){clearY();drawY()}return
  }
  if(k==='wipeY'){stopAnimation();clearY();drawY();return}
  if(k==='undoY'){pauseY();pathsY.pop();drawY();return}
  if(state.challenge)return;
  switch(k){
   case 'changeY':nextY(clamp(valueY+n,0,100));break;
   case 'editY':pauseY();integerPad('讀數和寫數',valueY,0,100,nextY);break;
   case 'guideY':pauseY();guideY=!guideY;progressY=0;drawY();break;
   case 'playY':playY();break;
   case 'diceY':nextY(fresh(()=>rand(1,100),valueY));break
  }
 },
 solution(){
  const n=taskY.n,p=Math.floor(n/10),u=n%10;
  const desc=n<10?n+' 粒點子。':n===100?'十個十是一百。':
   p+' 個十'+(u?'和 '+u+' 個一。':'，個位寫 0。');
  return `<div class="math">${wordY(n)}　${n}</div><p>${desc}</p>`
 }
})
