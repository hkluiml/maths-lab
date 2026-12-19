let topN,topD,botN,botD,near,cut,peek;
const fishColor=['#ee653d','#724bc4'];
function fish(i,x,y,z=1){
 const a=i?'#7762da':'#f87744',b=i?'#ac95fe':'#ffad46';
 return group(x,y,z,`<g stroke="${i?'#493693':'#c14a37'}" stroke-width="2.4" stroke-linejoin="round">
 <path d="M-25-3Q-48-28-49-14L-45 1Q-54 30-25 8Z" fill="${b}"/>
 <path d="M-16-13Q-12-38 12-16" fill="${b}"/>
 <path d="M-32 0Q-23-24 7-21C40-19 44 17 12 21Q-21 24-32 0Z" fill="${a}"/>
 <path d="M-19-10Q-25 0-18 12M-4-17Q-11 0-4 17" fill="none" stroke="#fff6ce" stroke-width="7"/>
 <path d="M1 7Q-18 3-11 15Q-2 19 1 7" stroke="none" fill="${b}"/>
 <circle cx="17" cy="-5" r="6.5" fill="#fff" stroke="none"/><circle cx="19" cy="-4" r="4" fill="#203956" stroke="none"/>
 <path d="M21 8Q26 11 29 6" fill="none" stroke="#533052" stroke-linecap="round" stroke-width="2.5"/>
 <ellipse cx="13" cy="6" rx="4" ry="2.8" fill="#ff9d9c" stroke="none"/></g>`)
}
function seabed(){
 const coral=(x,y,z,c,r=0)=>group(x,y,z,`<g stroke="${c}" stroke-width="17" fill="none" stroke-linecap="round"><path d="M0 0V-116M0-38q-39 1-39-34v-23M-39-75Q-62-73-62-98M1-59Q32-58 32-89v-6M0-91Q-14-89-14-119M0-21Q58-39 55-65"/></g>`,r);
 return `<svg viewBox="0 0 1440 800" class="seabed" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <path fill="#fff" opacity=".13" d="M75 0h100L0 570V328ZM231 0h40L120 421ZM360 0h240L315 540Z M1194 0h61L1031 533Z"/>
 ${repeat(30,i=>group(i*97%1440,35+i*131%720,((i%5)+2)*.21,'<circle r="13" fill="#fff" fill-opacity=".12" stroke="#e9fcff" stroke-opacity=".65" stroke-width="1.8"/><circle cx="-4" cy="-6" r="2.8" fill="#fff" opacity=".75"/>'))}
 <path d="M0 655Q178 544 383 700T1115 680Q1260 600 1440 608V800H0" fill="#16639e" opacity=".7"/>
 ${coral(1368,730,1.6,'#e790cd',-15)}${coral(90,735,1.7,'#ff9285',12)}${coral(195,790,.95,'#9fe5ab',-16)}
 <path d="M0 694Q134 680 320 770T900 758Q1150 809 1440 674V800H0" fill="#16558a"/>
 ${fish(1,146,215,1)}${fish(0,88,268,.63)}
 <g transform="translate(1440) scale(-1 1)">${fish(0,92,341,.99)}${fish(1,147,398,.68)}</g>
 </svg>`
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function task(l){
 if(l===0){const d=rand(3,10);return [rand(1,d-1),d,rand(1,d-1),d]}
 if(l===1){
  const n=rand(1,5),a=rand(n+1,9),b=pick(Array.from({length:10-n},(_,i)=>i+n+1).filter(d=>d!==a));return [n,a,n,b]
 }
 if(l===2){
  const a=rand(2,5),m=rand(2,Math.floor(12/a)),n=rand(1,a-1);
  const b=n*m+(pick([0,0,1,-1]));
  return pick([[n,a,b,a*m],[b,a*m,n,a]])
 }
 let a=pick([3,4,6,8]),b=pick([2,3,4,6,8,12].filter(d=>d!==a));
 return [rand(1,a-1),a,rand(1,b-1),b]
}
function answer(){return Math.sign(topN*botD-botN*topD)}
function band(i,n,d){
 const panel=state.challenge?`<b class="which">${i?'乙':'甲'}</b>`:stepper(i?'bottom':'top',d,2,12,`${i?'乙':'甲'}的分母`);
 return `<div class="band band${i}" style="--fish:${fishColor[i]}">
 <div class="readN">${frac(n,d)}</div>
 <div class="reefTrack ${state.challenge?'locked':'drag'}" data-i="${i}" ${state.challenge?'':`role="slider" tabindex="0" aria-label="${i?'乙':'甲'}的分子" aria-valuemin="0" aria-valuemax="${d}" aria-valuenow="${n}"`}>
 <div class="waterFill" style="width:${100*n/d}%"></div>
 <div class="reefMarks">${repeat(d,()=>'<i></i>')}</div>
 <span class="swimmer" style="left:${100*n/d}%">${svg('-53 -28 98 58',fish(i,2,1))}</span>
 <span class="reefEnd" style="left:${100*n/d}%"></span>
 <div class="fine"></div>
 </div><div class="reefTools">${panel}</div></div>`
}
function syncBands(){
 const total=topD*botD/gcd(topD,botD);
 const overlay=cut&&total<=36;
 const legal=total<=36;
 if(!legal)cut=false;
 $('#reefGlass').classList.toggle('near',near);
 const set=(i,n,d)=>{
  const row=$('.band'+i);
  $('.readN',row).innerHTML=frac(n,d);
  const percent=(100*n/d)+'%';
  $('.waterFill',row).style.width=percent;
  $('.swimmer',row).style.left=percent;
  $('.reefEnd',row).style.left=percent;
  const tr=$('.reefTrack',row);
  if(!state.challenge)tr.setAttribute('aria-valuenow',n);
  $('.fine',row).innerHTML=overlay?repeat(total,()=>'<i></i>'):'';
 };
 set(0,topN,topD);set(1,botN,botD);
 const reveal=!state.challenge&&peek || state.solved;
 $('#relation').innerHTML=`${frac(topN,topD)}<b>${reveal?['<','=','>'][answer()+1].replace('<','&lt;'):'?'}</b>${frac(botN,botD)}`;
 $('#align').setAttribute('aria-pressed',near);$('#align span').textContent=near?'分開':'對齊';
 $('#slice').setAttribute('aria-pressed',overlay);$('#slice').disabled=!legal;
 $('#slice span').textContent=overlay?'還原等份':'再細分';
 $('#convert').hidden=!overlay;
 if(overlay)$('#convert').innerHTML=`${frac(topN*total/topD,total)}<span>${reveal?['&lt;','=','>'][answer()+1]:'?'}</span>${frac(botN*total/botD,total)}`;
 if(!state.challenge){$('#peek').innerHTML=imageLabel(peek?'eyeoff':'eye',peek?'隱藏':'比較')}
}
function setPart(i,n){
 if(i===0)topN=clamp(n,0,topD);else botN=clamp(n,0,botD);
 syncBands()
}
function drawReef(){
 stage.innerHTML=seabed()+`<section class="reefScene">
 <div class="reefQuestion"><div id="relation" class="math"></div><div id="convert" hidden></div></div>
 <div id="reefGlass" class="plate">${band(0,topN,topD)}${band(1,botN,botD)}</div>
 <div class="row wrap reefBtns">
 <button id="align" class="btn" data-act="near">${imageLabel('expand','對齊')}</button>
 <button id="slice" class="btn" data-act="cut" ${state.challenge&&state.level<2?'hidden':''}>${imageLabel('grid','再細分')}</button>
 ${state.challenge?'':`<button id="peek" class="btn primary" data-act="peek"></button>${btn('equal','等值例子','btn yellow')}`}
 </div>
 ${state.challenge?`<div class="row reefChoices">${['甲較大','一樣大','乙較大'].map((s,i)=>btn('guess',s,'btn',1-i)).join('')}</div>`:'<div class="reefHint">拖動小魚，按 − 或 + 改變等份數</div>'}
 </section>`;
 syncBands()
}
function reason(){
 if(topN*botD===botN*topD)return '兩條帶的終點相同，兩個分數相等。';
 if(topN===botN)return '取同樣多份，分母越大，每份越小。';
 if(topD===botD)return '每份一樣大，取較多份的分數較大。';
 const t=topD*botD/gcd(topD,botD);
 return `同樣分成 ${t} 份，甲有 ${topN*t/topD} 份，乙有 ${botN*t/botD} 份。`
}
run({
 init(){
  drag('.reefTrack.drag',(el,e)=>{
   const i=+el.dataset.i,d=i?botD:topD,n=i?botN:topN;
   const move=t=>{
    const r=el.getBoundingClientRect();
    setPart(i,Math.round(d*clamp((t.clientX-r.x)/r.width,0,1)))
   };
   move(e);return {move,end:move,cancel:()=>setPart(i,n)}
  });
  stage.addEventListener('keydown',e=>{
   if(!e.target.matches('.reefTrack.drag'))return;
   const i=+e.target.dataset.i,n=i?botN:topN;
   const value={ArrowRight:n+1,ArrowUp:n+1,ArrowLeft:n-1,ArrowDown:n-1,Home:0,End:i?botD:topD}[e.key];
   if(value!==undefined){e.preventDefault();setPart(i,value)}
  })
 },
 newRound(l,c){if(c)[topN,topD,botN,botD]=fresh(()=>task(l),[topN,topD,botN,botD])},
 reset(){
  near=cut=peek=false;
  if(!state.challenge)[topN,topD,botN,botD]=[1,3,1,5]
 },
 draw:drawReef,prompt:()=>'比較甲和乙。',
 action(k,n,el){
  if(k==='near')near=!near;
  if(k==='cut'){cut=!cut;if(cut)near=true}
  if(k==='peek')peek=!peek;
  if(k==='equal'){[topN,topD,botN,botD]=[1,2,2,4];near=true;cut=false;peek=false;drawAgain()}
  if(k==='top'||k==='bottom'){
   if(k==='top'){topD=clamp(topD+n,2,12);topN=Math.min(topN,topD)}
   else{botD=clamp(botD+n,2,12);botN=Math.min(botN,botD)}
   drawAgain()
  }
  if(k==='guess'&&!state.solved){
   near=true;
   const good=n===answer();
   feedback(good,good?reason():topN===botN&&topD!==botD?'同樣取這麼多份，哪條的每份較長？':'看看兩條虛線，哪一條伸得較遠？');
   if(good){el.classList.add('primary');$$('.reefChoices button').forEach(b=>b.disabled=true)}
  }
  syncBands()
 },
 solution:()=>`<div class="math">${frac(topN,topD)} ${['&lt;','=','>'][answer()+1]} ${frac(botN,botD)}</div><p>${reason()}</p>`
})
