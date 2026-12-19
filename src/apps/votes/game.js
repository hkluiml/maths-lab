
const animals=['小兔','小貓','樹熊'],tints=['#fa879c','#ffbb39','#8399ed'],unitsV=[1,2,5];
let voteQ,ballots,viewV,unitV,verticalV,trailV;
function votingTask(l){
 const unit=l===2?rand(0,2):0,count=Array.from({length:3},()=>rand(1,l===0?8:l===1?16:7)*unitsV[unit]);
 return {l,unit,count,ask:rand(0,2),vertical:!!rand(0,1)}
}
function voteAnswer(q){return q.count[q.ask]}
function marksV(n){return Array.from({length:Math.ceil(n/5)},(_,i)=>Math.min(5,n-5*i))}
function stepGraph(count,unit){
 const step=unitsV[unit],n=Math.max(5,Math.ceil(Math.max(...count)/step));
 return {step,n,axis:n*step,values:count.map(v=>v/step)}
}
function animalToken(i,cls=''){
 return svg('-60 -74 120 108',animalV(i),cls,animals[i])
}
function chartTitle(x,y,label,size=27,color='#24464b',anchor='middle'){
 return `<text x="${x}" y="${y}" font-size="${size}" style="fill:${color}" text-anchor="${anchor}">${label}</text>`
}
function tallyV(v){
 const strokes=['M-21-19H22','M1-19V20','M1-2H19','M-15 0V20','M-23 20H24'];
 return `<g stroke="#315457" stroke-linecap="round" stroke-width="5" fill="none">${strokes.slice(0,v).map(d=>`<path class="tallyMark" d="${d}"/>`).join('')}</g>`
}
function tallyTable(){
 return `<rect x="42" y="16" width="780" height="382" rx="18" stroke="#91bc9c" fill="#fffffa" stroke-width="4"/>
 <path d="M246 17V396M42 87H822M42 190H822M42 294H822" fill="none" stroke="#91bc9c" stroke-width="4"/>
 ${chartTitle(144,62,'動物',30)}${chartTitle(525,62,'票數記錄',30)}
 ${ballots.map((v,i)=>group(0,139+i*103,1,`${animalV(i,94,7,.65)}${chartTitle(180,9,animals[i])}
 ${marksV(v).map((a,j)=>group(327+j*125,0,1.38,tallyV(a))).join('')}`)).join('')}`
}
function pictureV(vertical){
 const full=Math.max(5,...ballots);
 const unit=(vertical?340:660)/full;
 const z=vertical?Math.min(.95,unit/110):Math.min(.99,unit/125);
 return `<g stroke="#539e78" stroke-width="4" fill="none">
 ${vertical?'<path d="M46 355H821M300 9V410M562 9V410"/>':'<path d="M155 4V413M29 143H833M29 277H833"/>'}</g>
 ${ballots.map((v,i)=>{
  const x=171+i*261,y=78+i*133;
  return `<g class="rowV">${vertical?chartTitle(x,395,animals[i],32):chartTitle(89,y+11,animals[i],30)}
  ${repeat(v,j=>`<g class="pictV">${vertical?animalV(i,x,352-unit*(j+.5)+18*z,z):animalV(i,163+unit*(j+.5),y+15*z,z)}</g>`)}</g>`
 }).join('')}`
}
function barsV(vertical){
 const {step,axis,n,values}=stepGraph(ballots,unitV),dx=677/n,dy=328/n;
 const ticks=repeat(n+1,i=>{
   const x=139+i*dx,y=348-i*dy;
   return `<path d="${vertical?`M95 ${y}H814`:`M${x} 21V351`}" stroke="${i?'#bbdac7':'#284962'}" stroke-width="${i?2:5}"/>
   ${n<=12||i%2===0||i===n?vertical?chartTitle(72,y+8,i*step,n>12?17:23,'#245661','end'):chartTitle(x,388,i*step,n>12?18:23):''}`
 });
 const bars=values.map((v,i)=>{
  const x=214+240*i,y=37+110*i;
  return `<rect class="voteBar" fill="${tints[i]}" stroke="#2f586b" stroke-width="3.5" rx="1.5" ${vertical?`x="${x-59}" y="${348-v*dy}" width="118" height="${v*dy}"`:`x="139" y="${y}" width="${v*dx}" height="78"`}/>
  ${vertical?chartTitle(x,396,animals[i],30):chartTitle(78,y+50,animals[i],29)}`
 }).join('');
 return `${ticks}${bars}<path d="${vertical?'M95 10V348H820':'M139 20V351H825'}" fill="none" stroke="#284962" stroke-width="4"/>
 ${vertical?chartTitle(28,23,'票',23):chartTitle(849,387,'票',23)}`
}
function updateGraph(){
 const c=state.challenge;
 $('#graphV').innerHTML=viewV===0?pictureV(verticalV):viewV===1?tallyTable():barsV(verticalV);
 $('#keyV').innerHTML=viewV===0?'一個圖像代表 1 票':viewV===1?'一個正字代表 5 票':`每格代表 ${unitsV[unitV]} 票`;
 if(!c){
  $$('[data-act=vote]').forEach((b,i)=>{
   b.disabled=ballots[i]>=20;
   $('output',b).textContent=ballots[i]+' 票'
  });
  $('[data-act=undoV]').disabled=!trailV.length
 }
}
function drawVotes(){
 const c=state.challenge;
 const change=btn('direction',icon('rotate')+(verticalV?'橫放':'直放'),'btn','','',viewV===1?'hidden':'');
 const stack=`<div class="votePage">
 <div class="pollPlot plate">
 <div class="row headerV"><b>最喜愛的動物</b><span id="keyV"></span></div>
 <svg id="graphV" viewBox="0 0 865 420" aria-label="最喜愛的動物投票結果" role="img"></svg>
 </div>
 ${c?`<div class="voteAsk"><div class="row">${animalToken(voteQ.ask,'badgeV')}<b id="wantedV">${animals[voteQ.ask]}有多少票？</b></div>
 <div class="row">${field('countV','票數',2)} 票 ${btn('check','檢查','btn primary')}${change}</div></div>`:
 `<div class="voteSettings">${segment('chartV',['象形圖','頻數表','棒形圖'],viewV,'圖表')}
 ${viewV===2?`<div class="row scaleV">每格 ${segment('stepV',unitsV,unitV,'每格票數')} 票</div>`:''}${change}</div>
 <div class="animalPoll">
 ${animals.map((name,i)=>btn('vote',animalToken(i,'petV')+`<span>${name} <output></output></span>${icon('plus',22)}`,'btn castV',i,'投給'+name)).join('')}
 <div class="undoVotes">${btn('undoV',imageLabel('undo','撤回'),'btn')}${btn('clearV','清空','btn')}</div></div>`}
 </div>`;
 stage.innerHTML=stack;updateGraph()
}
run({
 newRound(l,c){voteQ=c?fresh(()=>votingTask(l),voteQ):{count:[5,3,4],unit:0,l:0,vertical:false}},
 reset(){ballots=voteQ.count.slice();viewV=voteQ.l;unitV=voteQ.unit;verticalV=voteQ.vertical;trailV=[]},
 draw:drawVotes,
 prompt:()=>['每個圖像只代表一票。','一筆算一票。','先看看每格代表多少票。'][state.level],
 action(k,n){
  if(k==='chartV'){viewV=n;drawAgain()}
  if(k==='direction'){const v=$('#countV')?.value;verticalV=!verticalV;drawAgain();if(v){$('#countV').value=v;$('#countV').disabled=state.solved}}
  if(k==='stepV'){unitV=n;drawAgain()}
  if(k==='vote'&&ballots[n]<20){trailV.push(ballots.slice());ballots[n]++;updateGraph()}
  if(k==='undoV'&&trailV.length){ballots=trailV.pop();updateGraph()}
  if(k==='clearV'&&ballots.some(v=>v)){trailV.push(ballots.slice());ballots=[0,0,0];updateGraph()}
  if(k==='check'&&state.challenge&&!state.solved){
   const v=numberOf('countV'),a=voteAnswer(voteQ);
   if(!Number.isFinite(v))return feedback(false,'填上票數。');
   if(v===a){$('#countV').disabled=true;feedback(true,`${animals[voteQ.ask]}有 ${a} 票！`)}
   else feedback(false,['只數所問的那一種動物。','完整的正字有五筆。',`一格代表 ${unitsV[unitV]} 票。`][viewV])
  }
 },
 solution(){
  const a=voteAnswer(voteQ),s=unitsV[unitV];
  return `<p>${animals[voteQ.ask]}</p>${viewV===0?`${a} 個圖像，${a} 票`:viewV===1?`${Math.floor(a/5)} × 5 + ${a%5} = ${a} 票`:`${a/s} × ${s} = ${a} 票`}`
 }
})
