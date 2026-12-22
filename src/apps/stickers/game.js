const petsS=['小兔','小貓'];
let taskS,countsS,whatS,firstS,seenS,mathS,peekS,pairsS;
function modelS(v,k,f){
 const [a,b]=v,lo=Math.min(a,b),hi=Math.max(a,b),diff=hi-lo,
  sign=v[f]>v[1-f]?'多':v[f]<v[1-f]?'少':'相差',answer=k===2?diff:v[k],
  sum=k!==2&&v[k]>v[1-k],left=k===2?hi:v[1-k],right=k===2?lo:diff;
 return {lo,hi,diff,sign,answer,left,right,op:sum?'+':'−',other:sign==='多'?'少':sign==='少'?'多':'相差'}
}
function lineS(m,first,q){
 return petsS[first]+(m.sign==='相差'?'和':'比')+petsS[1-first]+m.sign+' '+q+' 張'
}
function puzzleS(l){
 const low=rand(1,8),d=rand(1,Math.min(9,13-low)),high=low+d,
  v=pick([[low,high],[high,low]]),k=l===1?rand(0,1):2,f=rand(0,1);
 const m=modelS(v,k,f),x=m.answer;
 const options=l===2?[0,1]:shuffled([x,...shuffled([...new Set([low,d,high,x+1,x-1,x+2,x-2])].filter(n=>n>=0&&n<=18&&n!==x)).slice(0,2)]);
 return {v,k,f,options,l,correct:l===2?+(m.other==='少'):x}
}
function startS(){
 countsS=taskS.v.slice();whatS=taskS.k;firstS=taskS.f;
 seenS=mathS=peekS=false;pairsS=new Set()
}
const nowS=()=>modelS(countsS,whatS,firstS);
const visibleS=()=>state.challenge?state.solved||taskS.l===2:seenS;
function pairAllS(){
 const {lo}=nowS();
 pairsS=new Set(Array.from({length:lo},(_,i)=>i))
}
function pairSweepS(el,e){
 if(el.classList.contains('concealedS'))return;
 const box=el.getBoundingClientRect(),m=nowS(),n=Math.max(8,m.hi);
 let last,remove=false;
 function sweep(ev){
  const i=Math.floor((ev.clientX-box.left)/box.width*n);
  if(last===undefined){
   if(i>=m.lo||i<0)return;
   last=i;remove=pairsS.has(i)
  }
  let stop=clamp(i,0,Math.max(0,m.lo-1));
  for(let j=Math.min(last,stop);j<=Math.max(last,stop);j++)remove?pairsS.delete(j):pairsS.add(j);
  last=stop;lightS()
 }
 sweep(e);return {move:sweep,end:sweep}
}
function lightS(){
 const {lo}=nowS(),all=lo===pairsS.size;
 $$('.pairS').forEach((el,i)=>el.classList.toggle('linkedS',pairsS.has(i)));
 $('.matS').classList.toggle('allS',all);
 const btn=$('[data-act=pairS]');
 if(btn){btn.textContent=all&&lo?'解除配對':'全部配對';btn.setAttribute('aria-pressed',String(all&&lo>0))}
}
function qtyS(i){
 const hidden=whatS===i&&!visibleS(),editable=!state.challenge;
 const value=hidden?'?':countsS[i],pet=petsS[i];
 const num=editable?btn(whatS===i?'openS':'editS',value+icon(whatS===i?hidden?'eye':'eyeoff':'pencil',19),'numS',i,pet+(whatS===i?'揭曉或隱藏':'改數')):`<b class="numS">${value}</b>`;
 return `<div class="petS catS${i}">
  <div class="portraitS">${svg('-55 -63 110 116',stickerPet(0,0,1,i))}<span>${pet}</span></div>
  ${num}</div>`
}
function bookS(m){
 const concealed=whatS!==2&&!visibleS()&&!peekS,n=Math.max(8,m.hi);
 return `<div class="journalS">
  <div class="bindS">${repeat(8,()=>'<i></i>')}</div>
  <div class="pagesS">${qtyS(0)}${qtyS(1)}
  <div class="matS drag ${concealed?'concealedS':''}" style="--n:${n}" role="group" aria-label="在兩排星星上由左向右掃來配對">
  ${repeat(n,i=>`<div class="pairS ${i>=m.lo&&i<m.hi?'spareS':''}">
   ${countsS.map((v,j)=>`<div>${i<v&&(j!==whatS||!concealed)?svg('-50 -50 100 100',starBook(0,0,.96,j),'starS'):''}</div>`).join('')}
  </div>`)}
  ${concealed?`<div class="shadeS shadeS${whatS}">?</div>`:
    m.diff?`<div class="braceS rowS${+(countsS[1]>countsS[0])}" style="left:${100*m.lo/n}%;width:${100*m.diff/n}%"></div>`:''}
  </div>
  </div><div class="tabsS"><i></i><i></i><i></i></div>
 </div>`
}
function sumS(m,r){
 return `<span class="eqS">${m.left} ${m.op} ${m.right} ＝ <b>${r}</b></span>`
}
function drawS(){
 const m=nowS(),challenge=state.challenge,flip=taskS.l===2,answer=visibleS()?m.answer:'?';
 const gap=whatS===2?answer:m.diff;
 const q=whatS===2&&!challenge?btn('openS',gap+icon(seenS?'eyeoff':'eye',21),'gapS','','揭曉或隱藏相差的數量'):`<b class="gapS">${gap}</b>`;
 const sentence=`<div class="sayS"><span class="sayS${firstS}">${petsS[firstS]}</span>${m.diff?'比':'和'}<span class="sayS${1-firstS}">${petsS[1-firstS]}</span><strong>${m.sign}</strong>${q}張</div>`;
 let down='';
 if(!challenge){
  down=`<div class="row switchS"><span>求甚麼</span>${segment('whatS',['相差','小兔','小貓'],(whatS+1)%3,'求甚麼')}
  ${btn('pairS','全部配對','btn yellow','','',m.lo?'':'disabled')}
  ${btn('mathS','列式','btn','','',`aria-pressed="${mathS}"`)}
  ${btn('randomS',icon('dice'),'round','','換一組')}</div>`
 }else if(flip){
  down=`<div class="row oppositeS">${petsS[1-firstS]}比${petsS[firstS]} ${taskS.options.map(j=>btn('pickS',['多','少'][j],'btn '+(state.solved&&taskS.correct===j?'primary':''),j)).join('')} ${m.diff} 張</div>`
 }else{
  down=`<div class="row optionsS">${state.solved?sumS(m,m.answer):taskS.options.map(j=>btn('pickS',j+' 張','btn',j)).join('')}</div>`
 }
 stage.innerHTML=`<div class="shelfS">
  <div class="row headS">${sentence}${challenge?'':btn('flipS',icon('reset',21)+'換說法','btn')}</div>
  ${bookS(m)}
  ${!challenge&&mathS?sumS(m,answer):''}
  ${down}
 </div>`;
 lightS()
}
function decideS(n){
 const m=nowS(),l=taskS.l,ok=taskS.correct===n;
 const more=countsS[0]>countsS[1]?0:1;
 feedback(ok,ok?(l===2?lineS(modelS(countsS,2,1-firstS),1-firstS,m.diff)+'。':l===0?'多出的部分有 '+m.diff+' 張。':petsS[whatS]+'有 '+n+' 張。'):
 l===2?'主角換了，多和少也要交換。':l===0?'先把兩排的星星一一配對。':
 more===whatS?'要找較多的那一排。':'要找較少的那一排。');
 if(ok){pairAllS();drawS()}
}
function playS(k,n){
 if(state.challenge){
  if(k==='pickS'&&!state.solved)decideS(n);
  return
 }
 switch(k){
  case 'flipS':firstS=1-firstS;break;
  case 'openS':seenS=!seenS;if(!seenS&&whatS!==2){pairsS.clear();peekS=false}break;
  case 'mathS':mathS=!mathS;break;
  case 'pairS':
   if(pairsS.size===nowS().lo){pairsS.clear();peekS=false}
   else{pairAllS();peekS=true}
   break;
  case 'editS':
   integerPad(petsS[n]+'的貼紙',countsS[n],0,18,v=>{
    countsS[n]=v;pairsS.clear();peekS=seenS=false;drawS()
   });
   return;
  case 'whatS':whatS=(n+2)%3;seenS=peekS=false;pairsS.clear();break;
  case 'randomS':countsS=fresh(()=>puzzleS(0).v,countsS);seenS=peekS=false;pairsS.clear();break;
  default:return
 }
 drawS()
}
run({
 init(){drag('.matS',pairSweepS)},
 newRound(l,c){
  taskS=c?fresh(()=>puzzleS(l),taskS):{v:[8,5],k:2,f:0,l:-1}
 },reset:startS,draw:drawS,action:playS,
 prompt:()=>taskS.l===2?'換個說法，應填「多」還是「少」？':whatS===2?'兩排相差多少張？':petsS[whatS]+'有多少張貼紙？',
 solution(){
  const m=nowS();
  return taskS.l===2?`<p>${lineS(m,firstS,m.diff)}。</p>${lineS(modelS(countsS,2,1-firstS),1-firstS,m.diff)}`:
   sumS(m,m.answer)+`<p>${whatS===2?'配對後，餘下 '+m.diff+' 張。':petsS[whatS]+'有 '+m.answer+' 張。'}${lineS(m,firstS,m.diff)}。</p>`
 }
})
