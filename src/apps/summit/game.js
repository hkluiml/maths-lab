// Both number lines use the same origin. Only the value at 100% changes.
let wholeS, kindS, rateS, showS, fractionsS, summitRound;
const kindNames=['部分','增加','減少'];
function percentS(whole,kind,rate){
 const end=[rate,100+rate,100-rate][kind],change=whole*rate/100,amount=whole*end/100;
 return {whole,kind,rate,end,change,amount}
}
function simpleS(p){
 let a=p,b=100;
 while(b)[a,b]=[b,a%b];
 return {n:p/a,d:100/a}
}
const limitS=k=>[150,50,100][k];
const positionS=p=>80+p*6.4;
const fromPointS=(x,k)=>{
 const end=Math.round((x-80)/32)*5;
 return clamp([end,end-100,100-end][k],0,limitS(k))
};
function makeSummit(l){
 const whole=pick([20,40,50,60,80,120,150,200]),kind=l===2?pick([1,2]):0;
 const step=whole%20===0?5:10;
 const rate=kind?rand(1,50/step)*step:pick([10,20,25,30,40,50,60,70,75,80,90,120,150].filter(v=>!(v%step)));
 return {...percentS(whole,kind,rate),l}
}
function sumText({whole,kind,rate,end,change,amount},covered=false){
 const amountStr=covered?'?':fmt(amount),part=covered?'?':fmt(change);
 if(kind===0)return `${whole} × ${rate}% = <b>${amountStr}</b>`;
 return `${whole} ${kind===1?'+':'−'} <strong>${part}</strong> = <b>${amountStr}</b>`
}
function fractionTextS(p){
 const {n,d}=simpleS(p);
 return `${p}% = ${frac(p,100)}${d===100?'':' = '+(d===1?n:frac(n,d))} = ${fmt(p/100,2)}`
}
function readoutS(){
 const values=percentS(wholeS,kindS,rateS);
 if(state.challenge&&!state.solved){
  const {l,whole,kind,rate,amount}=summitRound;
  if(l===0)return `纜車位置　<b>${rateS}%</b>`;
  return `對應數量　<b>${fmt(values.amount)}</b>`
 }
 if(fractionsS)return fractionTextS(values.end);
 return (kindS?`<small>${wholeS} × ${rateS}% = ${showS?fmt(values.change):'?'}</small>`:'')+sumText(values,!showS)
}
function summitGraph(){
 const {end,amount,change}=percentS(wholeS,kindS,rateS),x=positionS(end),base=positionS(100);
 const secret=state.challenge&&!state.solved;
 const pc=secret&&state.level>0?'?%':end+'%',value=(!secret&&!showS||secret&&state.level===0)?'?':fmt(amount);
 const color=kindS===2?'#7540ac':'#bd4016',fill=kindS===2?'#ab75f2':'#ff8644';
 const label=(xx,yy,text,fs=26,ink='#144969')=>`<text x="${xx}" y="${yy}" font-size="${fs}" style="fill:${ink}" text-anchor="middle">${text}</text>`;
 const interval=kindS?Math.min(100,end):0;
 const refs=[0,50,100,150].filter(v=>Math.abs(v-end)>=18&&(v===100||v===0||!secret));
 const line=yy=>`<path d="M80 ${yy}H1040" stroke="#214961" stroke-width="4" stroke-linecap="round"/>${repeat(31,i=>{
  const xx=80+i*32,len=i%2?6:i%10===0?18:11;
  return `<path d="M${xx} ${yy-len}v${len*2}" stroke="${i===20?'#00694d':'#244d67'}" stroke-width="${i%2?2:4}" stroke-linecap="round"/>`
 })}`;
 const valbox=(yy,txt,ink,id)=>`<rect x="${x-59}" y="${yy-33}" width="118" height="48" rx="16" fill="${ink}" stroke="white" stroke-width="3"/><g id="${id}">${label(x,yy+2,txt,31,'white')}</g>`;
 return `<rect x="5" y="110" width="1110" height="226" fill="#fffef0" rx="32" stroke="white" stroke-width="4"/>
 <rect x="80" y="194" width="960" height="64" rx="5" fill="#e7eff3"/>
 <rect x="80" y="194" width="640" height="64" fill="#caebda"/>
 <rect x="80" y="194" width="${Math.min(end,100)*6.4}" height="64" fill="#61d2c3"/>
 <rect id="pieceS" x="${positionS(interval)}" y="194" width="${rateS*6.4}" height="64" fill="${fill}"/>
 ${repeat(15,i=>`<path d="M${80+64*i} 194v64" stroke="white" stroke-width="3"/>`)}
 <path d="M${base} 165V280" stroke="#006955" stroke-width="4" stroke-dasharray="7 5"/>
 ${line(194)}${line(258)}
 ${refs.map(v=>label(positionS(v),157,v+'%',v===100?31:25,v===100?'#046c5a':'#456279')+label(positionS(v),307,v===0||v===100||showS&&!secret?fmt(wholeS*v/100):'·',v===100?31:26,v===100?'#046c5a':'#456279')).join('')}
 <path d="M${x} 90V285" stroke="white" stroke-width="11" stroke-linecap="round"/>
 <path d="M${x} 90V285" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
 ${kindS&&rateS>=15?label((x+base)/2,236,secret?'':(kindS===1?'+':'−')+rateS+'%',26,'#342042'):''}
 ${valbox(154,pc,color,'pcS')}${valbox(305,value,'#175a88','amtS')}
 <g id="carS" class="drag" transform="translate(${x} 0)">${summitCab(0,12,.83)}<rect x="-55" y="2" width="110" height="104" fill="transparent"/></g>`
}
function summitSync(){
 const val=percentS(wholeS,kindS,rateS);
 $('#liveS').innerHTML=summitGraph();
 $('#mathS').innerHTML=readoutS();
 const t=$('#cableS');
 t.setAttribute('aria-valuenow',val.end);
 t.setAttribute('aria-valuetext',state.challenge&&state.level>0&&!state.solved?fmt(val.amount):val.end+'%');
 const read=$('#readS');
 if(read)read.textContent=state.challenge&&state.level>0?fmt(val.amount):rateS+'%';
 const sign=state.challenge&&kindS===2?-1:1;
 for(const b of $$('[data-act=rateS]'))b.disabled=state.solved||rateS+sign*Number(b.dataset.n)>limitS(kindS)||rateS+sign*Number(b.dataset.n)<0;
}
function summitTarget(){
 const {l,whole,amount,rate,kind}=summitRound;
 return l===0?`${amount} 是 ${whole} 的百分之幾？`:l===1?`${whole} 的 ${rate}% 是多少？`:`${whole} ${kindNames[kind]} ${rate}% 後是多少？`
}

function summitDraw(){
 const choose=state.challenge;
 const rateArrows=`<div class="stepper rateControl">${btn('rateS',icon('minus',21),'',-5,'減少讀數')}<output id="readS"></output>${btn('rateS',icon('plus',21),'',5,'增加讀數')}</div>`;
 stage.innerHTML=`<div class="hillS">
 <div class="summitTop row">${choose?`<div class="askS">${summitTarget()}</div>`:`<div class="row"><span class="wholeS">100% =</span>${stepper('wholeS',wholeS,10,200,'整體',10)}</div>${segment('kindS',kindNames,kindS,'百分數用途')}${rateArrows}`}</div>
 <div class="cableWrap">${svg('0 0 1120 344',`<defs><linearGradient id="grassS" x2="0" y2="1"><stop offset=".65" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id="hillFade" x="-50%" y="-10%" width="200%" height="120%"><rect x="-510" y="0" width="2150" height="390" fill="url(#grassS)"/></mask></defs><g class="sceneryS" mask="url(#hillFade)">${cloud(235,50,.91)}${cloud(968,56,.9)}${summitHills()}</g>
 <path d="M-350 12H1470" stroke="#365575" stroke-width="6"/>
 <g id="liveS"></g>`,'cableDraw','纜車下方是百分數和數量兩條數線')}
 <div class="drag" id="cableS" tabindex="0" role="slider" aria-label="拖動纜車" aria-valuemin="${kindS===1?100:0}" aria-valuemax="${kindS===2?100:150}"></div>
 </div>
 <div class="sumPanel plate">
 <div id="mathS"></div>
 <div class="row">${choose?rateArrows+btn('check','核對','btn yellow'):
 btn('fracS',fractionsS?'算式':'分數','btn')+btn('showS',imageLabel(showS?'eyeoff':'eye',showS?'遮起':'揭開'),'btn primary')}</div>
 </div></div>`;
 summitSync()
}
function changeRateS(r){
 if(state.solved)return;
 if(state.challenge&&$('#msg').dataset.tone)clearResult();
 rateS=clamp(r,0,limitS(kindS));summitSync()
}
function solveS(){
 const {l,rate,end,amount,kind,whole,change}=summitRound;
 const {end:chosen}=percentS(wholeS,kindS,rateS);
 if(rateS===rate){
  showS=true;feedback(true,kind?`${whole} 的 ${rate}% 是 ${change}，${kindNames[kind]}後是 ${amount}。`:`${whole} 的 ${rate}% 是 ${amount}。`);
  summitSync()
 }else feedback(false,(kind?'原量在 100%，':'每大格是 10%，')+`相當於 ${kind?whole:fmt(whole/10)}。再往${chosen<end?'右':'左'}移。`)
}
run({
 init(){
  drag('#cableS',(el,e)=>{
   if(state.solved)return;
   const old=rateS,move=ev=>{const p=pointAt($('.cableDraw'),ev);changeRateS(fromPointS(p.x,kindS))};
   move(e);return {move,end:move,cancel:()=>changeRateS(old)}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.id!=='cableS')return;
   const d=kindS===2?-5:5,rate=({ArrowUp:rateS+d,ArrowDown:rateS-d,ArrowRight:rateS+d,ArrowLeft:rateS-d,Home:kindS===2?100:0,End:kindS===2?0:limitS(kindS)})[e.key];
   if(rate!==undefined){e.preventDefault();changeRateS(rate)}
  })
 },
 newRound(l,c){summitRound=c?fresh(()=>makeSummit(l),summitRound):percentS(50,0,60)},
 reset(){
  wholeS=summitRound.whole;kindS=summitRound.kind;rateS=state.challenge?0:summitRound.rate;
  showS=!state.challenge;fractionsS=false
 },
 draw:summitDraw,
 prompt:()=>state.level===2?'由 100% 出發，移動纜車。':'移動纜車，對齊兩條數線。',
 action(k,n){
  if(k==='wholeS'){wholeS=clamp(wholeS+n,10,200);drawAgain()}
  if(k==='kindS'){
   if(kindS===n)return;
   if(kindS===0)rateS=n?20:rateS;
   else if(n===0)rateS=percentS(wholeS,kindS,rateS).end;
   kindS=n;rateS=clamp(rateS,0,limitS(kindS));fractionsS=false;drawAgain()
  }
  if(k==='rateS')changeRateS(rateS+n*(state.challenge&&kindS===2?-1:1));
  if(k==='showS'){showS=!showS;if(!showS)fractionsS=false;drawAgain()}
  if(k==='fracS'){fractionsS=!fractionsS;showS=true;drawAgain()}
  if(k==='check')solveS()
 },
 solution(){
  const {whole,rate,amount,kind,change,end,l}=summitRound;
  return `<p>100% 對應 ${whole}。每大格 10% 對應 ${fmt(whole/10)}。</p>`+(l===0?`${amount} ÷ ${whole} = ${fmt(rate/100)} = ${rate}%`:(kind?`<p>${whole} × ${rate}% = ${change}，新數量佔 ${end}%。</p>`:'')+sumText(summitRound))
 }
})
