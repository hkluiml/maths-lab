const paletteL=['#ffc387','#afbbff','#5de2ee','#f7a0de','#90eca5','#dbafff','#7eeac4','#f5f0a8','#99dcff','#ffa8a8'];
const paintsL=['#ff88ab','#89eabc','#a5ceff'];
let yarnQ,pinsL,bendL,historyL,seenL;
function curveL([[x,y],[u,v]],h){
 const mid=[(x+u)/2,(y+v)/2+h],control=[mid[0],mid[1]+h];
 const left=y-x*(control[1]-y)/(control[0]-x),right=v+(960-u)*(v-control[1])/(u-control[0]);
 return {mid,control,left,right,d:`M0 ${left}L${x} ${y}Q${control.join(' ')} ${u} ${v}L960 ${right}`}
}
function stretchL(pins,i,pt){
 const [x,y]=pt;
 return pins.map((p,j)=>i!==j?p.slice():[clamp(Math.round(x),i?596:98,i?862:364),clamp(Math.round(y),177,275)])
}
function heightL(delta){
 return Math.abs(delta)<15?0:clamp(Math.round(delta),-132,132)
}
function sampleL(l){
 const points=[[rand(168,282),rand(183,268)],[rand(674,798),rand(183,268)]];
 const bend=(!l&&rand(0,1))?0:pick([-1,1])*rand(71,131);
 if(l!==2)return {l,points,bend,answer:l===1?0:+!!bend};
 const a=rand(195,250),b=a+rand(-23,23),pins=[[310,a],[654,b]],slope=(b-a)/344;
 const left=a-(310-64)*slope,delta=pick([-92,92]);
 const lines=shuffled([[left,slope],[left+delta,slope-delta/(310-64)],[left-delta,slope+delta/(654-64)]]);
 return {l,points:pins,bend:0,lines,answer:lines.findIndex(v=>v[0]===left)}
}
function storedL(lines,h){
 return lines.includes(h)||lines.length===10?lines.slice():[...lines,h]
}
function drawPinsL(){
 const guide=curveL(pinsL,bendL);
 const test=state.challenge,view=yarnQ.l,keyhole=test&&view===2;
 const canDrag=!test||view===1&&!state.solved;
 const bright=`<path id="leadL" d="${guide.d}" data-bend="${bendL}" fill="none" stroke="#ff8496" stroke-width="10" stroke-linecap="round"/>`;
 const colored=keyhole?yarnQ.lines.map(([left,s],i)=>`<g class="crossL">
 <path d="M0 ${left-64*s}L960 ${left+896*s}" stroke-width="7" stroke="${paintsL[i]}" stroke-linecap="round"/>
 <circle cx="64" cy="${left}" r="28" fill="${paintsL[i]}" stroke="#fdf2df" stroke-width="3"/>
 <text x="64" y="${left+12}" text-anchor="middle" font-size="34">${'ABC'[i]}</text></g>`).join(''):'';
 const tape=historyL.map((height,i)=>`<path class="savedL" d="${curveL(pinsL,height).d}" fill="none" stroke="${paletteL[i]}" stroke-width="7" opacity=".94"/>`).join('');
 const dots=pinsL.map(([x,y],i)=>`<g class="${test?'lockL':'pinL drag'}" data-i="${i}" ${test?'':`tabindex="0" role="button" aria-label="移動${i?'右':'左'}點"`}><circle cx="${x}" cy="${y}" r="36" fill="transparent"/>${pinL(x,y)}</g>`).join('');
 const control=canDrag?group(...guide.mid,1,`<g class="gripL drag" role="slider" tabindex="0" aria-label="上下拖動改變彩線彎曲程度" aria-valuemin="-132" aria-valuemax="132" aria-valuenow="${bendL}">
 <circle r="37" fill="#fff" opacity=".09"/><circle r="27" fill="#d94b78" stroke="#fff5db" stroke-width="5"/>
 <path d="M-10-6L0-15 10-6M-10 6L0 15 10 6" stroke="white" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 </g>`):'';
 return `<g clip-path="url(#clipL)">${keyhole?colored:tape+bright}${dots}${control}</g>`
}
function updateL(){
 $('#pathsL').innerHTML=drawPinsL();
 if(!state.challenge){
  $('.labelL').innerHTML=imageLabel(seenL?'eyeoff':'eye',seenL?(bendL?'曲線':'直線'):'猜一猜');
  $('[data-act=saveL]').disabled=historyL.includes(bendL)||historyL.length===10;
  $('[data-act=straightL]').disabled=!bendL
 }
}
function sheetL(){
 const test=state.challenge,view=yarnQ.l;
 const board=svg('0 0 960 452',`<defs><clipPath id="clipL"><rect width="960" height="452" rx="26"/></clipPath>
 <pattern id="dotsL" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="18" cy="18" r="2" fill="#ace3eb" opacity=".22"/></pattern></defs>
 <rect width="960" height="452" rx="26" fill="#185365"/><rect width="960" height="452" rx="26" fill="url(#dotsL)"/>
 <g id="pathsL">${drawPinsL()}</g>`,'boardL');
 const controls=`<div class="row ribbonL">
 ${svg('-64 -70 128 140',yarnL(0,0),'spoolL')}
 ${btn('labelL','','btn labelL',0,'遮起或顯示線的名稱')}
 ${btn('straightL',imageLabel('swap','拉直'),'btn yellow')}
 ${btn('saveL',imageLabel('plus',`留線 ${historyL.length}`),'btn primary')}
 ${btn('undoL',icon('undo',26),'round',0,'退回一條記錄',historyL.length?'':'disabled')}
 ${btn('clearL',icon('clear',25),'round',0,'清除記錄',historyL.length?'':'disabled')}
 </div>`;
 const options=(view===2?['A','B','C']:view?['核對']:['直線','曲線']).map((s,i)=>btn('guessL',s,'btn optionL',i,'',`style="background:${view===2?paintsL[i]:'#ffdc74'}" ${state.solved?'disabled':''}`)).join('');
 stage.innerHTML=`<div class="sewL">${test?'':controls}<div class="boardHolderL">${board}</div>${test?`<div class="row askL"><strong>${['這是甚麼線？','把彩線拉直。','哪條直線穿過兩個黃點？'][view]}</strong>${options}</div>`:''}</div>`;
 $('.boardL').removeAttribute('aria-hidden');updateL()
}
function adjustL(idx,x,y){
 if(idx===2)bendL=heightL(y-curveL(pinsL,0).mid[1]);
 else pinsL=stretchL(pinsL,idx,[x,y]);
 if(state.challenge)clearResult();
 updateL()
}
run({
 init(){
  drag('.gripL,.pinL',(el,e)=>{
   stopAnimation();
   const i=el.classList.contains('pinL')?+el.dataset.i:2;
   const p=$('.boardL'),start=pointAt(p,e),old=pinsL.slice(),initial=bendL;
   const [x,y]=i===2?curveL(old,initial).mid:old[i];
   const move=ev=>{const now=pointAt(p,ev);adjustL(i,x+now.x-start.x,y+now.y-start.y)};
   return {move,end:move,cancel(){pinsL=old;bendL=initial;updateL()}}
  });
  stage.addEventListener('keydown',e=>{
   if(!e.target.matches('.gripL,.pinL')||!e.key.startsWith('Arrow'))return;
   stopAnimation();e.preventDefault();
   const i=e.target.classList.contains('gripL')?2:+e.target.dataset.i,[x,y]=i===2?curveL(pinsL,bendL).mid:pinsL[i];
   adjustL(i,x+({ArrowLeft:-18,ArrowRight:18}[e.key]||0),y+({ArrowUp:-18,ArrowDown:18}[e.key]||0));
   $(i===2?'.gripL':`.pinL[data-i="${i}"]`).focus()
  })
 },
 newRound(l,c){yarnQ=c?fresh(()=>sampleL(l),yarnQ):{points:[[208,241],[752,206]],l:0,bend:-97}},
 reset(){pinsL=yarnQ.points.map(p=>p.slice());bendL=yarnQ.bend;historyL=[];seenL=true},
 draw:sheetL,
 prompt:()=>['斜放的線也可以是直線。','上下拉動紅色圓鈕，找出直線。','沿着每種顏色查一查。'][yarnQ.l],
 action(k,n){
  stopAnimation();
  if(k==='straightL'){
   const from=bendL;
   tween(550,t=>{bendL=Math.round(from*(1-t));updateL()});return
  }
  if(k==='saveL')historyL=storedL(historyL,bendL);
  if(k==='clearL')historyL=[];
  if(k==='undoL')historyL.pop();
  if(k==='labelL')seenL=!seenL;
  if(k==='guessL'){
   if(state.solved)return;
   const {l,answer}=yarnQ,correct=l===1?!bendL:n===answer;
   const hints=['看彩線有沒有彎曲。','把中間的圓鈕移近兩個黃點連成的直線。','只經過一個黃點，還不夠。'];
   feedback(correct,correct?[bendL?'有彎曲的地方，是曲線。':'不論方向，都沒有彎曲。','彩線拉直了！','這條直線經過兩個黃點。'][l]:hints[l]);
   if(!correct)return
  }
  sheetL()
 },
 solution(){
  const {l,answer,points,bend,lines}=yarnQ;
  const text=l===2?'直線 '+ 'ABC'[answer]:!l&&bend?'曲線':'直線';
  return svg('0 0 960 452',`<defs><clipPath id="clipShowL"><rect width="960" height="452" rx="26"/></clipPath></defs><g clip-path="url(#clipShowL)">
  <rect width="960" height="452" fill="#185365"/>
  <path d="${curveL(points,!l?bend:0).d}" fill="none" stroke-width="10" stroke="${l===2?paintsL[answer]:'#ff8496'}"/>
  ${points.map(p=>pinL(...p)).join('')}</g>`,'answerL')+text
 }
})
