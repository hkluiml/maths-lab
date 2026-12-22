let tripF,aF,bF,minusF,valueF,progressF,answerF,movingF;
function voyageF(a,b,minus){
 const value=minus?a-b:a+b;
 const fixed=minus?value:a;
 // 1N2 uses two one-digit parts. Adding or removing zero is a separate case.
 const basic=(b<=9&&fixed<=9)||b===0||fixed===0;
 return {fixed,value,ok:basic&&[a,b,value].every(x=>Number.isInteger(x)&&x>=0&&x<=18)}
}
const cabinF=i=>[427+69*(i%9),179+97*Math.floor(i/9)];
const pierF=i=>[39+61*(i%5),99+67*Math.floor(i/5)];
function travellerF(fixed,b,i,minus,p){
 const [x,y]=pierF(i),[u,v]=cabinF(fixed+i);
 const toBoat=minus?1-p:p;
 const q=toBoat===0||toBoat===1||b<=1?toBoat:clamp(2.15*toBoat-1.15*i/(b-1),0,1);
 return [x+(u-x)*q,y+(v-y)*q-49*4*q*(1-q),q]
}
function passengerTaskF(l){
 let a,b,minus=l===1;
 if(l===2){
  const v=rand(1,18);
  [a,b,minus]=pick([[v,v,true],[v,0,true],[0,v,false],[v,0,false]])
 }else if(minus){b=rand(1,9);a=rand(1,9)+b}
 else{a=rand(1,9);b=rand(1,9)}
 const {value}=voyageF(a,b,minus);
 const near=value===18?17:value===0?1:value+pick([-1,1]);
 const others=[a,b,minus?a+b:Math.abs(a-b),value-1,value+1,value-2,value+2].filter(k=>k!==value&&k!==near&&k>=0&&k<=18);
 return {l,a,b,minus,options:shuffled([value,near,pick(others)])}
}
function setF(a,b,m){
 stopAnimation();aF=a;bF=b;minusF=m;valueF=voyageF(a,b,m).value;
 progressF=0;answerF=movingF=false
}
function onDeckF(){
 const count=voyageF(aF,bF,minusF).fixed;
 return repeat(count,i=>group(...cabinF(i),.6,animalV(1),'0'))
  +repeat(bF,i=>`<g class="guestF" data-index="${i}">${animalV(0,0,0,.56)}</g>`)
}
function renderF(p){
 progressF=clamp(p,0,1);
 const fixed=voyageF(aF,bF,minusF).fixed;
 $$('.guestF').forEach((el,i)=>{
  const [x,y,q]=travellerF(fixed,bF,i,minusF,progressF);
  el.setAttribute('transform',`translate(${x} ${y})`);
  el.dataset.place=q===1?'boat':q===0?'pier':'moving'
 });
 const range=$('#slideF');
 if(range)range.value=String(Math.round(100*progressF));
 const action=$('[data-act=sailF]');
 if(action){
  const label=movingF?'暫停':progressF===1?'放回':minusF?'下船':'上船';
  if(action.dataset.place!==label){action.dataset.place=label;action.innerHTML=imageLabel(movingF?'pause':progressF===1?'undo':'play',label)}
 }
}
function sailF(){
 if(movingF){stopAnimation();movingF=false;renderF(progressF);return}
 const start=progressF,to=start===1?0:1;
 if(!bF){renderF(to);if(!state.solved)toast(`沒有人${minusF?'下':'上'}船，乘客數目不變。`);return}
 movingF=true;
 const ms=(1080+bF*58)*Math.abs(start-to);
 tween(ms,t=>renderF(start+(to-start)*t),()=>{movingF=false;renderF(to)})
}
function arithmeticF(){
 const test=state.challenge;
 const number=(n,i)=>test?`<b>${n}</b>`:btn('setF',String(n)+icon('pencil',18),'inputF',i,i?'改變上船或下船的人數':'改變船上原有的人數');
 const ans=answerF?valueF:'?';
 return `<div class="row formulaF">${number(aF,0)}<span>${minusF?'−':'+'}</span>${number(bF,1)}<span>=</span>
 ${test?`<b class="totalF">${ans}</b>`:btn('answerF',ans+icon(answerF?'eyeoff':'eye',21),'inputF totalF',0,'遮起或揭開答案')}</div>`
}
function showF(){
 const test=state.challenge;
 const operation=`<div class="row switchesF">
 ${btn('reverseF',imageLabel('swap','加減互換'),'btn')}
 ${minusF?btn('allF','全下船','btn'):btn('swapF','交換加數','btn')}
 ${btn('nothingF',minusF?'沒有人下船':'沒有人上船','btn')}
 ${btn('diceF',icon('dice',24),'round',0,'換一組')}</div>`;
 const play=`<div class="row barF">${btn('sailF','','btn primary',0,'播放或暫停乘客移動')}
 <input aria-label="上船或下船進度" min="0" max="100" type="range" value="0" id="slideF"></div>`;
 const opts=tripF.options?.map(n=>btn('chooseF',n,'btn yellow',n,'',state.solved?'disabled':'')).join('');
 stage.innerHTML=`<div class="tripF"><div class="row superF">${arithmeticF()}${test?`<div class="row selectF">${opts}</div>`:operation}</div>
 <div class="frontF">${svg('0 0 1110 450',harbourF()+`<g id="partyF">${onDeckF()}</g>`,'harbourF','左邊是碼頭，右邊是渡輪。小兔上船或下船。')}</div>${play}</div>`;
 $('#slideF').addEventListener('input',e=>{stopAnimation();movingF=false;renderF(+e.target.value/100)});
 renderF(progressF)
}
function editF(i){
 const max=i?(minusF?aF:18-aF):18;
 integerPad(i?(minusF?'下船人數':'上船人數'):'船上原有乘客',i?bF:aF,0,max,v=>{
  setF(i?aF:v,i?v:bF,minusF);showF()
 },v=>voyageF(i?aF:v,i?v:bF,minusF).ok,minusF?'下船和餘下各最多 9 人，也可全下船或不下船。':'兩組各最多 9 人，或其中一組是 0 人。')
}
run({
 newRound(l,c){tripF=c?fresh(()=>passengerTaskF(l),tripF):{a:5,b:3,minus:false}},
 reset(){setF(tripF.a,tripF.b,tripF.minus)},
 draw:showF,
 prompt:()=>minusF?'小兔下船，船上還有多少位乘客？':'小兔上船，船上共有多少位乘客？',
 action(k,n){
  if(k==='sailF'){sailF();return}
  if(k==='chooseF'){
   if(state.solved)return;
   const ok=n===valueF;
   feedback(ok,ok?`船上有 ${valueF} 位乘客。`:!bF?'沒有人移動，船上的人數會變嗎？':minusF?'下船後只數船上的乘客。':'上船後把兩組乘客合起來數。');
   if(ok){stopAnimation();movingF=false;progressF=1;answerF=true;showF()}
   return
  }
  if(k==='answerF'){answerF=!answerF;$('.formulaF').outerHTML=arithmeticF();return}
  stopAnimation();movingF=false;
  if(k==='setF'){renderF(progressF);editF(n);return}
  if(k==='reverseF')setF(valueF,bF,!minusF);
  if(k==='swapF')setF(bF,aF,false);
  if(k==='allF')setF(aF,aF,true);
  if(k==='nothingF')setF(aF,0,minusF);
  if(k==='diceF'){
   const q=passengerTaskF(+minusF);setF(q.a,q.b,q.minus)
  }
  showF()
 },
 solution(){
  const verb=minusF?'下船':'上船',special=bF===0?'沒有人'+verb+'，船上的人數不變。':minusF&&valueF===0?'全部乘客都下船了。':`原來有 ${aF} 人，再有 ${bF} 人${verb}。`;
  return `<p>${special}</p><div class="math">${aF} ${minusF?'−':'+'} ${bF} = ${valueF}</div>`
 }
})
