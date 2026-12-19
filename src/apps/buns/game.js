
let bunQ,bunBoxes,bunSingles,bunHidden;
const bunTotal=(t,s)=>10*t+s;
function bunQuestion(l){
 const n=l===0?rand(1,20):l===1?rand(11,99):rand(10,99);
 return {l,n,t:l===0?(n>10?rand(0,1):0):l===2?Math.floor(n/10)-1:0}
}
function nextBuns(t,s,k){
 let a=t,b=s;
 switch(k){
  case 'wrap':a++;b-=10;break;
  case 'unwrap':a--;b+=10;break;
  case 'oneUp':b++;break;
  case 'oneDown':b--;break;
  case 'trayUp':a++;break;
  case 'trayDown':a--;break
 }
 return a>=0&&b>=0&&b<=20&&bunTotal(a,b)<=100?[a,b]:null
}
function bunBody(){
 return `<path fill="#ffe4ae" stroke="#9e5426" stroke-width="3.5" d="M-40 12C-42-7-26-24-8-28Q-10-36-3-36L7-31 14-32Q20-31 17-25C48-7 48 24 24 30Q-19 40-33 26Q-41 22-40 12Z"/>
 <path fill="#fff8db" d="M-38 7Q-35-18-5-28L-5-34 9-28 15-30 12-23Q37-12 38 7Q36 27 0 26Q-38 25-38 7"/>
 <path fill="none" stroke="#e2a25f" stroke-linecap="round" stroke-width="4" d="M-9-28Q-11-21-20-17M-1-27-2-16M8-25 17-16"/>
 ${face(0,6,1.16)}`
}
function bunMark(i){
 return `<svg viewBox="-45 -41 90 82" class="bunPiece" data-bun="${i}" aria-hidden="true"><use href="#steamed"/></svg>`
}
function bunches(){
 return repeat(10,i=>`<div class="bunTray ${i<bunBoxes?'packed':''}">${i<bunBoxes?repeat(10,j=>bunMark(i*10+j)):''}</div>`)
}
function looseBuns(){
 return repeat(2,i=>`<div class="looseRow">${repeat(10,j=>`<div class="bunSeat">${i*10+j<bunSingles?bunMark(10*bunBoxes+i*10+j):''}</div>`)}</div>`)
}
function bunButton(k,label,cls='btn',name=''){
 return btn(k,label,cls,'',name,!nextBuns(bunBoxes,bunSingles,k)||state.solved?'disabled':'')
}
function bunCounter(single,change){
 const qty=single?bunSingles:bunBoxes;
 const name=single?'個':'盤',key=single?'one':'tray';
 const label=state.challenge&&bunQ.l!==1?'？':qty;
 return `<div class="row bunCount">
 ${change?bunButton(key+'Down',icon('minus'),'round','少一'+name):''}
 <b id="${key}Count">${label} ${name}</b>
 ${change?bunButton(key+'Up',icon('plus'),'round','多一'+name):''}</div>`
}
function bunDraw(){
 const c=state.challenge,q=bunQ,change=!c||q.l===1,n=bunTotal(bunBoxes,bunSingles);
 const msg=c?(q.l===1?`要 <b id="bunTarget">${q.n}</b> 個`:'一共有多少個？'):btn('hideBuns',`共 <b id="bunSum">${bunHidden?'？':n}</b> 個 ${icon(bunHidden?'eyeoff':'eye')}`,'bunTotalBtn','','顯示或遮起總數');
 stage.innerHTML=`<svg class="bunDefs" width="0" height="0" aria-hidden="true"><defs><g id="steamed">${bunBody()}</g></defs></svg>
 <div class="bunShop">
 <div class="row bunSign">${svg('-100 -108 200 194',panda(0,0,.94,{wink:state.solved,rot:-6}),'bunChef')}<div class="piecePrice">${msg}</div></div>
 <div class="bunTable">
  <section class="bunSide">
   <div class="trayRack">${bunches()}</div>
   ${bunCounter(false,change)}
  </section>
  <section class="bunSide bunsRight"><div class="looseRack">${looseBuns()}</div>
   ${bunCounter(true,change)}
  </section>
 </div>
 <div class="bunBottom">
 <div class="row bunExchange">
 ${bunButton('wrap',imageLabel('back','裝盤'),'btn primary')}
 ${bunButton('unwrap','拆盤'+icon('forward'),'btn yellow')}
 </div>
 ${c?`<div class="row bunAnswer">${q.l===1?'':field('bunNumber','一共有多少個',3)+' 個'}${btn('check','檢查','btn primary')}</div>`:`<div class="row bunTruth">1 盤 = 10 個</div>`}
 </div></div>`
}
function moveBuns(k){
 const v=nextBuns(bunBoxes,bunSingles,k);
 if(!v||state.solved)return;
 const positions=new Map($$('[data-bun]').map(el=>[el.dataset.bun,el.getBoundingClientRect()]));
 const input=$('#bunNumber')?.value;
 [bunBoxes,bunSingles]=v;
 drawAgain();
 if(input)$('#bunNumber').value=input;
 if(reduce())return;
 for(const el of $$('.bunPiece')){
  const dest=el.getBoundingClientRect(),from=positions.get(el.dataset.bun);
  if(!from){el.animate([{transform:'scale(.15)'},{transform:'scale(1)'}],{duration:230});continue}
  if(!['wrap','unwrap'].includes(k)||Math.abs(from.x-dest.x)+Math.abs(from.y-dest.y)<1)continue;
  const x=from.x-dest.x,y=from.y-dest.y;
  el.animate([{transform:`translate(${x}px,${y}px) scale(${from.width/dest.width})`},
   {transform:`translate(${x*.55}px,${y*.5-43}px) scale(1.3)`},{transform:'none'}],
   {duration:620,easing:'ease-in-out',fill:'backwards',delay:(Number(el.dataset.bun)%10)*23})
 }
}
function bunCheck(){
 const {l,n}=bunQ;
 if(!state.challenge||state.solved)return;
 const v=l===1?bunTotal(bunBoxes,bunSingles):numberOf('bunNumber');
 if(!Number.isInteger(v))return feedback(false,'先填上數字。');
 if(l===1&&v!==n)return feedback(false,v<n?'還欠一些，再加包點。':'太多了，拿走一些。');
 if(v!==n)return feedback(false,'一盤有 10 個，再數散包。');
 if(l>0&&bunSingles>9)return feedback(false,'數量正確！把十個散包裝成一盤。');
 feedback(true,`剛剛好，共 ${n} 個！`);
 const input=$('#bunNumber');if(input)input.disabled=true;
 $$('.bunTable button,.bunBottom button').forEach(el=>el.disabled=true)
}
run({
 newRound(l,c){bunQ=c?fresh(()=>bunQuestion(l),bunQ):{t:1,n:24,l:-1}},
 reset(){bunHidden=false;bunBoxes=bunQ.t;bunSingles=bunQ.l===1?0:bunQ.n-10*bunQ.t},
 draw:bunDraw,prompt:()=>['一盤有 10 個。','夠 10 個就裝盤。','裝好每盤，再填總數。'][state.level],
 action(k){
  if(k==='check')return bunCheck();
  if(k==='hideBuns'){bunHidden=!bunHidden;drawAgain();return}
  if(['wrap','unwrap','oneUp','oneDown','trayUp','trayDown'].includes(k))moveBuns(k)
 },
 solution(){
  const n=bunQ.n;
  return `<p>每 10 個放一盤。</p>${Math.floor(n/10)} 盤和 ${n%10} 個散包<br>一共有 ${n} 個。`
 }
})
