
let bolt,threadA,threadB,colsL,rowsL,hidePink,unveil;
const gcdL=(a,b)=>b?gcdL(b,a%b):a;
function countsL(a,c,b,r){
 const n=a*b,d=c*r,g=gcdL(n,d);
 return {n,d,g,u:n/g,v:d/g}
}
function loomTask(l){
 let p;
 do{
  const c=rand(2,l===0?5:8),r=rand(2,l===0?5:8);
  p={l,a:rand(1,c-1),c,b:rand(1,r-1),r};
 }while(l===2&&gcdL(p.a*p.b,p.c*p.r)===1);
 return p
}
function clothColor(x,y,a,b){return (x<a?1:0)+(y<b?2:0)}
const loomColors=['#fff6de','#68cce6','#f78eaf','#8c53aa'];
function threadEq(a,c,b,r){
 return `<b class="skyL">${frac(a,c)}</b> × <b class="roseL">${frac(b,r)}</b>`
}
const loomResult=({n,d,u,v})=>`${frac(n,d)}${n===u?'':' = '+(v===1?u:frac(u,v))}`;
function loomBoard(){
 const c=colsL,r=rowsL,w=440/c,h=365/r,oper=!state.challenge||!bolt.l;
 const roller=(i)=>`<g id="roller${i}" class="drag" role="slider" aria-label="${i?'粉紅橫帶':'藍色直帶'}" aria-valuemin="0" aria-valuemax="${i?r:c}" tabindex="0">
 <circle r="34" fill="#fff" stroke="${i?'#af395f':'#1179ab'}" stroke-width="4"/>
 <g transform="rotate(${i?90:0})"><path d="M-19 0l9-9v18ZM19 0l-9-9v18Z" fill="${i?'#af395f':'#1179ab'}"/><path d="M-1-10V10" stroke="${i?'#af395f':'#1179ab'}" stroke-width="6" stroke-linecap="round"/></g></g>`;
 return `<defs><pattern id="weft" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M0 2H11M2 0V11" fill="none" stroke="white" stroke-width="2" opacity=".17"/></pattern>
 ${grad('bamboo','#eda659','#f4bc72')}</defs>
 ${repeat(c*2,i=>`<path d="M${105+(i+.5)*w/2} 477v18l-8 21h16l-8-21Z" stroke="${['#ab5778','#fbb84d','#58b594','#a483c9'][i%4]}" fill="${['#ab5778','#fbb84d','#58b594','#a483c9'][i%4]}" stroke-width="5" stroke-linejoin="round"/>`)}
 <rect x="66" y="62" width="519" height="440" rx="27" fill="#ab663d"/>
 <rect x="66" y="54" width="519" height="440" rx="27" fill="url(#bamboo)" stroke="#ab663d" stroke-width="5"/>
 <path d="M87 77V476M562 76V476M88 71H565M90 472H565" fill="none" stroke="#cd8342" stroke-width="6" stroke-linecap="round"/>
 ${[[86,74],[565,74],[86,474],[565,474]].map(([x,y])=>group(x,y,1,`<circle r="10" fill="#8f5a36"/><path d="M-5-4 4 5" stroke="#ffe0aa" stroke-width="3"/>`)).join('')}
 <rect id="tapestry" x="105" y="90" width="440" height="365" fill="#fff6de"/>
 <g id="tilesL" pointer-events="none">${repeat(c*r,i=>`<g transform="translate(${105+i%c*w} ${90+Math.floor(i/c)*h})"><rect class="pieceL" width="${w}" height="${h}" stroke="#fffaf2" stroke-width="3"/><path class="motifL" transform="translate(${w/2} ${h/2}) scale(${Math.min(w,h)*.016})" fill="none" stroke="#ffdf8d" stroke-width="4" d="M0-13 12 0 0 13-12 0Z"/></g>`)}</g>
 <rect x="105" y="90" width="440" height="365" fill="url(#weft)" stroke="#763f25" stroke-width="4" pointer-events="none"/>
 <path id="boundA" stroke="#106a9b" stroke-dasharray="9 7" stroke-width="5" pointer-events="none"/>
 <path id="boundB" stroke="#a92358" stroke-dasharray="9 7" stroke-width="5" pointer-events="none"/>
 ${oper?roller(0)+roller(1):''}`
}
function loomChange(){
 const c=colsL,r=rowsL,a=threadA,b=hidePink?0:threadB;
 const dx=105+440*a/c,dy=90+365*b/r;
 const motifs=$$('.motifL');
 let filled=0;
 $$('.pieceL').forEach((el,i)=>{
  const k=clothColor(i%c,Math.floor(i/c),a,b);
  el.setAttribute('fill',loomColors[k]);el.setAttribute('stroke',k?'#fffaf2':'#e1c99f');
  motifs[i].setAttribute('opacity',k===3?1:0);
  if(k===3)filled++
 });
 if($('#roller0')){
  $('#roller0').setAttribute('transform',`translate(${dx} 42)`);
  $('#roller1').setAttribute('transform',`translate(38 ${dy})`);
  $('#roller0').setAttribute('aria-valuenow',a);$('#roller1').setAttribute('aria-valuenow',b);
 }
 $('#boundA').setAttribute('d',`M${dx} 90V455`);$('#boundB').setAttribute('d',`M105 ${dy}H545`);
 if($('#lEq'))$('#lEq').innerHTML=threadEq(a,c,hidePink?'?':b,r);
 if($('#lOut'))$('#lOut').innerHTML=unveil&&!hidePink?`${loomResult(countsL(a,c,b,r))}`:'？';
 if($('#lCount'))$('#lCount').textContent=hidePink?'先看直帶':unveil?`共 ${c*r} 格 · 重疊 ${filled} 格`:'重疊了多少？';
 if($('[data-act=lace]'))$('[data-act=lace]').textContent=hidePink?'放出橫帶':'藏起橫帶'
}
function loomDraw(){
 const c=state.challenge,p=bolt;
 const swatch=(label,k,v)=>`<div class="countL ${k==='colsL'?'skyL':'roseL'}">${label} ${stepper(k,v,2,8,label)}</div>`;
 const product=`<div class="row eqL" id="lEq"></div>`;
 const input=`<div class="threadInput">${field('numL','分子',2)}${field('denL','分母',2)}</div>`;
 stage.innerHTML=`<div class="weaveSet">
 ${svg('0 0 610 530',loomBoard(),'loom','交疊彩帶的織布機')}
 <div class="fabric">
 ${!c?`<div class="loomSettings">${swatch('直帶','colsL',colsL)}${swatch('橫帶','rowsL',rowsL)}</div>
 ${product}<div class="row eqL outputL">= <span id="lOut"></span></div>
 <b id="lCount"></b>
 <div class="row wrap">${btn('lace','藏起橫帶','btn')}${btn('loomView',unveil?'收起結果':'看結果','btn yellow')}</div>`:
 `${p.l===0?`<h2>織出這個乘式</h2><div id="wantedL" class="row eqL">${threadEq(p.a,p.c,p.b,p.r)}</div>${product}`:
 `<h2>${p.l===1?'菱紋佔整塊布的幾分之幾？':'把積約至最簡'}</h2>${product}<div class="row solveL">= ${input}</div>`}
 ${btn('check','檢查','btn primary')}`}
 </div></div>`;
 loomChange()
}
function alterYarn(i,v){
 if(state.solved)return;
 if(i){hidePink=false;threadB=clamp(v,0,rowsL)}
 else threadA=clamp(v,0,colsL);
 loomChange()
}
function loomCheck(){
 if(!state.challenge||state.solved)return;
 const {l,a,b,c,r}=bolt,m=countsL(a,c,b,r);
 if(!l){
  if(a===threadA&&b===threadB)return feedback(true,`兩組都對了！重疊 ${m.n} 格。`);
  return feedback(false,a!==threadA?'先數藍色的直帶。':'看看粉紅色有多少條橫帶。')
 }
 const x=numberOf('numL'),y=numberOf('denL');
 if(!Number.isInteger(x)||!Number.isInteger(y)||!y)return feedback(false,'請填分子、分母，分母不能是 0。');
 if(x*m.d!==m.n*y)return feedback(false,y===c+r?'總格數是每行格數乘行數。':'數菱紋，再數全塊布的格。');
 if(l===2&&gcdL(x,y)>1)return feedback(false,'分數值正確，再約至最簡。');
 $('#numL').disabled=$('#denL').disabled=true;feedback(true,`答對！${m.n} 格有菱紋。`)
}
run({
 init(){
  drag('[id^=roller]',(el,e)=>{
   if(state.solved)return;
   const i=+el.id.at(-1),old=i?threadB:threadA,was=hidePink;
   const move=ev=>{const {x,y}=pointAt($('.loom'),ev);
    alterYarn(i,Math.round(i?(y-90)*rowsL/365:(x-105)*colsL/440))};
   return {move,end:move,cancel(){alterYarn(i,old);hidePink=was;loomChange()}}
  });
  stage.addEventListener('keydown',e=>{
   if(!e.target.id?.startsWith('roller'))return;
   const i=+e.target.id.at(-1),v=i?threadB:threadA;
   const next={ArrowDown:v+1,ArrowRight:v+1,ArrowUp:v-1,ArrowLeft:v-1,Home:0,End:i?rowsL:colsL}[e.key];
   if(next!==undefined){e.preventDefault();alterYarn(i,next)}
  })
 },
 newRound(l,c){bolt=c?fresh(()=>loomTask(l),bolt):{a:3,c:4,b:2,r:3}},
 reset(){colsL=bolt.c;rowsL=bolt.r;threadA=bolt.l===0?0:bolt.a;threadB=bolt.l===0?0:bolt.b;hidePink=unveil=false},
 draw:loomDraw,prompt:()=>['拖動上方和左方的線軸。','用整塊布作為 1。','分子和分母還有公因數嗎？'][state.level],
 action(k,n){
  if(k==='colsL'){colsL+=n;threadA=Math.min(threadA,colsL);drawAgain()}
  if(k==='rowsL'){rowsL+=n;threadB=Math.min(threadB,rowsL);drawAgain()}
  if(k==='lace'){hidePink=!hidePink;loomChange()}
  if(k==='loomView'){if(hidePink){hidePink=false;unveil=true}else unveil=!unveil;drawAgain()}
  if(k==='check')loomCheck()
 },
 solution(){
  const {a,b,c,r}=bolt;
  return `<p>整塊布有 ${c} × ${r} = ${c*r} 格。<br>菱紋有 ${a} × ${b} = ${a*b} 格。</p>${threadEq(a,c,b,r)} = ${loomResult(countsL(a,c,b,r))}`
 }
})
