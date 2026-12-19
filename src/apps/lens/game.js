// Exact positions in ten-thousandths. No floating-point comparison of decimals.
const airInk=['#ab391b','#3447af'], airFill=['#fc8157','#8495ff'];
const gapFor=d=>10**(3-d), placeName=['十分位','百分位','千分位','萬分位'];
let routeD,airValues,moreZeros,lensTask,hintLens;
function decimalString(v,n=0){
 const s=(v/10000).toFixed(4).replace(/0+$/,'').replace(/\.$/,'');
 return n>0&&(s.split('.')[1]||'').length<n?(v/10000).toFixed(n):s
}
function zoomPath(v,len){
 return Array.from({length:len},(_,i)=>Math.min(Math.floor(v/gapFor(i))*gapFor(i),10000-gapFor(i)))
}
function focusDepth(a,b){
 const v=Math.min(a,b),w=Math.max(a,b);
 let count=0;
 while(count<3&&Math.floor(v/gapFor(count))===Math.floor(w/gapFor(count)))count++;
 return Math.max(1,count)
}
function decimalTask(l){
 let a,b,dp=[0,0],fd=null;
 if(l===0){a=rand(1,9)*1000;b=clamp(a+pick([-600,-400,-100,100,400,600]),100,9900);if(rand(0,1))[a,b]=[b,a]}
 if(l===1){
  a=rand(1,9)*1000;b=a+pick([0,0,0,100,-100,10,-10]);
  dp=[1,rand(2,4)];
  if(rand(0,1)){[a,b]=[b,a];dp.reverse()}
 }
 if(l===2){
  a=rand(1,998)*10;b=a+pick([-3,-2,-1,0,1,3,6,9]);
  if(rand(0,1))[a,b]=[b,a];
  dp=[4,4]
 }
 if(l===3){
  let d=pick([2,4,5,10,20,25,50,100]),n=rand(1,d-1);fd=[n,d];
  a=10000*n/d;b=clamp(a+pick([-1000,-100,0,0,100,1000]),0,10000)
 }
 return {l,a,b,dp,fd}
}
function airship(i,s=.95){
 return group(0,0,s,`<path d="M-36 1Q-70-27-64-12L-57 0-65 16Q-63 27-35 4" fill="${airFill[i]}" stroke="${airInk[i]}" stroke-width="3"/>
 <rect x="-19" y="11" width="39" height="21" rx="9" fill="#ffe190" stroke="${airInk[i]}" stroke-width="3"/>
 <ellipse rx="47" ry="25" fill="${airFill[i]}" stroke="${airInk[i]}" stroke-width="3"/>
 <path d="M-23-21Q-38 2-21 21" stroke="white" stroke-width="9" fill="none"/>
 <path d="M-6-16q9-3 23 0" stroke="#fff9" stroke-width="5" stroke-linecap="round"/>
 ${face(12,2,.84)}`)
}
const flyer=i=>svg('-68 -28 120 63',airship(i),'tinyFlight');
function airBackdrop(){
 return `<div class="airBg">${svg('0 0 1360 680',`${cloud(152,248,2.4)}${cloud(1126,490,3.5,'#fff8')}${cloud(768,104,1.4,'#fff7')}
 <path d="M0 613Q141 488 308 617T652 624Q854 534 1050 610T1360 555V680H0" fill="#ffffffb3"/>
 ${repeat(16,i=>sparkle((i*267)%1360,(i*109)%667,9+i%6,'#fff'))}`)} </div>`
}
function compareSign(a,b){return a===b?'=':a>b?'＞':'＜'}
function compareDesk(){
 const c=state.challenge,p=lensTask,step=gapFor(routeD.length);
 const read=i=>{
  const v=airValues[i],label=c&&i===0&&p.fd?frac(...p.fd):decimalString(v,c?p.dp[i]:moreZeros?4:0);
  const change=dir=>btn('fine',icon(dir<0?'minus':'plus',23),'round',(i+1)*dir,(i?'藍':'橙')+'色數值'+(dir<0?'減少':'增加'),v+dir*step<0||v+dir*step>10000?'disabled':'');
  return `<div class="decRead" style="--inkD:${airInk[i]}">${flyer(i)}<div class="row">${!c?change(-1):''}<output id="dec${i}">${label}</output>${!c?change(1):''}</div></div>`
 };
 return `${read(0)}<b id="decSign">${c&&!state.solved?'?':compareSign(...airValues)}</b>${read(1)}`
}
function linePosition(v,base,depth){return (v-base)*10/gapFor(depth)}
function decLine(depth){
 const start=routeD[depth-1]??0,gap=gapFor(depth),n=depth+1,sel=routeD[depth];
 return `<div class="decTrack" data-depth="${depth}">
 <div class="ticksD">${repeat(11,i=>`<span style="left:${i*10}%" class="dTick ${i%5?'minorD':''}"><b>${decimalString(start+i*gap,n)}</b></span>`)}</div>
 <div class="touchD">${depth===3?'':repeat(10,i=>btn('zoomD','',start+i*gap===sel?'selectedBand':'',depth*10+i,`放大 ${decimalString(start+i*gap,n)} 至 ${decimalString(start+(i+1)*gap,n)}`))}</div>
 ${airValues.map((x,i)=>{
  const pos=linePosition(x,start,depth);
  if(pos<0||pos>100)return '';
  return `<span class="shipMark mark${i} ${state.challenge?'':'drag'}" data-air="${i}" style="left:${pos}%;--inkD:${airInk[i]}"><i></i>${flyer(i)}</span>`
 }).join('')}
 </div>`
}
function town(){
 const d=routeD.length,c=state.challenge;
 $('#decNums').innerHTML=compareDesk();
 const top=d===0?0:d-1;
 const x=(routeD[top]-(routeD[top-1]||0))*10/gapFor(top);
 const beam=d?`<div class="beamD" style="clip-path:polygon(${x}% 0,${x+10}% 0,100% 100%,0 100%)"></div>`:'';
 $('#decSky').innerHTML=`${d?beam+decLine(top):''}${decLine(d)}`;
 $('#decSky').classList.toggle('single',!d);
 $('#decTools').innerHTML=`${btn('outD',imageLabel('undo','縮小'),'btn','', '',d?'':'disabled')}<b>${placeName[d]} · 每格 ${decimalString(gapFor(d))}</b>
 ${c?btn('focusD','看兩數','btn primary'):btn('padD',moreZeros?'去尾零':'補零','btn primary','','',`aria-pressed="${moreZeros}"`)}`
}
function updateAirReadings(){
 for(let i=0;i<2;i++)$('#dec'+i).textContent=decimalString(airValues[i],moreZeros?4:0);
 $('#decSign').textContent=compareSign(...airValues);
 $$('.decTrack').forEach(line=>{
  const d=+line.dataset.depth;
  $$('.shipMark',line).forEach(mark=>{
   const pos=linePosition(airValues[+mark.dataset.air],routeD[d-1]||0,d);
   mark.style.visibility=pos<0||pos>100?'hidden':'visible';mark.style.left=pos+'%'
  });
 })
}
function decimalDraw(){
 const c=state.challenge;
 stage.innerHTML=`${airBackdrop()}<div class="airdeck"><div id="decNums"></div>
 ${c?`<div class="decPick row">${['＜','=','＞'].map((s,i)=>btn('orderD',s,'btn primary',i-1,['小於','等於','大於'][i])).join('')}${btn('hintD',imageLabel('search',hintLens?'收起':'數線'),'btn')}</div>`:''}
 <div id="decDiagram" ${c&&!hintLens?'hidden':''}><div id="decSky"></div><div class="row" id="decTools"></div></div>
 ${!c?'<p class="airTip">點選兩刻度之間放大 · 拖動飛船</p>':''}</div>`;
 town()
}
function focusD(){routeD=zoomPath(Math.min(...airValues),focusDepth(...airValues))}
run({
 init(){
  drag('.shipMark.drag',(el,e)=>{
   const line=el.closest('.decTrack'),depth=+line.dataset.depth,idx=+el.dataset.air;
   const rect=line.getBoundingClientRect(),base=routeD[depth-1]||0,old=airValues[idx];
   function move(ev){airValues[idx]=base+Math.round(clamp((ev.clientX-rect.left)*10/rect.width,0,10))*gapFor(depth);updateAirReadings()}
   return {move,end(ev){move(ev);if(depth<routeD.length)routeD=zoomPath(airValues[idx],depth+1);town()},cancel(){airValues[idx]=old;town()}}
  })
 },
 newRound(l,c){lensTask=c?fresh(()=>decimalTask(l),lensTask):{a:5000,b:4700}},
 reset(){airValues=[lensTask.a,lensTask.b];moreZeros=hintLens=false;focusD()},
 draw:decimalDraw,prompt:()=>'選出正確符號。',
 action(k,n){
  if(k==='zoomD'){
   const depth=Math.floor(n/10),base=routeD[depth-1]||0;
   routeD=routeD.slice(0,depth);routeD.push(base+(n%10)*gapFor(depth));town()
  }
  if(k==='outD'&&routeD.length){routeD.pop();town()}
  if(k==='fine'){
   const i=Math.abs(n)-1;
   airValues[i]=clamp(airValues[i]+Math.sign(n)*gapFor(routeD.length),0,10000);
   if(routeD.length&&!(linePosition(airValues[i],routeD.at(-1),routeD.length)>=0&&linePosition(airValues[i],routeD.at(-1),routeD.length)<=100))routeD=zoomPath(airValues[i],routeD.length);
   town()
  }
  if(k==='padD'){moreZeros=!moreZeros;town()}
  if(k==='hintD'){hintLens=!hintLens;drawAgain()}
  if(k==='focusD'){focusD();town()}
  if(k==='orderD'&&!state.solved){
   let [a,b]=airValues;
   if(n===Math.sign(a-b)){feedback(true,a===b?'兩艘飛船重疊了！':'越靠右，數值越大！');$('#decSign').textContent=compareSign(a,b)}
   else{hintLens=true;focusD();drawAgain();feedback(false,a===b?'看看兩個標記是否在同一位置。':'從左邊第一個不同的數位比較。')}
  }
 },
 solution(){
  const {a,b,fd}=lensTask;
  return `${fd?`<p>${frac(...fd)} = ${frac(a/100,100)} = ${decimalString(a)}</p>`:''}<p>把小數點對齊，末尾補零。</p>${decimalString(a,4)} ${compareSign(a,b)} ${decimalString(b,4)}`
 }
})
