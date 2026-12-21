const attributesY=['顏色','形狀','花紋'];
const namesY=[['粉紅色','綠色','紫色'],['圓形','方形','心形'],['圓點','橫紋','星星']];
let taskY,cookiesY,groupsY,boxesY,captionsY,focusY,chosenY,flyingY;
function setY(big){
 const list=[];
 for(let a=0;a<(big===0?3:2);a++)
 for(let b=0;b<(big===1?3:2);b++)
 for(let c=0;c<(big===2?3:2);c++)list.push([a,b,c]);
 return list
}
function splitY(data,k){return data.map(v=>v[k]+1)}
function whyY(data,group,boxes){
 if(group.some(t=>!t))return 'missing';
 if(new Set(group).size!==boxes)return 'empty';
 for(let k=0;k<3;k++){
  const rule=new Map();
  if(data.every((item,i)=>{
   const value=item[k];
   if(rule.has(value))return rule.get(value)===group[i];
   rule.set(value,group[i]);return true
  }))return k
 }
 return 'mixed'
}
function makeY(l){
 const big=rand(0,2),rule=l===2?rand(0,2):l===1?big:pick([0,1,2].filter(k=>k!==big));
 const data=shuffled(setY(big));
 const boxes=rule===big?3:2;
 return {data,rule,l,boxes}
}
const guessingY=()=>state.challenge&&taskY.l===2;
function binY(i,n=boxesY,guess=guessingY()){
 if(!i)return {x:10,y:5,w:345,h:492};
 const start=guess?10:390,total=1150-start,gap=15;
 const w=(total-gap*(n-1))/n;
 return {x:start+(i-1)*(w+gap),y:5,w,h:492}
}
function layoutY(v,n,guess){
 const all=[];
 for(let i=0;i<=n;i++){
  const {x,y,w,h}=binY(i,n,guess);
  const ids=v.map((_,j)=>j).filter(j=>v[j]===i);
  const len=ids.length;
  if(!len)continue;
  let best={size:0};
  for(let cols=1;cols<=len;cols++){
   const rows=Math.ceil(len/cols);
   const size=Math.min((w-29)/cols,(h-98)/rows,130);
   if(size>best.size)best={cols,rows,size}
  }
  const {rows,cols,size}=best;
  ids.forEach((id,j)=>{
   const col=j%cols,row=Math.floor(j/cols);
   const amount=Math.min(cols,len-row*cols);
   all[id]=[x+w/2+(col-(amount-1)/2)*size,y+72+(h-85)/2+(row-(rows-1)/2)*size,size/106]
  })
 }
 return all
}
function saveBinY(i){
 const {x,y,w,h}=binY(i);
 const num=groupsY.filter(k=>k===i).length;
 const text=i===0?'未分類':captionsY&&focusY>=0?namesY[focusY][i-1]:['甲','乙','丙'][i-1];
 const active=!guessingY()&&!state.solved;
 return `<g ${active?`tabindex="0" role="button" class="binY drag" aria-label="${text}，${num} 粒"`:''} data-box="${i}">
 <rect x="${x}" y="${y+7}" width="${w}" height="${h}" rx="29" fill="${i?'#b16c3e':'#3d8784'}"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="29" fill="${i?'#f0ac63':'#5ab8b8'}"/>
 <rect x="${x+9}" y="${y+62}" width="${w-18}" height="${h-71}" rx="22" fill="${i?'#fff3d3':'#f1ffff'}" stroke="${i?'#cf8847':'#398c91'}" stroke-width="4"/>
 <g text-anchor="middle" font-size="31"><text x="${x+w/2-(i?21:0)}" y="${y+43}" style="fill:${i?'#622d16':'#133e44'}">${text}</text>
 <circle cx="${x+w-36}" cy="${y+31}" r="23" fill="#fff"/><text x="${x+w-36}" y="${y+41}" font-size="26">${num}</text></g>
 ${i&&num===0?group(x+w/2,y+274,1,'<circle r="53" fill="none" stroke="#dfb779" stroke-width="4" stroke-dasharray="7 8"/><path d="M-18 0H18M0-18V18" stroke="#dfb779" stroke-width="7" stroke-linecap="round"/>'):''}
 ${i?'':chefY(x+62,y+43,.58)}</g>`
}
function placeY(i,where=layoutY(groupsY,boxesY,guessingY())){
 const [x,y,z]=where[i];
 const active=!state.solved&&!guessingY(),v=cookiesY[i];
 return `<g class="cookieY ${active?'drag':''}" data-id="${i}" data-place="${groupsY[i]}" transform="translate(${x} ${y}) scale(${z})"
 ${active?`tabindex="0" role="button" aria-pressed="${i===chosenY}"`:''}
 aria-label="${v.map((t,j)=>namesY[j][t]).join('，')}">
 <rect x="-52" y="-52" width="104" height="104" fill="transparent"/>
 ${chosenY===i?'<circle r="51" fill="#fff8c9" stroke="#1159b4" stroke-width="5" stroke-dasharray="9 4"/>':''}
 ${biscuitY(v,0,0)}</g>`
}
function showY(){
 const play=state.challenge,guess=guessingY(),where=layoutY(groupsY,boxesY,guess);
 const plate=svg('0 0 1160 510',`${guess?'':saveBinY(0)}${repeat(boxesY,i=>saveBinY(i+1))}
 ${repeat(cookiesY.length,i=>placeY(i,where))}`,'traysY','曲奇和分類盒');
 const rules=attributesY.map((label,i)=>btn('sortY',label,guess?'btn yellow':'btn',i,'',`aria-pressed="${captionsY&&focusY===i}"`)).join('');
 const reset=btn('unpackY',imageLabel('undo','收回'),'btn',0,'全部收回',state.solved?'disabled':'');
 const top=play?(guess?rules:`<b>分成 ${boxesY===2?'兩':'三'} 類</b>${reset}${btn('checkY',imageLabel('check','分好了'),'btn primary',0,'',state.solved?'disabled':'')}`)
 :`${segment('boxesY',['兩類','三類'],boxesY-2,'目標類數')}<div class="row rulesY">${rules}</div>
 ${btn('labelsY',icon(captionsY?'eyeoff':'eye'),'round',0,'揭開或遮住分類名稱',focusY<0?'disabled':'')}
 ${reset}${btn('setY',icon('dice'),'round',0,'換一批曲奇')}`;
 stage.innerHTML=`<div class="counterY"><div class="row controlsY">${top}</div><div class="kitchenY">${plate}</div></div>`
}
function dropY(e){
 const {x,y}=pointAt($('.traysY'),e);
 for(let j=0;j<=boxesY;j++){
  const b=binY(j);
  if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return j
 }
 return -1
}
function animateY(next,k=-1,n=boxesY,held=null){
 const from=layoutY(groupsY,boxesY,false);
 if(held)from[held.id]=held.pos;
 groupsY=next;focusY=k;boxesY=n;chosenY=-1;captionsY=k>=0;flyingY=true;
 const dest=layoutY(next,n,false);
 showY();
 const els=$$('.cookieY');
 const frame=p=>els.forEach(el=>{
  const i=+el.dataset.id;
  const [x,y,z]=from[i].map((v,j)=>v+(dest[i][j]-v)*p);
  el.setAttribute('transform',`translate(${x} ${y}) scale(${z})`)
 });
 frame(0);
 tween(held?225:560,frame,()=>{flyingY=false})
}
function moveY(i,b,held){
 if(b<0||i<0)return;
 const v=groupsY.slice();v[i]=b;
 if(state.challenge)clearResult();
 animateY(v,-1,boxesY,held)
}
function selectY(i){
 if(chosenY>=0&&i!==chosenY&&groupsY[i]!==groupsY[chosenY]){
  moveY(chosenY,groupsY[i]);return
 }
 chosenY=chosenY===i?-1:i;showY()
}
run({
 init(){
  drag('.cookieY',(el,e)=>{
   if(flyingY||guessingY()||state.solved)return;
   const i=+el.dataset.id,svg=$('.traysY'),start=pointAt(svg,e);
   const [x,y,z]=layoutY(groupsY,boxesY,false)[i];
   let moved=false,held=null;
   function move(ev){
    const a=pointAt(svg,ev);
    if(!moved&&Math.hypot(a.x-start.x,a.y-start.y)<10)return;
    if(!moved)svg.append(el);
    moved=true;
    held={id:i,pos:[a.x-start.x+x,a.y-start.y+y,z]};
    el.setAttribute('transform',`translate(${held.pos[0]} ${held.pos[1]}) scale(${z})`)
   }
   return {move,end(ev){
    move(ev);
    if(!moved){selectY(i);return}
    const b=dropY(ev);
    if(b<0||b===groupsY[i]){chosenY=-1;showY();return}
    moveY(i,b,held)
   },cancel:showY}
  });
  drag('.binY',el=>{
   if(flyingY||chosenY<0||guessingY()||state.solved)return;
   return {end(e){if(dropY(e)===+el.dataset.box)moveY(chosenY,+el.dataset.box)}}
  });
  stage.addEventListener('keydown',e=>{
   if(!['Enter',' '].includes(e.key)||flyingY||guessingY()||state.solved)return;
   if(e.target.matches('.cookieY')){e.preventDefault();selectY(+e.target.dataset.id);$('.binY[data-box="1"]').focus({preventScroll:true})}
   if(e.target.matches('.binY')){e.preventDefault();moveY(chosenY,+e.target.dataset.box);$('.cookieY[data-place="0"]')?.focus({preventScroll:true})}
  })
 },
 newRound(l,c){taskY=c?fresh(()=>makeY(l),taskY):{boxes:2,data:shuffled(setY(0))}},
 reset(){
  cookiesY=taskY.data;boxesY=taskY.boxes;chosenY=focusY=-1;captionsY=flyingY=false;
  groupsY=guessingY()?splitY(cookiesY,taskY.rule):cookiesY.map(()=>0)
 },
 draw:showY,
 prompt:()=>guessingY()?'這批曲奇按甚麼分類？':'選一個特徵，把曲奇全部分類。',
 action(k,n){
  if(state.solved||flyingY)return;
  if(guessingY()){
   if(k!=='sortY')return;
   const ok=n===taskY.rule;
   feedback(ok,ok?'每盒的'+attributesY[n]+'都相同！':'先比較同一盒內的曲奇，有甚麼相同？');
   if(ok){focusY=n;captionsY=true;showY()}
   return
  }
  if(k==='checkY'){
   const answer=whyY(cookiesY,groupsY,boxesY),ok=typeof answer==='number';
   const errors={missing:'還有曲奇未分類。',empty:'每一盒都要有曲奇。',mixed:'試選一個特徵，相同的都放在一起。'};
   feedback(ok,ok?'可以按'+attributesY[answer]+'分成'+boxesY+'類。':errors[answer]);
   if(ok){chosenY=-1;showY()}
   return
  }
  if(k==='unpackY'||k==='boxesY'){
   if(state.challenge)clearResult();
   animateY(cookiesY.map(()=>0),-1,k==='boxesY'?n+2:boxesY);
   return
  }
  if(k==='sortY'){
   const v=splitY(cookiesY,n);
   animateY(v,n,Math.max(...v));return
  }
  if(k==='labelsY'){captionsY=!captionsY;showY()}
  if(k==='setY'){
   const old=[0,1,2].find(i=>cookiesY.some(c=>c[i]===2));
   cookiesY=shuffled(setY(pick([0,1,2].filter(i=>i!==old))));
   groupsY=cookiesY.map(()=>0);chosenY=focusY=-1;captionsY=false;showY()
  }
 },
 solution(){
  const rule=taskY.rule;
  return `<div>按${attributesY[rule]}分類</div>${repeat(taskY.boxes,i=>{
   const row=cookiesY.filter(a=>a[rule]===i);
   return `<div class="row solutionY">${namesY[rule][i]}${svg('0 0 630 116',row.map((v,k)=>biscuitY(v,55+k*104,55,1)).join(''))}</div>`
  })}`
 }
})
