// World units are cm. Negative y points towards the top of the screen.
let originShape,pageShape,openBy,visibleFormula,showHeight,dragScale;
const kindNames=['平行四邊形','三角形','梯形'];
function paper(k,b,h,a,s){
 const t=k===0?b:k===1?0:Math.min(a,b-1);
 return {k,b,h,a:t,s:clamp(s,k===0?0:-2,k===0?b-1:b-t+2)}
}
const startPaper=k=>paper(k,6,4,3,2);
function makePaper(k){return paper(k,rand(4,8),rand(2,6),rand(2,5),rand(k===0?1:-2,6))}
const sizeOf=({a,b,h})=>(a+b)*h/2;
const proofOf=({k,a,b,h})=>k===0?`${b} × ${h}`:k===1?`${b} × ${h} ÷ 2`:`(${a} + ${b}) × ${h} ÷ 2`;
function partsOf({k,a,b,h,s},f){
 const corners=[[0,0],[b,0],[s+a,-h],[s,-h]];
 if(k===0){
  const dx=b*f,dy=-Math.sin(f*Math.PI)*h*.2;
  return [[[s,0],[b,0],[s+b,-h],[s,-h]],[[dx,dy],[s+dx,dy],[s+dx,dy-h]]]
 }
 const center=[s+a+b,-h];
 const cx=(b+2*s+a)/4,cy=-h/2;
 const theta=-f*Math.PI,c=Math.cos(theta),q=Math.sin(theta);
 const duplicate=corners.map(([x,y])=>[cx+f*(center[0]-2*cx)+(x-cx)*c-(y-cy)*q,cy+(x-cx)*q+(y-cy)*c]);
 return [corners,duplicate]
}
function drawPaper(){
 const p=pageShape,{a,b,k,s,h}=p,t=openBy;
 const [main,other]=partsOf(p,t);
 const all=main.concat(other);
 const left=Math.min(...all.map(r=>r[0])),right=Math.max(...all.map(r=>r[0]));
 const top=Math.min(...all.map(r=>r[1])),bottom=Math.max(...all.map(r=>r[1]));
 const dragMin=k===0?0:-2,dragMax=k===0?2*b-1:b+2;
 const width=Math.max(right-left,(dragMax-dragMin)*(1-t));
 const z=dragScale=Math.min(648/(width||1),296/Math.max(1,bottom-top));
 const centerX=(left+right)/2*(t)+(dragMin+dragMax)/2*(1-t);
 const x=n=>412+z*(n-centerX),y=n=>214+z*(n-(top+bottom)/2);
 const pt=(a,b)=>`${x(a)},${y(b)}`;
 const poly=(points,fill,stroke,extra='')=>`<polygon points="${points.map(a=>pt(...a)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round" ${extra}/>`;
 const label=(cx,cy,text,c='#53458f',cl='')=>`<text class="${cl}" x="${cx}" y="${cy}" text-anchor="middle" font-size="31" style="fill:${c};stroke:#fffdf8;stroke-width:7;stroke-linejoin:round;paint-order:stroke">${text}</text>`;
 const rect=k===0&&s===0;
 const shape=poly(main,'#b4a2f4','#644ab2','class="originalPaper"')+(k===0?rect?'':poly(other,'#ffbb6f','#b66536','class="otherPaper"'):!t?'':poly(other,'#ffbd7e','#b66536',`class="otherPaper" opacity="${Math.min(1,t*5)}"`));
 const begin=t===0,end=t>=1-1e-8;
 const u=k===0&&end?s:0,baseLength=end&&k?b+a:b;
 const xH=x(s),yH=y(-h),yB=y(0);
 const sign=s>u+baseLength?-1:1,shift=s<u?-49:s>u+baseLength?49:k===0?49:s<=b/2?52:-52;
 const high=(begin||end)&&showHeight?`<path d="M${x(s)} ${yB}H${x(clamp(s,u,u+baseLength))}" stroke="#ae664f" stroke-width="3.5" stroke-dasharray="7 6"/>
 <path d="M${xH} ${yH}V${yB}" stroke="#9c2865" stroke-dasharray="9 5" stroke-width="5"/>
 <path d="M${xH} ${yB-16}h${sign*16}v16" fill="none" stroke="#9c2865" stroke-width="3"/>
 ${label(xH+shift,(yH+yB)/2+10,'高 '+h,'#95245a','heightLabel')}`:'';
 const base=(begin||end)?`<path d="M${pt(u,0)}H${x(u+baseLength)}" stroke="#38297c" stroke-width="6" stroke-linecap="round"/>
 ${label(x(u+baseLength/2),yB+43,begin&&k===2?'下底 '+b:'底 '+baseLength,'#392b83','baseLabel')}
 ${begin&&k===2?label(x(s+a/2),yH-20,'上底 '+a):''}`:'';
 const tag=begin?`<g transform="translate(${xH} ${yH})" id="point" class="drag"><circle r="34" fill="transparent"/><circle r="17" fill="#ffdb50" stroke="#984f19" stroke-width="4"/>
 <path d="M-12 0-4-6V6ZM12 0 4-6V6Z" fill="#863f1d"/></g>`:'';
 $('#paper').innerHTML=`<defs><pattern id="squares" width="${z}" height="${z}" x="${x(0)}" y="${yB}" patternUnits="userSpaceOnUse"><path d="M${z} 0H0V${z}" fill="none" stroke="#d2cfe3" stroke-width="2.4"/></pattern></defs>
 <rect width="824" height="434" rx="25" fill="#fffdf7"/><rect width="824" height="434" rx="25" fill="url(#squares)"/>
 ${shape}${base}${high}${tag}`;
 $('#process').value=Math.round(openBy*100);
 const btt=$('[data-act=unfold]');
 btt.innerHTML=imageLabel(end?'undo':'play',end?'還原':k===0?'剪移':'拼兩份');
 btt.disabled=rect;$('#process').disabled=rect;
 $('#interpret').textContent=end?(k===0?'剪移後，面積不變。':'兩份合起來，原來的一份佔一半。'):t?'拖滑桿，看清每一步。':rect?'現在是長方形。':'拖動黃點，面積會變嗎？';
 if($('#formula'))$('#formula').textContent=visibleFormula?proofOf(p)+' = '+fmt(sizeOf(p))+' cm²':'? cm²'
}
function transform(t){openBy=clamp(t,0,1);drawPaper()}
function changePaper(x){
 stopAnimation();openBy=0;
 pageShape=paper(x.k,x.b,x.h,x.a,x.s)
}
function setShift(n){changePaper({...pageShape,s:n});drawPaper();$('#slant').value=pageShape.s}
function drawFold(){
 const {k,a,b,h,s}=pageShape,c=state.challenge;
 stage.innerHTML=`<div class="papercut">
  <div class="sheet">
    <svg id="paper" viewBox="0 0 824 434" role="img" aria-label="${kindNames[k]}，長度單位為厘米"></svg>
    <div class="row foldSlider">${btn('unfold','剪移','btn primary')}<input type="range" id="process" min="0" max="100" aria-label="剪拼進度" ${!k&&!s?'disabled':''}>
    ${btn('high',showHeight?'隱藏高':'顯示高','btn')}</div>
  </div>
  <div class="paperSettings">
   ${c?`<h2>${kindNames[k]}的面積</h2>`:segment('kind',kindNames,k,'形狀')}
   <div class="row shiftControl">斜度<input type="range" aria-label="移動頂點" id="slant" min="${k===0?0:-2}" max="${k===0?b-1:b-a+2}" value="${s}"></div>
   ${c?`<div class="row squareAnswer">${field('sizeGuess','面積',5,true)} cm² ${btn('check','檢查','btn primary')}</div>`:`<div class="sides">${['b','h',...(k===2?['a']:[])].map(t=>{
    const title=t==='a'?'上底':t==='b'?(k===2?'下底':'底'):'高';
    return `<div class="row"><span>${title}</span>${stepper(t,pageShape[t],t==='b'?4:2,t==='b'?8:t==='h'?6:b-1,title)}</div>`
   }).join('')}</div>
   ${btn('formula',`<span id="formula"></span>${icon('eye')}`,'btn yellow')}`}
   <p id="interpret"></p><small>長度單位　cm</small>
  </div></div>`;
 drawPaper()
}
run({
 init(){
  drag('#point',(el,e)=>{
   const sheet=$('#paper'),x=pointAt(sheet,e).x,scale=dragScale,start=pageShape.s;
   const move=t=>setShift(start+Math.round((pointAt(sheet,t).x-x)/scale));
   return {move,end:move,cancel:()=>setShift(start)}
  });
  stage.addEventListener('input',e=>{
   if(e.target.id==='process'){stopAnimation();transform(+e.target.value/100)}
   if(e.target.id==='slant')setShift(+e.target.value)
  })
 },
 newRound(l,c){originShape=c?fresh(()=>makePaper(l),originShape):startPaper(0)},
 reset(){pageShape={...originShape};openBy=0;visibleFormula=false;showHeight=true},
 draw:drawFold,
 prompt:()=>'哪一條線才是高？',
 action(k,n){
  if(k==='unfold'){
   const a=openBy,goal=a===1?0:1;
   tween(1240,v=>transform(a+(goal-a)*v))
  }
  if(k==='high'){showHeight=!showHeight;$('[data-act=high]').textContent=showHeight?'隱藏高':'顯示高';drawPaper()}
  if(k==='kind'){changePaper(startPaper(n));visibleFormula=false;drawAgain()}
  if(['a','b','h'].includes(k)){changePaper({...pageShape,[k]:pageShape[k]+n});drawAgain()}
  if(k==='formula'){visibleFormula=!visibleFormula;drawPaper()}
  if(k==='check'&&!state.solved){
   const value=numberOf('sizeGuess'),area=sizeOf(pageShape);
   if(!Number.isFinite(value))return feedback(false,'請填上面積。');
   if(value===area){$('#sizeGuess').disabled=true;feedback(true,`${proofOf(pageShape)} = ${area} cm²`)}
   else feedback(false,pageShape.k&&value===area*2?'拼起來用了兩份。原來的一份呢？':'用底和相應的高再試一次。')
  }
 },
 solution:()=>`${proofOf(pageShape)}<br>= ${fmt(sizeOf(pageShape))} cm²<p>${['沿高剪移，長方形的長和闊就是原來的底和高。','兩份三角形拼成同底同高的平行四邊形。','兩份梯形拼成平行四邊形，底是上底與下底之和。'][pageShape.k]}</p>`
})
