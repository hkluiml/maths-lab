const orderJ=['由小至大','由大至小'];
function compareJ(a,b,down){return down?b-a:a-b}
function troubleJ(xs,down){
 return xs.findIndex((v,i)=>i<xs.length-1&&compareJ(v,xs[i+1],down)>0)
}
function arrangeJ(xs,i,j,swap=false){
 const out=xs.slice();
 if(swap)[out[i],out[j]]=[out[j],out[i]];
 else out.splice(j,0,out.splice(i,1)[0]);
 return out
}
function valuesJ(l,count=l+3){
 const base=rand(1,9)*10;
 const pool=l===1?Array.from({length:10},(_,i)=>base+i):Array.from({length:l===0?20:100},(_,i)=>i+1);
 const choices=shuffled(pool).slice(0,count);
 if(l===2&&count>=4&&rand(0,1)){
  const a=rand(1,9),b=pick([1,2,3,4,5,6,7,8,9].filter(v=>v!==a)),c=[10*a+b,10*b+a,a,b];
  return shuffled([...new Set([...c,...choices])].slice(0,count))
 }
 return choices
}
function problemJ(l,count=l+3,fixed){
 const down=fixed??!!rand(0,1);
 let nums=valuesJ(l,count);
 if(troubleJ(nums,down)<0)nums.reverse();
 return {down,nums}
}
const posJ=(i,n)=>600+(i-(n-1)/2)*[0,0,0,334,272,230][n];
const tieJ=(v,down)=>60+(down?100-v:v)*10.8;
let quizJ,cardsJ,downJ,hideJ,tapeJ,chosenJ,wrongJ,homeJ;
function resetJ(q){
 downJ=q.down;cardsJ=q.nums.map((v,id)=>({v,id}));
 chosenJ=-1;hideJ=false;tapeJ=false;wrongJ=-1;homeJ=null
}
function renderKiteJ(i){
 const v=cardsJ[i],x=posJ(i,cardsJ.length),selected=chosenJ===i,bad=wrongJ>=0&&(wrongJ===i||wrongJ+1===i);
 return `<g transform="translate(${x} 116)" class="flyJ drag" data-card="${i}" data-id="${v.id}" data-value="${v.v}" tabindex="0" role="button" aria-label="風箏 ${hideJ?'第 '+(i+1)+' 隻':v.v}">
 <rect x="-111" y="-106" width="222" height="256" rx="83" fill="${selected?'#fff6ab':bad?'#ffeca5':'transparent'}" stroke="${bad?'#c53a41':selected?'#266192':'none'}" stroke-width="5" stroke-dasharray="10 8"/>
 ${kiteJ(0,0,1,v.id,v.v,selected,hideJ)}
 </g>`
}
function bandJ(){
 const n=cardsJ.length;
 return `<rect x="22" y="349" width="1156" height="98" rx="26" fill="#fffff4" stroke="#fff" stroke-width="5"/>
 <path d="M60 376H1140" stroke="#33688f" stroke-width="5"/>
 ${repeat(101,j=>{
  const x=60+j*10.8,k=j%10===0;
  return `<path d="M${x} 376v${k?20:j%5===0?14:7}" stroke="#345c75" stroke-width="${k?4:2}"/>
  ${k?`<text x="${x}" y="432" text-anchor="middle" font-size="30">${downJ?100-j:j}</text>`:''}`
 })}
 ${cardsJ.map(({v,id},j)=>{
  const a=posJ(j,n)+7,b=tieJ(v,downJ),col=kiteInkJ[id][2];
  return `<path d="M${a} 331 C${a} 356 ${b} 337 ${b} 376" stroke="${col}" stroke-width="4.7" fill="none"/><circle class="stopJ" cx="${b}" cy="376" r="5" stroke="${col}" stroke-width="3" fill="${kiteInkJ[id][1]}"/>`
 }).join('')}`
}
function mainJ(){
 const n=cardsJ.length;
 const backdrop=`${cloud(59,62,.84)}${cloud(1050,213,1.56)}${cloud(316,281,.9)}
 <path d="M0 382Q196 283 365 361Q625 250 803 364Q1052 270 1200 378V450H0Z" fill="#99d971"/>
 <path d="M0 410Q302 321 493 420Q836 265 1200 412V460H0Z" fill="#b4e579"/>
 ${repeat(16,i=>group(35+i*75,422+(i%3)*9,.84,`<path d="M-8 3L-14-13L0-3L3-22L9-4L21-13L15 4" fill="#79bd62"/>`))}
 ${!tapeJ?`<text text-anchor="middle" x="${posJ(0,n)}" y="403" font-size="38">${downJ?'最大':'最小'}</text>
 <path d="M${posJ(0,n)+93} 391H${posJ(n-1,n)-93}l-26-16m26 16l-26 16" stroke="#256344" stroke-linecap="round" stroke-width="6" fill="none"/>
 <text text-anchor="middle" x="${posJ(n-1,n)}" y="403" font-size="38">${downJ?'最小':'最大'}</text>`:''}`;
 return svg('0 0 1200 460',backdrop+(tapeJ?bandJ():'')+repeat(n,renderKiteJ),'skyJ','拖動風箏，'+orderJ[+downJ]+'排列')
}
function drawJ(){
 const quiz=state.challenge;
 const upper=quiz?`<strong class="askJ">${orderJ[+downJ]}</strong>`:
 `${segment('orderJ',orderJ,+downJ,'安排方向')}${stepper('manyJ',cardsJ.length,3,5,'風箏數目')}
 ${btn('editJ',imageLabel('pencil','改數'),'btn')}${btn('mixJ',icon('dice'),'round',0,'換一組數')}`;
 const low=quiz?btn('checkJ',imageLabel('check','排好了'),'btn yellow',0,'檢查答案',state.solved?'disabled':''):
 `${btn('maskJ',imageLabel(hideJ?'eye':'eyeoff',hideJ?'看個位':'遮個位'),'btn',0,'',`aria-pressed="${hideJ}"`)}
 ${btn('bandJ','數帶','btn',0,'',`aria-pressed="${tapeJ}"`)}
 ${btn('sortJ',homeJ?imageLabel('undo','放回'):imageLabel('forward','排好'),'btn yellow')}`;
 stage.innerHTML=`<section class="fieldJ"><div class="row topJ">${upper}</div>
 <div class="boxJ">${mainJ()}</div><div class="row lowJ">${low}</div></section>`
}
function settleJ(newOrder,undo=null){
 const prev=cardsJ;
 chosenJ=wrongJ=-1;cardsJ=newOrder;homeJ=undo;
 if(state.challenge&&!state.solved)clearResult();
 drawJ();
 if(reduce())return;
 const n=cardsJ.length;
 $$('.flyJ').forEach((el,i)=>{
  const before=posJ(prev.indexOf(cardsJ[i]),n),now=posJ(i,n);
  if(before===now)return;
  el.animate([{transform:`translate(${before}px,116px)`},{transform:`translate(${(before+now)/2}px,${before<now?92:144}px)`},{transform:`translate(${now}px,116px)`}],{duration:460,easing:'ease-out'})
 })
}
function pickJ(i){
 if(chosenJ>=0&&chosenJ!==i){settleJ(arrangeJ(cardsJ,chosenJ,i,true));return}
 chosenJ=chosenJ===i?-1:i;wrongJ=-1;drawJ()
}
function startJ(el,e){
 if(state.solved)return;
 const i=+el.dataset.card,n=cardsJ.length,svg=$('.skyJ');
 const start=pointAt(svg,e);
 let moved=false,j=i;
 function dragTo(ev){
  const {x,y}=pointAt(svg,ev),dx=x-start.x,dy=y-start.y;
  if(!moved&&Math.hypot(dx,dy)<10)return;
  if(!moved){svg.append(el);moved=true;el.classList.add('floatingJ')}
  const cx=clamp(posJ(i,n)+dx,112,1088);
  j=clamp(Math.round((cx-posJ(0,n))/(posJ(1,n)-posJ(0,n))),0,n-1);
  el.setAttribute('transform',`translate(${cx} ${clamp(116+dy,100,231)})`);
  const seq=arrangeJ(cardsJ,i,j);
  $$('.flyJ').forEach(node=>{
   if(node===el)return;
   const k=seq.indexOf(cardsJ[+node.dataset.card]);
   node.setAttribute('transform',`translate(${posJ(k,n)} 116)`)
  })
 }
 return {move:dragTo,end(ev){
  dragTo(ev);
  if(!moved)pickJ(i);else settleJ(arrangeJ(cardsJ,i,j))
 },cancel:drawJ}
}
function editListJ(){
 modal(`<h2>改哪個數？</h2><div class="row wrap choicesJ">${cardsJ.map(({id,v},i)=>btn('inputJ',v,'btn',i,'',`style="background:${kiteInkJ[id][1]}"`)).join('')}</div>`)
}
function clueJ(a,b){
 if(a===100||b===100)return '找一找 100。它比兩位數大。';
 if(Math.floor(a/10)===Math.floor(b/10))return '十位一樣，比較個位的 '+a%10+' 和 '+b%10+'。';
 return '比較 '+a+' 和 '+b+'，先看看十位。'
}
run({
 init(){
  drag('.flyJ',startJ);
  stage.addEventListener('keydown',e=>{
   const el=e.target;
   if(!el.matches('.flyJ')||state.solved||!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return;
   e.preventDefault();
   const i=+el.dataset.card;
   const j=clamp(i+(e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0),0,cardsJ.length-1);
   if(e.key==='Enter'||e.key===' ')pickJ(i);else settleJ(arrangeJ(cardsJ,i,j));
   $(`[data-card="${j}"]`)?.focus({preventScroll:true})
  })
 },
 newRound(l,c){quizJ=c?fresh(()=>problemJ(l),quizJ):{down:false,nums:[42,9,27,24]}},
 reset(){resetJ(quizJ)},draw:drawJ,prompt:()=>`從左至右，${orderJ[+downJ]}排。`,
 action(k,n){
  if(state.challenge){
   if(k!=='checkJ'||state.solved)return;
   chosenJ=-1;
   const i=troubleJ(cardsJ.map(v=>v.v),downJ);
   if(i<0){tapeJ=true;feedback(true,orderJ[+downJ]+'，排好了！')}
   else{wrongJ=i;feedback(false,clueJ(cardsJ[i].v,cardsJ[i+1].v))}
   drawJ();return
  }
  if(k==='inputJ'){
   integerPad('輸入數字',cardsJ[n].v,1,100,v=>{
    cardsJ[n].v=v;chosenJ=-1;homeJ=null;drawJ()
   },v=>cardsJ.every((x,i)=>i===n||x.v!==v),'已有這個數，請用另一個。');return
  }
  if(k==='editJ'){editListJ();return}
  if(k==='manyJ'){
   const size=clamp(cardsJ.length+n,3,5);
   if(size<cardsJ.length)cardsJ.pop();
   if(size>cardsJ.length){
    const id=kiteInkJ.findIndex((s,i)=>!cardsJ.some(k=>k.id===i));
    const v=pick(Array.from({length:100},(_,i)=>i+1).filter(x=>!cardsJ.some(k=>k.v===x)));
    cardsJ.push({id,v})
   }
   chosenJ=-1;homeJ=null
  }
  if(k==='orderJ'){downJ=!!n;homeJ=null;chosenJ=-1}
  if(k==='maskJ'){hideJ=!hideJ;if(hideJ)tapeJ=false}
  if(k==='bandJ'){tapeJ=!tapeJ;if(tapeJ)hideJ=false}
  if(k==='mixJ')resetJ(problemJ(2,cardsJ.length,downJ));
  if(k==='sortJ'){
   if(homeJ)settleJ(homeJ);
   else settleJ(cardsJ.slice().sort((a,b)=>compareJ(a.v,b.v,downJ)),cardsJ);
   return
  }
  drawJ()
 },
 solution(){
  const seq=cardsJ.map(v=>v.v).sort((a,b)=>compareJ(a,b,downJ));
  return `<div>${seq.join('　')}</div><p>${orderJ[+downJ]}。先看十位，十位相同再看個位。</p>`
 }
})
