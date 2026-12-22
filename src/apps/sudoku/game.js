const rowD=i=>Math.floor(i/4),colD=i=>i%4,zoneD=i=>2*Math.floor(i/8)+Math.floor(i%4/2);
const idsD=Array.from({length:16},(_,i)=>i);
const relateD=(i,j)=>i!==j&&(rowD(i)===rowD(j)||colD(i)===colD(j)||zoneD(i)===zoneD(j));
const peersD=idsD.map(i=>idsD.filter(j=>relateD(i,j)));
const emptyD=()=>Array(16).fill(0);
function canD(board,i){
 return [1,2,3,4].filter(d=>peersD[i].every(j=>board[j]!==d))
}
function badD(board){
 return idsD.filter(i=>board[i]&&peersD[i].some(j=>board[i]===board[j]))
}
function boardsD(){
 const b=emptyD(),out=[];
 function walk(i){
  if(i===16){out.push(b.slice());return}
  for(let d of canD(b,i)){b[i]=d;walk(i+1)}
  b[i]=0
 }
 walk(0);return out
}
const allD=boardsD();
const fitsD=b=>allD.filter(s=>b.every((v,i)=>!v||v===s[i]));
const leftD=b=>b.filter(Boolean).length;
function puzzleD(l){
 const answer=pick(allD),clues=answer.slice(),keep=l===0?12:l===1?6:8;
 for(let i of shuffled(idsD)){
  if(leftD(clues)===keep)break;
  clues[i]=0;
  if(fitsD(clues).length!==1)clues[i]=answer[i]
 }
 return {answer,clues,l}
}
let taskD,tilesD,baseD,activeD,editorD,pencilD,markD,peekD,stepsD;
const designD=()=>state.challenge&&taskD.l===2;
const fixedD=i=>!editorD&&!designD()&&baseD[i]!==0;
function restartD(givens){
 baseD=givens.slice();tilesD=baseD.slice();
 editorD=false;activeD=designD()?-1:Math.max(0,tilesD.findIndex(v=>!v));
 pencilD=false;markD='';peekD=0;stepsD=[]
}
function noteD(){
 const count=leftD(tilesD),bad=badD(tilesD);
 if(bad.length)return '同一橫行、直行或小方格有重複。';
 const choices=fitsD(tilesD);
 if(!choices.length)return '這樣填，整盤沒有解。';
 if(editorD)return choices.length===1?'只有一個解。':'有多個解。';
 if(designD())return count===8?(choices.length===1?'只餘八個提示，答案唯一！':'有多個解，試試保留別格。'):count>8?'還要拿走 '+(count-8)+' 個數。':'加回 '+(8-count)+' 個提示。';
 return count===16?'每一橫行、直行和小方格都有 1 至 4。':'還有 '+(16-count)+' 個空格。'
}
function deckD(){
 const see=peekD?fitsD(tilesD)[peekD-1]:null;
 const focus=activeD;
 const dup=badD(tilesD);
 const boxes=repeat(4,k=>{
  const offset=8*Math.floor(k/2)+2*(k%2);
  return `<div class="boxD">${[0,1,4,5].map(inc=>{
   const i=offset+inc,v=tilesD[i],shown=v||see?.[i]||'';
   const locked=fixedD(i);
   const selected=focus===i;
   const near=focus>=0&&relateD(focus,i);
   const opts=canD(tilesD,i);
   const desc=shown?String(shown):designD()?'揭開提示':'空格';
   const marks=pencilD&&!shown?`<span class="pencilD">${repeat(4,d=>`<b>${opts.includes(d+1)?d+1:''}</b>`)}</span>`:'';
   return btn('tileD',shown||marks,'cellD'+(near?' nearD':'')+(locked?' lockedD':'')+(dup.includes(i)?' badD':'')+(see&&!v?' seenD':'')+(designD()&&!v?' removedD':''),i,
     `第 ${rowD(i)+1} 行第 ${colD(i)+1} 格，${desc}`,
     `aria-pressed="${selected}" data-value="${v}"${state.solved||see?' disabled':''}`)
  }).join('')}</div>`
 });
 return `<div class="blocksD" aria-label="四乘四數獨">${boxes}</div>`
}
function inspectD(){
 const list=fitsD(tilesD);
 const locked=state.solved||peekD>0;
 const tool=(k,name,id,pressed=false,no=false)=>btn(k,imageLabel(id,name),'btn actionD',0,name,`${no?'disabled':''} aria-pressed="${pressed}"`);
 const pad=repeat(4,n=>{
  const block=activeD<0||fixedD(activeD)||locked;
  const avoid=pencilD&&activeD>=0&&!canD(tilesD,activeD).includes(n+1);
  return btn('digitD',n+1,'digitD colorD'+n+(avoid?' avoidD':''),n+1,'填入 '+(n+1),block?'disabled':'')
 });
 const switcher=state.challenge?'':segment('modeD',['解題','出題'],+editorD,'玩法');
 const counter=designD()?`<div class="leftD">保留 <b>${leftD(tilesD)}</b> / 8 格</div>`:'';
 const tools=designD()?'':`<div class="row toolsD">
 ${tool('penD','可填','bulb',pencilD,locked)}
 ${tool('eraseD','擦除','eraser',false,locked||activeD<0||fixedD(activeD)||!tilesD[activeD])}
 ${btn('undoD',icon('undo'),'round',0,'復原',stepsD.length&&!locked?'':'disabled')}</div>`;
 const help=editorD?btn('blankD',imageLabel('clear','清空'),'btn actionD',0,'清空提示',locked?'disabled':''):btn('freshD',icon('dice'),'round',0,'換一盤');
 const next=peekD&&list.length>1?btn('otherD','另一解','btn actionD'):help;
 const reveal=btn('peekD',imageLabel(peekD?'eyeoff':'eye',peekD?'收起':'看解'),'btn actionD',0,'顯示或隱藏一個解',list.length?'':'disabled');
 const status=state.challenge?'':`<div id="resultD">${peekD?(list.length>1?'其中一個解':'唯一解'):markD}</div>`;
 const mascot=svg('0 0 240 130',sparkle(31,79,12)+sparkle(215,39,15,'#ffeb73')+botD(120,70,.86,-4),'robotD');
 return `<div class="controlsD">
 ${mascot}
 ${switcher}${counter}
 ${designD()?'':`<div class="row keysD">${pad}</div>`}
 ${tools}
 <div class="row actionsD">${state.challenge?'':next+reveal}${btn('checkD',imageLabel('check','檢查'),'btn yellow',0,'檢查',locked?'disabled':'')}</div>
 ${status}
 </div>`
}
function drawD(){
 stage.innerHTML=`<div class="spaceD">${svg('0 0 1320 700',
  repeat(30,i=>sparkle(20+i*179%1290,30+i*331%615,4+i%7,i%2?'#ffd888':'#c8d2ff'))+
  planetD(57,564,1.28,29)+planetD(1256,85,.76))}</div>
 <div class="puzzleD">${deckD()}${inspectD()}</div>`
}
function rememberD(){
 stepsD.push([tilesD.slice(),activeD]);
 if(stepsD.length>50)stepsD.shift()
}
function putD(i,n){
 if(peekD||state.solved||fixedD(i)||tilesD[i]===n)return;
 rememberD();tilesD[i]=n;activeD=i;
 if(state.challenge)clearResult();
 markD=badD(tilesD).length?'留意紅色的格。':'';
 drawAgain()
}
run({
 init(){
  stage.addEventListener('keydown',e=>{
   const el=e.target;if(!el.matches('[data-act=tileD]')||peekD||state.solved)return;
   const i=+el.dataset.n;
   const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[e.key];
   if(d){
    e.preventDefault();const at=i+d;
    if(at<0||at>15||Math.abs(d)===1&&rowD(at)!==rowD(i))return;
    activeD=at;drawD();$(`[data-act=tileD][data-n="${at}"]`).focus({preventScroll:true});return
   }
   if(!designD()&&(/^[1-4]$/.test(e.key)||e.key==='Backspace'||e.key==='Delete')){
    e.preventDefault();putD(i,Number(e.key)||0)
   }
  })
 },
 newRound(l,c){taskD=fresh(()=>puzzleD(c?l:1),taskD)},
 reset(){restartD(designD()?taskD.answer:taskD.clues)},
 draw:drawD,
 prompt:()=>designD()?'點數字收起或放回。只保留 8 格，答案要唯一。':'每一橫行、直行和小方格都有 1 至 4。',
 action(k,n){
  if(state.solved)return;
  if(k==='peekD'){peekD=peekD?0:1;drawAgain();return}
  if(k==='otherD'){peekD=peekD%fitsD(tilesD).length+1;drawAgain();return}
  if(k==='modeD'){
   if(n===+editorD)return;
   peekD=0;
   if(n===0){
    if(!fitsD(tilesD).length){markD='提示有衝突，請先修改。';drawAgain();return}
    restartD(tilesD)
   }else{editorD=true;stepsD=[];markD='';pencilD=false}
   drawAgain();return
  }
  if(peekD)return;
  if(k==='tileD'){
   if(designD()){
    putD(n,tilesD[n]?0:taskD.answer[n]);return
   }
   activeD=n
  }
  if(k==='digitD'||k==='eraseD'){putD(activeD,k==='eraseD'?0:n);return}
  if(k==='penD')pencilD=!pencilD;
  if(k==='undoD'&&stepsD.length){[tilesD,activeD]=stepsD.pop();markD='';if(state.challenge)clearResult()}
  if(k==='blankD'){rememberD();tilesD=emptyD();markD='';activeD=0}
  if(k==='freshD'){startRound();return}
  if(k==='checkD'){
   const ok=leftD(tilesD)===(designD()?8:16)&&fitsD(tilesD).length===1;
   if(state.challenge)feedback(ok,noteD());else markD=noteD();
   if(ok)activeD=-1
  }
  drawAgain()
 },
 solution(){
  const design=designD(),answers=design?taskD.clues:taskD.answer;
  return `<div class="answerD">${answers.map((a,i)=>`<span class="${!design&&taskD.clues[i]?'':'extraD'}">${a||'·'}</span>`).join('')}</div>
  <p>${design?'其中一種出題方法。保留這八個提示，整盤只有一個解。':'每一橫行、直行和小方格都有 1、2、3、4 各一次。'}</p>`
 }
})
