const bills=[1,2,5,10,20,50,100],coinModes=['認硬幣','付錢','換硬幣'];
let market,modeK,coinsK,unitK,targetK,selectedK,showK,readK,previewK,focusK,pairK;
const coinName=k=>k<10?k+' 角':(k/10)+' 元';
const amountK=v=>v===0?'0 元':[v>=10?Math.floor(v/10)+' 元':'',v%10?(v%10)+' 角':''].filter(Boolean).join(' ');
const priceK=v=>'$'+Math.floor(v/10)+'.'+v%10+'0';
const totalK=a=>a.reduce((s,v)=>s+v,0);
const exchangeSet=(unit,target)=>[unit,unit*2,unit*5,unit*10].filter(k=>k<target);
const fitsK=(mode,target,unit,v)=>mode===2?exchangeSet(unit,target).includes(v):bills.includes(v);
function priceTask(l){
 if(!l){
  const target=pick(bills);
  const choices=shuffled([target,pick(bills.filter(v=>v!==target)),...shuffled(bills)].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3));
  return {l,target,choices}
 }
 if(l===1)return {l,target:rand(1,100),unit:1};
 const unit=pick([1,10]);return {l,target:unit*pick([2,5,10]),unit}
}
function changeCoins(v,types){
 const result=[];
 for(const k of types.slice().sort((a,b)=>b-a))while(v>=k){result.push(k);v-=k}
 return result
}
function newMarket(m,question){
 modeK=m;selectedK=0;unitK=question?.unit||1;targetK=question?.target??[1,35,10][m];pairK=[1,100];
 coinsK=question?[]:[[],[20,10,5],[5,5]][m];
 showK=m===0;readK=false;focusK=-1
}
function drawCoinK(v,cls='moneyK'){
 return svg('-65 -65 130 133',coinPic(v,0,0,59),cls,coinName(v))
}
function purseK(){
 const compact=coinsK.length>10;
 const tokens=compact?bills.filter(n=>coinsK.includes(n)):coinsK;
 const figures=tokens.map(v=>{
  const count=coinsK.filter(val=>val===v).length;
  return btn('removeK',drawCoinK(v)+(compact?`<span>${count} 枚</span>`:''),'looseK'+(v===focusK?' newK':''),v,'取回一枚'+coinName(v))
 }).join('');
 return `<div class="trayK" id="trayK"><div class="insideK ${tokens.length>5?'doubleK':''} ${compact?'compactK':''}">${figures||'<span class="dropK">放入硬幣</span>'}</div>
 <div class="summaryK row"><span id="countK">${coinsK.length} 枚</span>
 ${state.challenge&&!state.solved?'':btn('showK',(showK?amountK(totalK(coinsK)):'? 元')+icon(showK?'eyeoff':'eye',22),'btn sumK',0,'顯示或遮起錢盤總值')}
 ${btn('emptyK',icon('clear',23),'round',0,'清空錢盤',coinsK.length&&!state.solved?'':'disabled')}</div></div>`
}
function saleK(){
 const test=state.challenge;
 if(modeK===1)return `<div class="stallK"><div class="eavesK"></div>
 ${svg('0 0 340 174',`${clerkCoin(111,84,1.4)}<rect x="22" y="126" width="302" height="33" rx="15" fill="#e69442" stroke="#96562a" stroke-width="4"/>
 <ellipse cx="224" cy="130" rx="85" ry="17" fill="#f0fbff" stroke="#70a4b1" stroke-width="4"/>${snackCoin(222,102,1.14)}`,'shopK','蛋撻小店')}
 ${test?`<div class="priceK">${priceK(targetK)}</div>`:btn('priceK',priceK(targetK)+icon('pencil',23),'priceK',0,'修改標價')}
 ${test?'':btn('sayK',(readK?amountK(targetK):'讀標價')+icon(readK?'eyeoff':'eye',20),'chip sayK')}</div>`;
 const possible=[unitK*2,unitK*5,unitK*10];
 return `<div class="fromK trayK">
 ${test?'':segment('targetK',possible.map(coinName),possible.indexOf(targetK),'要換的硬幣')}
 ${drawCoinK(targetK,'largeK')}<strong>${coinName(targetK)}</strong></div>`
}
function bigK(){
 if(state.challenge){
  return `<div class="recogniseK"><div class="coinLightK">${drawCoinK(targetK,'largeK')}</div>
  <div class="stack askK"><h2>這枚硬幣值多少？</h2>
  <div class="row">${market.choices.map(v=>btn('nameK',coinName(v),'btn',v)).join('')}</div></div></div>`
 }
 return `<div class="pairK">${pairK.map((v,i)=>btn('sideK',
  drawCoinK(v,'largeK')+`<div><b>${showK?coinName(v):'?'}</b><span>${showK?priceK(v):'　'}</span></div>`,
  'coinLightK',i,i?'選右方硬幣':'選左方硬幣',`aria-pressed="${i===selectedK}"`)).join('')}</div>`
}
function marketDraw(){
 const test=state.challenge,types=modeK===2?exchangeSet(unitK,targetK):bills;
 const palettes=types.map(v=>btn('coinK',drawCoinK(v)+`<span>${coinName(v)}</span>`,'payK drag',v,'選擇'+coinName(v),state.solved?'disabled':'')).join('');
 stage.innerHTML=`<div class="counterK">
 ${!test?`<div class="row switchK">${segment('modeK',coinModes,modeK,'使用方式')}
 ${modeK===0?btn('showK',imageLabel(showK?'eyeoff':'eye',showK?'遮起':'揭開'),'btn'):modeK===2?
 segment('unitK',['角組','元組'],Number(unitK===10),'換幣組別'):btn('otherK',icon('dice',24),'round',0,'換個價錢')}</div>`:''}
 ${modeK?`<div class="saleK">${saleK()}${modeK===2?`<span class="equalsK">${showK?(totalK(coinsK)===targetK?'=':`<small>${totalK(coinsK)<targetK?'不足':'多了'}</small>`):'?'}</span>`:''}${purseK()}</div>`:bigK()}
 ${modeK||!test?`<div class="row walletK">${palettes}
 ${test?btn('check','核對','btn yellow'):modeK===2&&types.length>1?btn('comboK',imageLabel('swap','換一換'),'btn primary'):''}</div>`:''}</div>`;
 if(state.solved)$$('#stage button').forEach(b=>b.disabled=true)
}
function resetCashK(){
 if(state.challenge&&!state.solved)clearResult();
 focusK=-1
}
function takeK(v,side=null){
 if(state.solved)return;
 resetCashK();
 if(modeK===0){
  pairK[side??selectedK]=v;selectedK=1-(side??selectedK)
 }else{
  if(!fitsK(modeK,targetK,unitK,v))return;
  if(totalK(coinsK)+v>100){toast('錢盤最多放 10 元。');return}
  coinsK.push(v);focusK=v
 }
 marketDraw()
}
function changePriceK(){
 const dollars=Math.floor(previewK/10),cents=previewK%10;
 modal(`<h2>標價</h2><div class="stack editK"><strong>${priceK(previewK)}</strong>
 <div class="row">${stepper('dollarK',dollars,0,10,'元')} 元</div>
 <div class="row">${stepper('centK',cents,0,dollars===10?0:9,'角')} 角</div>
 ${btn('confirmK','完成','btn primary',0,'',previewK===0?'disabled':'')}</div>`)
}
function checkK(v){
 if(state.solved)return;
 const correct=v===targetK;
 let msg;
 if(modeK===0)msg=correct?'對了，是 '+coinName(v)+'。':targetK===1||targetK===100?'兩枚都寫着 10。再看幣色和圈邊。':'留意數字上面的「毫」或「圓」。';
 else if(correct)msg=`${coinsK.length} 枚硬幣，合共 ${amountK(v)}。`;
 else msg=v<targetK?'還未足夠，再放一枚試試。':'總值太多，點一枚硬幣取回。';
 feedback(correct,msg);if(correct){showK=true;marketDraw()}
}
function swapK(){
 const types=exchangeSet(unitK,targetK);
 const ways=[];
 function walk(n,i,a){
  if(!n){ways.push(a);return}
  for(let j=i;j<types.length;j++)if(types[j]<=n)walk(n-types[j],j,[...a,types[j]])
 }
 walk(targetK,0,[]);
 const key=coinsK.slice().sort((x,y)=>x-y).join(',');
 const at=ways.findIndex(w=>w.join(',')===key);
 coinsK=ways[(at+1)%ways.length]
}
run({
 init(){
  drag('.payK',(el,e)=>{
   if(state.solved)return;
   const v=+el.dataset.n;
   let ghost;
   const end=()=>{
    ghost?.remove();$('#trayK')?.classList.remove('hoverK')
   };
   return {move:ev=>{
    if(!ghost){
     ghost=document.createElement('div');ghost.className='ghostK';ghost.innerHTML=drawCoinK(v);document.body.append(ghost)
    }
    ghost.style.transform=`translate(${ev.clientX-40}px,${ev.clientY-40}px)`;
    const hit=document.elementFromPoint(ev.clientX,ev.clientY);
    $('#trayK')?.classList.toggle('hoverK',!!hit?.closest('#trayK'))
   },end:ev=>{
    const hit=document.elementFromPoint(ev.clientX,ev.clientY),side=hit?.closest('[data-act=sideK]');
    const small=Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<13;
    end();
    if(small||hit?.closest('#trayK'))takeK(v);
    else if(side)takeK(v,+side.dataset.n)
   },cancel:end}
  })
 },
 newRound(l,c){market=c?fresh(()=>priceTask(l),market):{l:0}},
 reset(){newMarket(market.l,state.challenge?market:null)},
 draw:marketDraw,
 prompt:()=>['看看幣面上的字和顏色。','把剛好的錢放進錢盤。','用其他硬幣換出相同幣值。'][modeK],
 action(k,n,b,e){
  if(state.solved)return;
  focusK=-1;
  if(k==='coinK'){if(e.detail===0)takeK(n);return}
  if(k==='modeK'){if(n===modeK)return;newMarket(n)}
  if(k==='unitK'){unitK=n?10:1;targetK=10*unitK;coinsK=[];showK=false}
  if(k==='targetK'){targetK=[2,5,10][n]*unitK;coinsK=[];showK=false}
  if(k==='sideK')selectedK=n;
  if(k==='sayK')readK=!readK;
  if(k==='showK')showK=!showK;
  if(k==='priceK'){previewK=targetK;changePriceK();return}
  if(k==='dollarK'||k==='centK'){previewK=clamp(previewK+n*(k==='dollarK'?10:1),0,100);changePriceK();return}
  if(k==='confirmK'){targetK=previewK;readK=false;coinsK=[];closeModal()}
  if(k==='otherK'){targetK=fresh(()=>rand(1,100),targetK);coinsK=[];readK=false}
  if(k==='removeK'){resetCashK();const i=coinsK.lastIndexOf(n);if(i>=0)coinsK.splice(i,1)}
  if(k==='emptyK'){coinsK=[];resetCashK()}
  if(k==='nameK'){checkK(n);return}
  if(k==='comboK')swapK();
  if(k==='check'){checkK(totalK(coinsK));return}
  marketDraw()
 },
 solution(){
  if(!modeK)return `${drawCoinK(targetK,'answerCoinK')}${coinName(targetK)}　${priceK(targetK)}`;
  const vals=changeCoins(targetK,modeK===2?exchangeSet(unitK,targetK):bills);
  return `<p>其中一種放法</p><div class="row wrap sampleK">${vals.map(v=>drawCoinK(v)).join('')}</div>${amountK(targetK)}`
 }
})
