const leapsH=[1,2,5,10],numbersH='零一二三四五六七八九',modesH=['跳格','單雙','遮數'];
let sizeH,curH,jumpH,modeH,trailH,hiddenH,inkH,qH;
function sayH(n){
 if(n===100)return '一百';
 const t=Math.floor(n/10),u=n%10;
 return (t?(t===1?'':numbersH[t])+'十':'')+(u?numbersH[u]:'')
}
function pathH(start,delta,limit,steps=3){
 const a=[start];
 for(let j=1;j<=steps;j++){
  const k=start+j*delta;
  if(k>limit||k<1)break;
  a.push(k)
 }
 return a
}
function taskH(l){
 const limit=l===0?20:100;
 if(l===2){const k=rand(1,100);return {l,limit,seq:[k],answer:k%2}}
 const delta=pick(l===0?[1]:[2,5,10])*pick([-1,1]);
 const first=rand(1,limit-3*Math.abs(delta))+(delta<0?-3*delta:0);
 const seq=pathH(first,delta,limit);
 return {l,limit,seq:seq.slice(0,-1),delta,answer:seq.at(-1)}
}
function pairDotsH(n){
 const cols=n<=20?5:10,rows=n<=20?2:5;
 const scale=n<=20?1.1:.97;
 const dots=repeat(Math.ceil(n/2),j=>{
  const odd=j*2===n-1;
  return group((j%cols)*39+20,Math.floor(j/cols)*31+16,scale,
  `<rect x="-18" y="-12" width="36" height="24" rx="12" fill="${odd?'#ffded7':'#dbf7ef'}"/>
  <circle cx="-8" r="7" fill="${odd?'#d04f3e':'#168278'}"/>
  ${odd?'':'<circle cx="8" r="7" fill="#168278"/>'}`)
 });
 return svg(`0 0 ${cols*39} ${rows*31}`,dots,'pairsH',n+' 粒點')
}
function gridH(){
 return repeat(sizeH,i=>{
  const n=i+1,marked=hiddenH.has(n),hot=n===curH&&modeH!==2;
  const visited=modeH===0&&trailH.has(n)||modeH===1&&inkH===n%2;
  const css='cellH'+(visited?' passedH':'')+(hot?' activeH':'')+(marked?' mysteryH':'')+(modeH===2?' drag':'');
  const role=state.challenge&&(state.solved||modeH===1);
  return role?`<span class="${css}" data-n="${n}">${n}</span>`:btn('cellH',marked?'?':n,css,n,'',`aria-pressed="${modeH===2?marked:hot}"`)
 })
}
function displayNumH(){
 const text=modeH===1?curH%2?'單數':'雙數':sayH(curH);
 return `<div class="row mainH">${svg('-72 -68 144 132',frogH(0,0,1,-8),'frogPicH')}
 <div class="stack readH"><b class="nums">${curH}</b>${!state.challenge||state.solved?`<strong>${text}</strong>`:''}</div></div>`
}
function jumpControlsH(){
 const go=[-1,1].map(i=>btn('goH',imageLabel(i===-1?'back':'forward',i===-1?'倒數':'順數'),'btn '+(i===1?'primary':''),i,'',pathH(curH,i*jumpH,sizeH,1).length===1?'disabled':'')).join('');
 return `${displayNumH()}<div class="stack switchesH">
 <div class="row everyH">每次 ${segment('jumpH',leapsH.map(String),leapsH.indexOf(jumpH),'每次跳多少格')} 格</div>
 <div class="row actionH">${go}${btn('clearH',icon('clear',25),'round',0,'清除足印')}</div>
 </div>`
}
function parityH(){
 const choices=['雙數','單數'];
 const opts=choices.map((s,i)=>btn('colorH',s,'btn',i,'',`aria-pressed="${i===inkH}"`)).join('');
 return `${displayNumH()}${pairDotsH(curH)}<div class="row actionH">${opts}</div>`
}
function coverH(){
 return `${svg('-76 -70 152 140',frogH(0,0,1,7),'maskFrogH')}
 <h2>點按或掃過數字</h2><div class="row capH">
 ${btn('mixH',imageLabel('dice','遮幾格'),'btn primary')}${btn('allH',imageLabel('eye','全揭開'),'btn')}</div>`
}
function questionH(){
 if(modeH===1)return `${displayNumH()}${pairDotsH(curH)}<div class="row actionH">${['雙數','單數'].map((s,i)=>btn('chooseH',s,'btn yellow',i,'',state.solved?'disabled':'')).join('')}</div>`;
 return `${svg('-70 -61 140 124',frogH(0,0,1,4),'askFrogH')}<h2>下一個數是甚麼？</h2>
 <div class="row sequenceH">${[...qH.seq,state.solved?qH.answer:'?'].map(v=>`<b>${v}</b>`).join(icon('forward',22))}</div>`
}
function danceH(){
 const test=state.challenge;
 const pad=`<div class="row optionsH">${segment('sizeH',['20','100'],sizeH===100?1:0,'數表範圍')}${segment('modeH',modesH,modeH,'操作方法')}</div>`;
 stage.innerHTML=`<div class="boardH">
 <div class="gridH ${sizeH===20?'smallH':''}">${gridH()}</div>
 <div class="toolsH">${test?questionH():pad+[jumpControlsH,parityH,coverH][modeH]()}</div></div>`
}
function answerH(n){
 if(state.solved)return;
 const ok=n===qH.answer;
 let good=qH.l===2?(curH%2?'有一點沒有朋友，是單數。':'剛好兩個一對，是雙數。'):`每次${qH.delta<0?'倒數':'順數'} ${Math.abs(qH.delta)} 格，到了 ${qH.answer}。`;
 const wrong=qH.l===2?'兩個一對，有剩下來的嗎？':`從 ${qH.seq.at(-1)} 起，${qH.delta<0?'向小的數跳':'向大的數跳'} ${Math.abs(qH.delta)} 格。`;
 feedback(ok,ok?good:wrong);
 if(ok){
  if(qH.l!==2){curH=n;trailH.add(n)}
  danceH()
 }
}
function paintH(cell,cover){
 const n=+cell.dataset.n;
 if(cover)hiddenH.add(n);else hiddenH.delete(n);
 cell.textContent=cover?'?':n;
 cell.classList.toggle('mysteryH',cover);
 cell.setAttribute('aria-pressed',cover)
}
run({
 init(){
  drag('.gridH .drag',(el,e)=>{
   const flags=new Set(hiddenH),cover=!flags.has(+el.dataset.n);
   const apply=ev=>{
    const b=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.cellH');
    if(b)paintH(b,cover)
   };
   paintH(el,cover);
   return {move:apply,end:apply,cancel(){hiddenH=flags;danceH()}}
  })
 },
 newRound(l,c){qH=c?fresh(()=>taskH(l),qH):{seq:[5],l:0,limit:100}},
 reset(){
  curH=qH.seq.at(-1);sizeH=qH.limit;modeH=qH.l===2?1:0;inkH=-1;
  jumpH=5;trailH=new Set(qH.seq);hiddenH=new Set()
 },
 draw:danceH,
 prompt:()=>modeH===1?'兩個一對，看看有沒有剩下。':'在數表上點選下一格。',
 action(k,n,b,e){
  if(state.challenge){
   if(k==='cellH'||k==='chooseH')answerH(n);
   return
  }
  if(k==='cellH'){
   if(modeH===2){if(e.detail===0)paintH(b,!hiddenH.has(n));return}
   curH=n;trailH=new Set([n])
  }
  if(k==='sizeH'){
   sizeH=n===0?20:100;
   curH=Math.min(curH,sizeH);trailH=new Set([curH]);hiddenH.clear()
  }
  if(k==='modeH'){modeH=n;hiddenH.clear();inkH=-1}
  if(k==='jumpH'){jumpH=leapsH[n];trailH=new Set([curH])}
  if(k==='goH'){curH=pathH(curH,jumpH*n,sizeH,1).at(-1);trailH.add(curH)}
  if(k==='clearH')trailH=new Set([curH]);
  if(k==='colorH')inkH=inkH===n?-1:n;
  if(k==='mixH')hiddenH=new Set(shuffled(Array.from({length:sizeH},(_,i)=>i+1)).slice(0,Math.ceil(sizeH/6)));
  if(k==='allH')hiddenH.clear();
  danceH()
 },
 solution(){
  if(qH.l===2)return pairDotsH(curH)+`<p>${curH} 是${curH%2?'單':'雙'}數。</p>`;
  return `<p>每次${qH.delta<0?'倒數':'順數'} ${Math.abs(qH.delta)} 格</p>${qH.seq.join(' → ')} → <b>${qH.answer}</b>`
 }
})
