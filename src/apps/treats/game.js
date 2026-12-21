let bagQ, bagA,bagB,minusC,shownC,packedC,markC,movingC=false,verifyC=false;
function modelC(a,b,minus){
 const t=Math.floor(a/10),u=a%10,x=Math.floor(b/10),y=b%10;
 const ok=Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&a<=99&&b<=99&&(minus?t>=x&&u>=y:a+b<100);
 const n=minus?t:t+x,k=minus?u:u+y,carry=!minus&&k>=10,answer=minus?a-b:a+b;
 return {t,u,x,y,ok,n,k,carry,answer,afterT:minus?t-x:n+Number(carry),afterU:answer%10}
}
function candyQuestion(l){
 if(l===0){let a=rand(10,89),b=10*rand(0,9-Math.floor(a/10))+rand(0,9-a%10);
  if(!b)b=10;return {a,b,m:false}}
 if(l===1){const t=rand(1,8),u=rand(1,9);return {a:t*10+u,b:10*rand(0,8-t)+rand(10-u,9),m:false}}
 const t=rand(1,9),u=rand(1,9);return {a:t*10+u,b:rand(0,t)*10+rand(1,u),m:true}
}
const matC=()=>modelC(bagA,bagB,minusC),treatPos=i=>[49+(i%5)*75,145+Math.floor(i/5)*166],loosePos=i=>[451+69*(i%5),102+79*Math.floor(i/5)];
const cellC=(x,y,i)=>[x-14+(i%2)*28,y-51+25.5*Math.floor(i/2)];
function crossC(x,y,w,h){
 return `<path d="M${x-w} ${y-h}l${2*w} ${2*h}m0 ${-2*h}l${-2*w} ${2*h}" fill="none" stroke="#853777" stroke-width="6" stroke-linecap="round"/>`
}
function bagFixedC(){
 const r=verifyC?modelC(bagA-bagB,bagB,false):matC(),ten=packedC?r.afterT:r.n,ones=packedC?r.afterU:r.k;
 const sumHeads=state.challenge&&!state.solved;
 const label=(x,s,c)=>`<text x="${x}" y="42" font-size="31" style="fill:${c}" text-anchor="middle">${s}</text>`;
 return `<rect x="3" y="4" width="391" height="419" rx="26" fill="#ffedc4" stroke="#fffaf0" stroke-width="6"/>
 <rect x="404" y="4" width="391" height="419" rx="26" fill="#e3f7f8" stroke="#fffaf0" stroke-width="6"/>
 ${label(200,sumHeads?'十位':ten+' 個十','#895024')}
 ${label(600,sumHeads?'個位':ones+' 個一','#195d76')}
 <path d="M21 56H371M425 56H774" stroke="#a377642e" stroke-width="3" stroke-linecap="round"/>
 ${repeat(r.n,i=>{
  const [x,y]=treatPos(i),removed=minusC&&!verifyC&&packedC&&i>=r.afterT;
  return `<g class="bundleC" opacity="${removed?.28:1}">${group(x,y,1,candyWrap())}${repeat(10,j=>dropCandy(...cellC(x,y,j),11.2,i>=r.t?1:0))}</g>${removed?crossC(x,y,22,53):''}`
 })}
 ${repeat(r.k,i=>{
  if(r.carry&&i<10)return '';
  const gone=minusC&&!verifyC&&packedC&&i>=r.afterU;
  const [x,y]=loosePos(i-(r.carry&&packedC?10:0));
  return `<g class="looseC" opacity="${gone?.24:1}">${dropCandy(x,y,26,i>=r.u?1:0)}</g>${gone?crossC(x,y,20,20):''}`
 })}
`
}
function moveCandyC(frac){
 const r=matC();if(!r.carry)return '';
 const [xx,yy]=treatPos(r.n);
 const mix=(a,b)=>a*(1-frac)+b*frac;
 const slots=repeat(10,i=>{
  const [a,b]=loosePos(i),[x,y]=cellC(xx,yy,i);
  return dropCandy(mix(a,x),mix(b,y)-Math.sin(frac*Math.PI)*36,mix(26,11.2),i>=r.u?1:0)
 });
 const outline=frac===0?`<rect id="dragC" class="drag" x="415" y="65" width="369" height="152" rx="22" fill="#ffce1d17" stroke="#c47109" stroke-dasharray="9 5" stroke-width="4"/>`:frac===1?`<rect id="dragC" class="drag" x="${xx-34}" y="${yy-73}" width="68" height="146" rx="14" fill="transparent" stroke="#d47e0e" stroke-width="5"/>`:'';
 return `<g class="movingC"><g opacity="${clamp((frac-.68)*3.125,0,1)}">${group(xx,yy,1,candyWrap())}</g>${slots}${outline}</g>`
}
function digitC(n,bg){
 return `<span style="color:${bg}">${n>=10?Math.floor(n/10):''}</span><span style="color:${bg}">${n%10}</span>`
}
function columnC(){
 const r=matC(),show=shownC||state.solved,a=verifyC?r.answer:bagA,b=bagB;
 const top=`<div></div><small>十位</small><small>個位</small>`;
 return `<div class="verticalC">${top}<div></div><span id="carryC">${r.carry&&packedC?'1':''}</span><div></div>
 <div></div>${digitC(a,'#b52e53')}
 <span>${minusC&&!verifyC?'−':'+'}</span>${digitC(b,minusC&&!verifyC?'#893e7c':'#106f92')}
 <div class="ruleC"></div><div></div>${show?digitC(verifyC?bagA:r.answer,'#234464'):'<span></span><span>?</span>'}</div>`
}
function setTradeC(value,from=packedC?1:0){
 const r=matC();if(!r.carry&&!minusC||state.solved)return;
 stopAnimation();movingC=false;verifyC=false;
 if(!r.carry){packedC=value;redrawCandy();return}
 movingC=true;
 tween(670*Math.abs(Number(value)-from)||1,p=>{
  const f=from+(Number(value)-from)*p;
  $('#jumpC').innerHTML=moveCandyC(f);
  $$('.looseC').forEach(el=>el.setAttribute('transform',`translate(0 ${(Number(packedC)-f)*158})`))
 },()=>{movingC=false;packedC=value;redrawCandy()})
}
function setCandy(a,b,m){
 stopAnimation();movingC=false;
 bagA=a;bagB=b;minusC=m;shownC=packedC=verifyC=false;
 const r=matC(),right=r.answer;
 const opts=shuffled([right,Math.abs(right+(m?10:-10)),right+1,right-1,right+10,right+2,right-2].filter((v,i,a)=>v>=0&&v<=99&&a.indexOf(v)===i).slice(0,3));
 markC=opts
}
function candyDraw(){
 const r=matC(),test=state.challenge,mode=test?'':segment('opC',['加法','減法'],Number(minusC),'選運算');
 const opr=minusC?'−':'+';
 const num=(n,i)=>test?`<b>${n}</b>`:btn('valC',n+icon('down',18),'btn',i,i?'第二個數':'第一個數');
 const reveal=btn('seeC',imageLabel(shownC?'eyeoff':'eye',shownC?'遮起':'揭開'),'btn');
 const canWrap=r.carry||minusC;
 const trade=btn('tradeC',minusC?packedC?'放回':'拿走':packedC?'拆回十粒':'包成一包','btn yellow');
 const board=svg('0 0 798 427',bagFixedC()+`<g id="jumpC">${moveCandyC(Number(packedC))}</g>`,'batchC','糖果的十位和個位');
 stage.innerHTML=`<div class="factoryC">
 <div class="benchC">
 <div class="orderC row">${mode}<div class="row numbersC">${num(bagA,0)} ${opr} ${num(bagB,1)}</div>
 ${test?'':btn('randomC',icon('dice'),'round',0,'換個例子')}</div>
 <div class="mouldC">${board}</div>
 <div class="row toolsC">${canWrap?trade:'<strong>每包 10 粒</strong>'}
 ${!test&&minusC?btn('proofC',verifyC?'看減法':'加法驗算','btn'):''}
 ${test?'':reveal}</div></div>
 <div class="notepadC plate">${columnC()}
 ${test&&!state.solved?`<div class="row optionsC">${markC.map(n=>btn('pickC',n,'btn',n)).join('')}</div>`:`<div class="littleC">${svg('0 0 150 88',sweetHelper(75,44,.95))}<span>${verifyC?'加法驗算':r.carry?'10 個一 = 1 個十':minusC?'拿走 '+bagB+' 粒':'不用進位'}</span></div>`}</div></div>`;
 if(state.solved)$$('.toolsC button').forEach(el=>el.disabled=true)
}
function redrawCandy(){drawAgain()}
run({
 init(){
  drag('#dragC',(el,e)=>{
   if(movingC||state.solved)return;
   const start=Number(packedC),p=pointAt($('.batchC'),e);
   let f=start;
   const move=ev=>{
    f=clamp(start+(p.x-pointAt($('.batchC'),ev).x)/373,0,1);
    $('#jumpC').innerHTML=moveCandyC(f);
    $$('.looseC').forEach(g=>g.setAttribute('transform',`translate(0 ${(start-f)*158})`))
   };
   return {move,end:ev=>{move(ev);setTradeC(Math.abs(ev.clientX-e.clientX)<7?!packedC:f>=.5,f)},cancel:()=>{movingC=false;candyDraw()}}
  })
 },
 newRound(l,c){bagQ=c?fresh(()=>candyQuestion(l),bagQ):{a:26,b:8,m:false}},
 reset(){setCandy(bagQ.a,bagQ.b,bagQ.m)},
 draw:candyDraw,
 prompt:()=>minusC?'拿走後還有多少粒？':'兩種糖合共有多少粒？',
 action(k,n){
  if(movingC)return;
  if(k==='tradeC')setTradeC(!packedC);
  if(k==='seeC'){shownC=!shownC;if(!shownC)verifyC=false;redrawCandy()}
  if(k==='proofC'){verifyC=!verifyC;shownC=true;packedC=true;redrawCandy()}
  if(k==='opC'&&Boolean(n)!==minusC){
   if(n)setCandy(36,14,true);else setCandy(26,8,false);redrawCandy()
  }
  if(k==='valC'){
   const other=n?bagA:bagB;
   integerPad(n?'第二個數':'第一個數',n?bagB:bagA,0,minusC?99:99-other,v=>{
    setCandy(n?bagA:v,n?v:bagB,minusC);redrawCandy()
   },v=>modelC(n?bagA:v,n?v:bagB,minusC).ok,'請選不用退位的減法。')
  }
  if(k==='randomC'){const v=fresh(()=>candyQuestion(minusC?2:rand(0,1)),{a:bagA,b:bagB,m:minusC});setCandy(v.a,v.b,v.m);redrawCandy()}
  if(k==='pickC'){
   const ok=n===matC().answer;
   if(ok){
    packedC=minusC||matC().carry;feedback(true,`${bagA} ${minusC?'−':'+'} ${bagB} = ${n}`);redrawCandy()
   }else feedback(false,minusC?'分開看拿走了幾包和幾粒。':matC().carry?'把十粒糖包好，再數十位。':'一包有十粒，別忘了散糖。')
  }
 },
 solution(){
  const r=matC();
  return `<p>${minusC?`拿走 ${r.x} 個十和 ${r.y} 個一，餘下 ${r.afterT} 個十和 ${r.afterU} 個一。`:r.carry?`${r.k} 個一換成 1 個十和 ${r.afterU} 個一。連原有的 ${r.n} 個十，合共有 ${r.afterT} 個十。`:`合共有 ${r.afterT} 個十和 ${r.afterU} 個一。`}</p>${bagA} ${minusC?'−':'+'} ${bagB} = ${r.answer}`
 }
})
