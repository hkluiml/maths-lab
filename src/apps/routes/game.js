let lineTask,a,b,divisorMode,limit,station,chosen,hint,checked;
const trains=[['#f26b50','#a53728','#fcbd68'],['#3487cb','#1a527b','#69d4dc']];
const stations=(n,div,limit=div?24:42)=>Array.from({length:limit},(_,i)=>i+1).filter(v=>div?n%v===0:v%n===0);
function commonStops(a,b,div=false){const other=stations(b,div);return stations(a,div).filter(n=>other.includes(n))}
function targetStops(a,b,l){
 const s=commonStops(a,b,!!l);
 return l===2?s:l===1?s.slice(-1):s.slice(0,1)
}
function newRoute(l){
 const lo=l?6:2,hi=l?24:7;
 let x=rand(lo,hi),pool=[];
 for(let i=lo;i<=hi;i++)if(i!==x&&(l!==2||commonStops(x,i,true).length>=2))pool.push(i);
 if(!pool.length){x=18;pool=[12,15,24]}
 return {a:x,b:pick(pool),l}
}
function railway(i){
 const [color,ink,light]=trains[i];
 return svg('0 0 150 91',`<path d="M4 78H143" stroke="#87664d" stroke-width="5" stroke-linecap="round"/>
 <g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
 <path d="M99 39 96 13H121L118 39Z" fill="${light}"/>
 <path d="M66 34H113Q130 34 130 53V66H66Z" fill="${color}"/>
 <path d="M16 15H73V66H16Z" fill="${color}"/>
 <rect x="9" y="9" width="70" height="11" rx="5" fill="${light}"/>
 <rect x="25" y="25" width="39" height="25" rx="4" fill="#fff9d9"/>
 <path d="M80 36V61M90 36V61" stroke="${light}" stroke-width="5"/>
 <rect x="9" y="59" width="128" height="11" rx="5" fill="${light}"/>
 </g><text x="44" y="46" font-size="23" text-anchor="middle">${i?'乙':'甲'}</text>
 ${repeat(3,j=>`<circle cx="${31+39*j}" cy="69" r="13" fill="#294159"/><circle cx="${31+39*j}" cy="69" r="7" fill="#bfd7df"/>`)}
 <path d="M103 40H117Q124 41 124 50" stroke="#fff9" stroke-width="4" stroke-linecap="round" fill="none"/>`,'locomotive',i?'乙車':'甲車')
}
function cargo(n,group){
 const step=group||n;
 return `<div class="parcelLine">${repeat(Math.ceil(n/step),j=>{
  const m=Math.min(step,n-j*step);
  return `<span class="bundle" style="--n:${m}">${repeat(m,()=>`<i class="cargo ${m<step?'extra':''}"></i>`)}</span>`
 })}</div>`
}
const trackResult=(n,s)=>{
 if(!s)return divisorMode?`${n} 粒`:`每 ${n} 站一停`;
 if(divisorMode)return `${n} ÷ ${s} = ${Math.floor(n/s)}${n%s?' 餘 '+n%s:''}`;
 return s%n===0?`${n} × ${s/n} = ${s}`:`${s} 站不停`
};
function eventTitle(){
 if(!station)return divisorMode?'按數字，試試每組放幾粒。':'按數字，看看哪班車會停。';
 const match=commonStops(a,b,divisorMode).includes(station);
 return divisorMode?(match?'兩車都剛好分完！':'至少一車未能剛好分完。'):match?'兩車都在這一站停！':'這一站未能同停。'
}
function paintTrain(){
 for(const [j,v] of [a,b].entries()){
  $('#mathTrain'+j).textContent=trackResult(v,station);
  if(divisorMode)$('#pack'+j).innerHTML=cargo(v,station)
 }
 const d=divisorMode;
 const onA=stations(a,d),onB=stations(b,d);
 $$('.station').forEach(c=>{
  const n=+c.dataset.n;
  const show=n<=limit,yesA=onA.includes(n),yesB=onB.includes(n);
  c.classList.toggle('a',show&&yesA);
  c.classList.toggle('b',show&&yesB&&(!state.challenge||checked||state.solved));
  c.classList.toggle('hit',n===station&&!state.challenge);
  c.setAttribute('aria-pressed',state.challenge?chosen.includes(n):n===station);
  const which=show?((yesA?'甲':'')+(yesB&&(!state.challenge||checked||state.solved)?'乙':'')):'';
  c.setAttribute('aria-label',n+(which?(divisorMode?' 可整除':' 停站 ')+which:''))
 });
 if(!state.challenge)$('#consoleTrain').textContent=eventTitle()
}
function resetRoutes(){
 a=lineTask.a;b=lineTask.b;divisorMode=!!lineTask.l;
 limit=state.challenge?0:divisorMode?24:42;station=0;chosen=[];hint=false;checked=false
}
function chooseStation(n){
 stopAnimation();station=n;
 if(!state.challenge){limit=divisorMode?24:42;paintTrain();return}
 if(state.solved)return;
 if(state.level===2)chosen=chosen.includes(n)?chosen.filter(v=>v!==n):[...chosen,n].sort((a,b)=>a-b);
 else chosen=chosen[0]===n?[]:[n];
 clearResult();
 paintTrain()
}
function routeDrawing(){
 const c=state.challenge,d=divisorMode;
 const train=(v,j)=>`<section class="trainData coach${j}">
  <div class="row engine">${railway(j)}${c?`<strong>${v}</strong>`:stepper(j?'changeB':'changeA',v,d?2:2,d?24:7,j?'乙車':'甲車')}</div>
  <div class="mathTrain" id="mathTrain${j}"></div>${d?`<div id="pack${j}"></div>`:''}</section>`;
 const options=c?`<h2>${['找最小公倍數','找最大公因數','選出所有公因數'][state.level]}</h2>`:segment('operation',['公倍數','公因數'],+d,'模式');
 stage.innerHTML=`<div class="rw">
 <div class="numbersRail">
 <div class="yard ${d?'groupYard':''}">${repeat(d?24:42,i=>btn('station',i+1,'station',i+1))}</div>
 <div class="row legend"><span>甲</span><span>乙</span><span>甲和乙</span></div>
 </div>
 <div class="platform">
  ${options}<div class="trains row">${train(a,0)}${train(b,1)}</div>
  ${c?`<div class="row">${btn('trainHint',hint?'收起甲車':'提示甲車','btn')}${btn('check','檢查','btn primary')}</div>`:`<p id="consoleTrain" role="status"></p><div class="row">${btn('goRail',imageLabel('play',d?'試分組':'發車'),'btn primary')}${btn('routeAnswer',d?'最大公因數':'最小公倍數','btn yellow')}</div>`}
 </div></div>`;
 paintTrain()
}
function routeProof(){
 const all=commonStops(a,b,divisorMode);
 return divisorMode?`<p>公因數</p>${all.join('、')}<p>最大公因數（H.C.F.）</p>${all.at(-1)}`:`<p>42 以內的正公倍數</p>${all.join('、')}<p>最小公倍數（L.C.M.）</p>${all[0]}`
}
run({
 newRound(l,c){lineTask=c?fresh(()=>newRoute(l),lineTask):{a:4,b:6,l:0}},
 reset(){if(!state.challenge)lineTask={a:4,b:6,l:0};resetRoutes()},draw:routeDrawing,
 prompt:()=>divisorMode?'每組幾粒，兩車都不剩？':'兩車最先同停在哪個正數站？',
 action(k,n,btt){
  if(state.solved)return;
  if(k==='operation'){lineTask=n?{a:12,b:18,l:1}:{a:4,b:6,l:0};stopAnimation();resetRoutes();drawAgain()}
  if(k==='changeA'||k==='changeB'){
   stopAnimation();if(k==='changeA')a+=n;else b+=n;
   station=0;limit=divisorMode?24:42;drawAgain()
  }
  if(k==='station')chooseStation(n);
  if(k==='trainHint'){
   hint=!hint;limit=hint?42:0;checked=false;
   btt.textContent=hint?'收起甲車':'提示甲車';paintTrain()
  }
  if(k==='goRail'){
   const target=divisorMode?24:commonStops(a,b,false)[0];
   tween(1500,t=>{limit=Math.floor(t*target);station=limit;paintTrain()},()=>{station=divisorMode?commonStops(a,b,true).at(-1):target;limit=divisorMode?24:42;paintTrain()},v=>v)
  }
  if(k==='routeAnswer'){stopAnimation();solution()}
  if(k==='check'){
   if(!chosen.length)return feedback(false,'先選數字。');
   const goal=targetStops(a,b,state.level),ok=chosen.join()===goal.join();
   const valid=chosen.every(v=>commonStops(a,b,divisorMode).includes(v));
   if(ok){limit=42;checked=true;paintTrain()}
   feedback(ok,ok?`答對了！${goal.join('、')}`:valid?(state.level===2?'還有其他公因數。':divisorMode?'有沒有更大的公因數？':'看看有沒有更早的共同車站。'):divisorMode?'檢查每一車有沒有餘數。':'兩車都會停嗎？')
  }
 },
 solution:routeProof
})
