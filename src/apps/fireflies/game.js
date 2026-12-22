const layoutsB=['散開','靠近','找 10 隻','2 隻','5 隻','10 隻'],lengthsB=[0,0,0,2,5,10];
let nightB,nB,styleB,homeB,guideB,guessesB,hiddenB,shownB,countB,flightB;
function roundB(l){
 const n=rand(21,100);
 if(l===0){
  const target=rand(0,2),bases=[rand(16,22),rand(46,54),rand(82,91)];
  const num=bases[target]+pick([-6,-4,-3,3,4,6]);
  return {l,n:num,answer:bases[target],options:shuffled(bases)}
 }
 return {l,n,answer:n,options:shuffled([n,n===100?99:n+1,n-10])}
}
function randomFieldB(n,x0=65,x1=1035){
 if(!n)return [];
 const scale=Math.min(1.68,.0126*Math.sqrt((x1-x0)*377/n)),points=[];
 for(let a=0;a<2700&&points.length<n;a++){
  const x=rand(x0+4,x1-4),y=rand(42,409);
  if(points.every(([u,v])=>Math.abs(u-x)>54*scale||Math.abs(v-y)>46*scale))points.push([x,y,scale])
 }
 if(points.length===n)return points.sort((a,b)=>a[0]-b[0]);
 const cols=Math.min(n,Math.ceil(Math.sqrt(n*(x1-x0)/397)));
 const rows=Math.ceil(n/cols);
 const w=(x1-x0)/cols,h=397/rows;
 const z=Math.min(1.6,.0142*Math.min(w,h));
 return shuffled(Array.from({length:cols*rows},(_,i)=>i)).slice(0,n).map(i=>
  [x0+w*(i%cols+.5+rand(-10,10)/100),32+h*(Math.floor(i/cols)+.5+rand(-10,10)/100),z]
 ).sort((a,b)=>a[0]-b[0])
}
function bundleB(n,k){
 const total=Math.ceil(n/k),inside=k===2?2:5,rows=k===10?2:1;
 const perRow=Math.min(total,k===2?10:k===5?4:5),nRows=Math.ceil(total/perRow);
 const w=Math.min(1010/perRow,k===2?172:346),h=Math.min(406/nRows,k===10?216:140);
 const dx=Math.min((w-15)/inside,(h-12)/rows),z=Math.min(dx*.023,1.62);
 const points=[],areas=[];
 for(let i=0;i<total;i++){
  const x=548+(i%perRow-(perRow-1)/2)*w,y=226+(Math.floor(i/perRow)-(nRows-1)/2)*h;
  const last=Math.min(n,(i+1)*k);
  areas.push({x,y,w:w-6,h:h-8,last});
  for(let j=0;j<last-i*k;j++){
   const u=x+(j%inside-(inside-1)/2)*dx;
   const v=y+(Math.floor(j/inside)-(rows-1)/2)*dx*1.05;
   points.push([u,v,z])
  }
 }
 return {points,areas}
}
function layoutB(){
 if(styleB<=1)return {points:styleB===1?homeB.map(([x,y,z])=>[550+.73*(x-550),225+.76*(y-225),z]):homeB,areas:[]};
 if(styleB===2){
  const z=Math.min(1.12,...homeB.map(v=>v[2]),...guideB.map(v=>v[2]));
  const first=Array.from({length:10},(_,i)=>[87+i%5*51,197+Math.floor(i/5)*61,z]);
  return {points:first.concat(guideB.map(([x,y])=>[x,y,z])),areas:[{x:189,y:226,w:265,h:158,last:10}]}
 }
 return bundleB(nB,lengthsB[styleB])
}
function loadB(n){
 nB=n;styleB=0;guessesB=[null,null];countB=0;
 hiddenB=shownB=flightB=false;
 homeB=randomFieldB(n);guideB=randomFieldB(n-10,346,1041)
}
function lanternB(){
 const {points,areas}=layoutB();
 const pads=areas.map(({x,y,w,h,last},i)=>{
  const checked=shownB||last<=countB||styleB===2;
  const ret=group(x,y,1,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="${checked?'#28615d':'#29446b'}" fill-opacity=".88" stroke="${checked?'#a5ffe6':'#7197ba'}" stroke-width="3.5"/>
  ${styleB===2?'<text y="-106" font-size="36" text-anchor="middle" style="fill:#fff496">10 隻</text>':''}`);
  return styleB===2?ret:`<g class="packB drag" tabindex="0" role="button" data-pack="${i}" aria-label="第 ${i+1} 組">${ret}</g>`
 }).join('');
 const flies=points.map(([x,y,z])=>`<use class="lightB" pointer-events="none" href="#glowB" transform="translate(${x} ${y}) scale(${z})"/>`).join('');
 const cover=hiddenB?`<g id="shutterB"><rect x="3" y="3" width="1094" height="444" rx="37" fill="#233663"/>
 ${repeat(8,i=>cloud(78+i*141,381+(i%2)*33,2.1,'#395083'))}
 <text x="550" y="270" text-anchor="middle" font-size="141" style="fill:#fff4b4">?</text></g>`:'';
 return svg('0 0 1100 450',`<defs>${grad('nightB','#162248','#133957')}<g id="glowB">${fireflyB(0,0)}</g></defs>
 <rect x="3" y="3" width="1094" height="444" rx="37" fill="url(#nightB)"/>
 <path d="M0 388Q83 353 218 414T455 418Q754 358 833 415Q1092 333 1100 382V450H0" fill="#155267"/>
 ${fernB(27,392,1.62,13)}${fernB(1068,382,1.68,-29)}${fernB(92,438,.81,31,'#1d9184')}${fernB(1016,436,.84,-28,'#1c8378')}
 ${pads}${flies}${cover}`,'forestB','螢火蟲的排列')
}
function drawB(){
 const quiz=state.challenge;
 const option=quiz?
  nightB.options.map(n=>btn('choiceB',n+' 隻','btn yellow',n)).join(''):
  [0,1].map(i=>{
   const guess=guessesB[i],d=guess!==null&&shownB?Math.abs(guess-nB):null;
   return btn('guessB',`第 ${i+1} 次估 <b>${guess??'?'}</b>${d===null?icon('pencil',19):`<small>${d?'差 '+d+' 隻':'剛好'}</small>`}`,'btn estimateB',i,'第'+(i+1)+'次估計')
  }).join('');
 const answer=quiz?(state.solved?`<b class="sumB">${nB} 隻</b>`:''):btn('showB',`${shownB?nB:'?'} 隻 ${icon(shownB?'eyeoff':'eye')}`,'btn sumB',0,'顯示或隱藏總數');
 const change=quiz?'':btn('numberB',imageLabel('pencil','數量'),'btn',0,'設定螢火蟲數量')+btn('mixB',icon('dice'),'round',0,'換一群');
 const groupControls=segment('styleB',layoutsB,styleB,'螢火蟲排列方法');
 const counter=styleB>2?`<span class="uptoB">數到 ${countB||'?'} 隻</span>`:'';
 stage.innerHTML=`<div class="eveningB">
 <div class="row controlsB">${groupControls}${change}${btn('hideB',imageLabel(hiddenB?'eye':'eyeoff',hiddenB?'再看':'遮起'),'btn',0,'遮起或顯示螢火蟲')}</div>
 <div class="clearingB">${lanternB()}</div>
 <div class="row countB">${option}${!hiddenB?counter:''}${answer}</div>
 </div>`
}
function placeB(n){
 const before=layoutB().points;
 styleB=n;countB=0;hiddenB=false;
 const after=layoutB().points;
 drawB();
 const all=$$('.lightB');
 function move(t){
  for(let i=0;i<nB;i++){
   const a=before[i],b=after[i];
   const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
   all[i].setAttribute('transform',`translate(${x} ${y}) scale(${a[2]+(b[2]-a[2])*t})`)
  }
 }
 flightB=true;move(0);
 tween(730,move,()=>flightB=false)
}
function pointB(el){
 if(hiddenB||flightB||styleB<=2)return;
 const n=layoutB().areas[+el.dataset.pack]?.last;
 countB=n===countB?0:n||0;drawB()
}
run({
 init(){
  drag('.packB',el=>({end(){pointB(el)}}));
  stage.addEventListener('keydown',e=>{
   if(e.target.matches('.packB')&&[' ','Enter'].includes(e.key)){
    e.preventDefault();pointB(e.target);$(`[data-pack="${e.target.dataset.pack}"]`)?.focus({preventScroll:true})
   }
  })
 },
 newRound(l,c){nightB=c?fresh(()=>roundB(l),nightB):{n:47}},
 reset(){loadB(nightB.n);if(state.challenge&&nightB.l>0)styleB=nightB.l+3},
 draw:drawB,
 prompt:()=>nightB.l===0?'哪個數最接近？':'先數整組，再數餘下的螢火蟲。',
 action(k,n){
  if(flightB){stopAnimation();flightB=false;drawB()}
  if(k==='choiceB'){
   if(state.solved)return;
   const ok=n===nightB.answer;
   feedback(ok,ok?nightB.l===0?`共 ${nB} 隻，最接近 ${n} 隻。`:`共有 ${nB} 隻！`:nightB.l===0?'找出 10 隻，看看全部大約有幾組。':'由左至右，每按一組就知道數到哪裏。');
   if(ok){shownB=true;placeB(nightB.l===1?4:5)}else drawB();
   return
  }
  if(k==='styleB'){placeB(n);return}
  if(k==='hideB'){hiddenB=!hiddenB;drawB();return}
  if(k==='mixB'){loadB(fresh(()=>rand(10,100),nB));drawB();return}
  if(k==='numberB'){integerPad('螢火蟲數量',nB,10,100,v=>{loadB(v);drawB()});return}
  if(k==='guessB'){integerPad('第 '+(n+1)+' 次估計',guessesB[n]??10,1,100,v=>{guessesB[n]=v;drawB()});return}
  if(k==='showB'){shownB=!shownB;if(!shownB)countB=0;drawB()}
 },
 solution(){
  const unit=nightB.l===1?5:10,last=nB%unit,full=Math.floor(nB/unit);
  return `<div>${unit} 隻一組</div><p>${Array.from({length:full},(_,i)=>(i+1)*unit).join('、')}。${last?`餘下 ${last} 隻。`:''}</p>
  <div>共有 ${nB} 隻</div>${nightB.l===0?`<p>三個選項中，${nightB.answer} 最接近。</p>`:''}`
 }
})
