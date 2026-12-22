const unitsW=[1,2,5,10],ownersW=['小貓','小狗','一樣多'];
const sumW=a=>a.reduce((s,n)=>s+n,0);
const readingsW=n=>n===0?'0 元':n<10?n+' 角':n/10+' 元';
const valueW=(n,u)=>!n?'0 '+(u===1?'角':'元'):readingsW(n*u);
const expandW=a=>a.flatMap((v,j)=>Array.from({length:v},()=>j));
const cashW=(a,m)=>m?sumW(a):a.length;
const winnerW=(a,m)=>{
 const [x,y]=a.map(b=>cashW(b,m));
 return x===y?2:x>y?0:1
};
function chooseSetW(n,limit=10){
 const result=[];
 while(n){
  const v=pick(unitsW.filter(x=>x<=n&&x<=limit));
  result.push(v);n-=v
 }
 return shuffled(result)
}
function requestW(l){
 const u=pick([1,10]);
 let boxes;
 if(l===2||rand(0,2)===0){
  boxes=pick([[[10],[5,5]],[[10],[2,2,2,2,2]],[[5],[2,1,2]],[[5],[1,1,1]],[[10],[5,2,1]],[[2,5],[2,2,2]],[[5],[2,2,2]],[[1,2],[1,1,1,1]]]);
  if(rand(0,1))boxes=boxes.slice().reverse()
 }else{
  const n=rand(2,10),m=rand(0,4)?rand(1,10):n;
  boxes=[chooseSetW(n),chooseSetW(m,5)];
  if(boxes[0].join()===boxes[1].join())boxes[1]=[10]
 }
 return {l,u,boxes,x:winnerW(boxes,l!==0)}
}
function insertW(a,v){
 return unitsW.includes(v)&&sumW(a)+v<=10?a.concat(v):a.slice()
}
function slotsW(n){
 const two=n>5,cols=two?5:Math.max(n,1),r=Math.min(82,218/cols-1);
 return Array.from({length:n},(_,i)=>{
  const j=two?Math.floor(i/5):0,row=two?(j?n-5:5):n;
  return {x:260+(i%cols-(row-1)/2)*(r*2+3),y:two?151+j*99:198,r}
 })
}
let questionW,bagsW,unitW,revealW,spreadW,modeW,selectedW;
const editsW=()=>!state.challenge&&!spreadW;
const narrowW=()=>unitW===1?'一角':'一元';
function currentW(){
 return bagsW.map(a=>spreadW?Array(sumW(a)).fill(1):a)
}
function startW(){
 bagsW=questionW.boxes.map(a=>a.slice());unitW=questionW.u;
 revealW=false;spreadW=false;modeW=questionW.l===1?1:0;selectedW=0
}
function labelW(i){
 if(state.challenge&&!state.solved)return ownersW[i];
 const bag=currentW()[i];
 return ownersW[i]+'　'+(revealW?modeW?valueW(sumW(bag),unitW):bag.length+' 枚':modeW?'總值 ?':'? 枚')
}
function contentsW(a,i){
 const points=slotsW(a.length);
 return points.map(({x,y,r},k)=>{
  const id=a[k]*unitW;
  const act=editsW()?`tabindex="0" role="button" aria-label="取回${readingsW(id)}"`:'';
  return `<g transform="translate(${x} ${y})" data-token="${k}" data-wallet="${i}" data-v="${id}" ${act}>
  <circle r="${r}" fill="transparent"/>${coinPic(id,0,0,r)}</g>`
 }).join('')||`<text x="260" y="217" font-size="61" text-anchor="middle" style="fill:${i?'#b97236':'#378570'}">＋</text>`
}
function drawWalletW(a,i){
 const active=editsW()&&i===selectedW;
 const top=`<rect x="145" y="15" width="235" height="57" rx="21" fill="#fffcee" stroke="${i?'#964221':'#195c58'}" stroke-width="3"/>
 <text class="amountW" x="262" y="55" font-size="32" text-anchor="middle" style="fill:${i?'#893315':'#095444'}">${labelW(i)}</text>
 ${editsW()?'<rect x="145" y="15" width="235" height="57" rx="21" class="tagW" fill="transparent"/>':''}`;
 const inner=walletW(i)+top+contentsW(a,i);
 return `<div class="bagW ${active?'activeW':''} ${editsW()?'editableW drag':''}" data-bag="${i}" ${editsW()?`tabindex="0" role="group" aria-label="選${ownersW[i]}的錢包"`:''}>
 ${svg('0 0 520 348',inner,'pocketW')}
 </div>`
}
function splitBarW(){
 return btn('splitW',icon('swap',24)+(spreadW?'換回':'全換'+narrowW()),'btn yellow')
}
function sourcesW(){
 const palette=unitsW.map(v=>`<button class="mintW drag" data-mint="${v}" aria-label="放入${readingsW(v*unitW)}">
 ${svg('-60 -59 120 123',coinPic(v*unitW,0,0,57))}
 <span>${readingsW(v*unitW)}</span></button>`).join('');
 return `<div class="row coinsW">${palette}${btn('clearW',icon('clear'),'round','','清空兩袋')}</div>`
}
function resultW(){
 const index=winnerW(currentW(),modeW);
 return index===2?(modeW?'總值相同':'枚數相同'):ownersW[index]+(modeW?'的總值較多':'的枚數較多')
}
function drawW(){
 const c=state.challenge,choices=ownersW.map((t,i)=>btn('pickW',t,'btn '+(state.solved&&questionW.x===i?'primary':''),i)).join('');
 const title=c?`<div class="questionW">${questionW.l===2?'全換'+narrowW()+'後，比枚數':modeW?'比總值':'比枚數'}</div>`:
  segment('unitW',['角組','元組'],+(unitW===10),'硬幣組別')+segment('modeW',['比枚數','比總值'],modeW,'比較項目')+
  btn('showW',imageLabel(revealW?'eyeoff':'eye',revealW?'收起':'揭曉'),'btn primary')+splitBarW()+
  btn('randomW',icon('dice'),'round','','換一組');
 const bottom=c?`<div class="row pickersW">${choices}</div>`:
  spreadW?`<div class="row exchangeW">${svg('-64 -64 128 132',coinPic(unitW,0,0,61))} <span>${revealW?resultW():'每枚'+narrowW()}</span></div>`:sourcesW();
 stage.innerHTML=`<div class="roomW">
 <div class="row headW">${title}</div>
 <div class="row bagsW">${currentW().map(drawWalletW).join('')}</div>
 ${bottom}</div>`
}
function transformW(open){
 const old=$$('[data-token]').map(el=>el.getBoundingClientRect());
 const sizes=currentW().map(a=>a.length);
 spreadW=open;drawW();if(reduce())return;
 bagsW.forEach((a,i)=>{
  const source=expandW(a),array=$$('[data-token]',$('[data-bag="'+i+'"]'));
  array.forEach((el,j)=>{
   const rect=el.getBoundingClientRect();
   const before=old[(i?sizes[0]:0)+(open?source[j]:source.indexOf(j))];
   if(!before||!rect.width)return;
   const dx=before.x+before.width/2-(rect.x+rect.width/2),dy=before.y+before.height/2-(rect.y+rect.height/2);
   const body=$('g',el),factor=Math.min(1.25,before.width/rect.width);
   body.animate([{translate:`${dx*520/Math.max(1,el.ownerSVGElement.getBoundingClientRect().width)}px ${dy*520/Math.max(1,el.ownerSVGElement.getBoundingClientRect().width)}px`,scale:factor,opacity:.25},{translate:'0px 0px',scale:1,opacity:1}],{duration:540,delay:24*j,easing:'ease-out',fill:'backwards'})
  })
 })
}
function addW(i,v){
 if(!editsW())return;
 selectedW=i;
 const next=insertW(bagsW[i],v);
 if(next.length===bagsW[i].length)toast('每袋最多'+(unitW===1?'一元':'十元')+'，點硬幣可取回。');
 bagsW[i]=next;drawW();
}
function pickBagW(i,k){
 if(!editsW())return;
 selectedW=i;
 if(k!==undefined)bagsW[i].splice(k,1);
 drawW()
}
function giveW(el,e){
 const v=+el.dataset.mint;
 let ghost;
 const over=ev=>document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-bag]');
 function clear(){ghost?.remove();$$('.dropW').forEach(el=>el.classList.remove('dropW'))}
 return {move(ev){
  if(!ghost&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<7)return;
  if(!ghost){ghost=$('svg',el).cloneNode(true);ghost.classList.add('floatingW');stage.append(ghost)}
  ghost.style.top=ev.clientY+'px';ghost.style.left=ev.clientX+'px';
  $$('.dropW').forEach(el=>el.classList.remove('dropW'));
  over(ev)?.classList.add('dropW')
 },end(ev){
  const target=over(ev);clear();
  if(!ghost||target)addW(target?+target.dataset.bag:selectedW,v)
 },cancel:clear}
}
function seeW(el,e){
 const token=e.target.closest('[data-token]');
 return {end(ev){
  if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<20)pickBagW(+el.dataset.bag,token?+token.dataset.token:undefined)
 }}
}
function decideW(n){
 const q=questionW,ok=n===q.x;
 feedback(ok,ok?(q.l===2?'每枚'+narrowW()+'，'+(q.x===2?'枚數相同。':ownersW[q.x]+'的枚數較多。'):resultW()+'。'):
  [ '一枚一枚點算，先不用看幣值。','先看每枚值多少，再點算總值。','先想一想每一枚可換到多少枚'+narrowW()+'。'][q.l]);
 if(ok){
  revealW=true;
  if(q.l===2)transformW(true);else drawW()
 }
}
run({
 init(){
  drag('[data-mint]',giveW);drag('.editableW',seeW);
  stage.addEventListener('keydown',e=>{
   if(!['Enter',' '].includes(e.key)||!editsW())return;
   const t=e.target;
   if(t.hasAttribute('data-mint')){
    e.preventDefault();addW(selectedW,+t.dataset.mint);$('[data-mint="'+t.dataset.mint+'"]').focus({preventScroll:true})
   }else if(t.closest('[data-bag]')){
    e.preventDefault();
    const bag=+t.closest('[data-bag]').dataset.bag;
    pickBagW(bag,t.hasAttribute('data-token')?+t.dataset.token:undefined);
    $('[data-bag="'+bag+'"]').focus({preventScroll:true})
   }
  })
 },
 newRound(l,c){
  questionW=c?fresh(()=>requestW(l),questionW):{l:-1,boxes:[[10],[2,2,2,2,2]],u:1}
 },reset:startW,draw:drawW,
 prompt:()=>questionW.l===2?'換散後，誰的硬幣較多枚？':questionW.l?'誰的錢較多？':'誰的硬幣較多枚？',
 action(k,n){
  if(state.challenge){
   if(!state.solved&&k==='pickW')decideW(n);
   return
  }
  switch(k){
   case 'showW':revealW=!revealW;break;
   case 'modeW':modeW=n;break;
   case 'unitW':{
    const u=n?10:1;
    if(u===unitW)return;
    unitW=u;selectedW=0;spreadW=false;revealW=false;
    bagsW=n?[[5],[1,1,1,1]]:[[10],[2,2,2,2,2]];break
   }
   case 'splitW':transformW(!spreadW);return;
   case 'clearW':bagsW=[[],[]];break;
   case 'randomW':bagsW=fresh(()=>requestW(modeW).boxes,bagsW);revealW=false;spreadW=false;break;
   default:return
  }
  drawW()
 },
 solution(){
  const {boxes:b,l,x,u}=questionW;
  return b.map((a,i)=>`<p>${ownersW[i]}　${l===2?'換後 ':''}${l===0?a.length+' 枚':l===1?valueW(sumW(a),u):sumW(a)+' 枚'+narrowW()}</p>`).join('')+
   `<div class="math">${ownersW[x]}${x===2?'':'較多'}</div>`
 }
})
