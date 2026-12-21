const namesG=['小兔','小貓','樹熊'],axesG=['左右','上下','前後'],termsG=[['左邊','右邊'],['上面','下面'],['後面','前面']];
const seatsG=[[[230,231,1.92],[500,231,1.92],[770,231,1.92]],[[500,79,.92],[500,224,.92],[500,369,.92]],[[500,68,.7],[500,184,.87],[500,331,1.07]]];
let roundG,axisG,orderG,whoG,refG,coverG,betweenG;
function relG(order,who,ref,axis){
 if(who===ref)return '';
 return termsG[axis][Number(order.indexOf(who)>order.indexOf(ref))]
}
function swapG(a,j,k){
 const next=a.slice();[next[j],next[k]]=[next[k],next[j]];return next
}
function questionG(level){
 const order=shuffled([0,1,2]),axis=rand(0,2),ix=rand(0,1)*2;
 const [who,ref]=level===0?shuffled(order):level===1?[order[ix],order[1]]:[order[1],order[ix]];
 const rel=relG(order,who,ref,axis);
 return {axis,order,ref,who,level,answer:!level?termsG[axis].indexOf(rel):who}
}
function perchG(axis){
 if(axis===0)return `<ellipse cx="500" cy="375" rx="358" ry="24" fill="#27845c" opacity=".29"/>
 <rect x="119" y="336" width="762" height="52" rx="24" fill="#ac602d" stroke="#713919" stroke-width="6"/><rect x="123" y="329" width="754" height="21" rx="10" fill="#f9bb5c" stroke="#883d1e" stroke-width="5"/>
 ${repeat(9,i=>`<path d="M${151+79*i} 368l39 -2" stroke="#e8a564" stroke-width="8" stroke-linecap="round"/>`)}`;
 if(axis===1)return `<g stroke="#82482d" stroke-width="8" stroke-linecap="round"><path d="M398-4V425M602-4V425"/>
 ${repeat(3,i=>`<rect x="371" y="${134+145*i}" width="258" height="19" rx="9" fill="#ffc76c" stroke-width="5"/>`)}</g>
 ${treeG(217,202,1.6)}${treeG(794,210,1.56)}
 ${blossomG(166,408,1.8)}${blossomG(740,416,1.85,'#ffb4bf')}`;
 return `<g id="viewerG" transform="translate(500 429)">
 <rect x="-105" y="-20" width="210" height="42" rx="21" fill="#fff9df" stroke="#ba7237" stroke-width="3"/>
 <path d="M-86 0Q-67-25-48 0Q-67 25-86 0Z" stroke="#18475b" stroke-width="3" fill="white"/><circle cx="-67" r="8" fill="#18475b"/>
 <text text-anchor="middle" x="20" y="8" font-size="22">我的位置</text></g>`
}
function woodG(){
 const kids=orderG.map((id,i)=>{
  const [x,y,s]=seatsG[axisG][i];
  const focus=!state.challenge||state.solved||state.level===0;
  const chosen=focus&&id===(betweenG?orderG[1]:whoG);
  const r=axisG===0?63:59;
  return `<g class="petG drag" tabindex="0" role="button" aria-label="${namesG[id]}" data-id="${id}" data-spot="${i}" transform="translate(${x} ${y}) scale(${s})">
  ${chosen?`<ellipse rx="66" cy="-1" ry="65" fill="#fff2a6" opacity=".68"/><circle r="64" fill="none" stroke="#fffbcd" stroke-width="4" stroke-dasharray="10 7"/>${sparkle(53,-39,12,'#ffe347')}`:''}
  ${palG(id,0,0)}
  <rect x="${-r}" y="-69" width="${r*2}" height="132" fill="transparent"/></g>`
 }).join('');
 return svg('0 0 1000 454',meadowG(axisG===2)+perchG(axisG)+`<g id="castG">${kids}</g>`,'woodG')
}
function tokenG(i){
 return `<span class="row petTagG" data-i="${i}">${svg('-61 -76 122 117',animalV(i,0,1),'namePicG')}${namesG[i]}</span>`
}
function phraseG(){
 const test=state.challenge,lv=roundG.level,at=betweenG?orderG[1]:whoG;
 if(test&&lv===1)return `<b>誰</b>在${tokenG(refG)}的<b>${relG(orderG,whoG,refG,axisG)}</b>？`;
 if(betweenG){
  const ends=orderG.filter(n=>n!==at);
  return (test?'<b>誰</b>':tokenG(at))+'在'+tokenG(ends[0])+'和'+tokenG(ends[1])+(test?'之間？':revealWordG('之間'))
 }
 const start=tokenG(whoG)+'在'+tokenG(refG)+'的';
 if(test)return start+termsG[axisG].map((t,i)=>btn('chooseG',t,'btn pickG',i)).join('');
 return start+revealWordG(relG(orderG,whoG,refG,axisG))+btn('flipG',icon('swap',26),'round',0,'交換句中兩隻動物')
}
function revealWordG(word){
 return btn('coverG',(coverG?'？':word)+icon(coverG?'eye':'eyeoff',23),'btn wordG',0,'揭開或遮起位置詞')
}
function parkG(){
 stage.innerHTML=`<div class="groveG">
 ${state.challenge?'':`<div class="row navG">${segment('axisG',axesG,axisG,'觀察方向')}${segment('betweenG',['比位置','之間'],Number(betweenG),'句式')}${btn('mixG',icon('dice',26),'round',0,'重新排位')}</div>`}
 <div class="fieldG">${woodG()}</div>
 <div class="row phraseG">${phraseG()}</div></div>`;
 $('.woodG').setAttribute('aria-hidden','false');
 if(state.solved)$$('.pickG').forEach(el=>el.disabled=true)
}
function guessG(n){
 if(state.solved)return;
 const {answer,level}=roundG;
 const correct=n===answer;
 const good=level===2?`${namesG[whoG]}在另外兩位朋友之間。`:`${namesG[whoG]}在${namesG[refG]}的${relG(orderG,whoG,refG,axisG)}。`;
 const clue=level===2?'看一看，誰在中間？':['用自己的左手和右手比一比。','留意誰在較高的一層。','靠近自己的一方是前面。'][axisG];
 feedback(correct,correct?good:clue);if(correct)parkG()
}
function tapPalG(n){
 if(state.challenge){
  if(roundG.level!==0)guessG(n);
  else if(!state.solved)toast('點選下面的方位詞。');
  return
 }
 if(betweenG){betweenG=false;refG=orderG.find(v=>v!==n)}
 if(n===refG)refG=whoG;
 whoG=n;parkG()
}
function closestG(x,y,axis){
 let d=Infinity,best=-1;
 for(let [i,[a,b,s]] of seatsG[axis].entries()){
  const gap=Math.hypot(a-x,b-y)/s;
  if(gap<d&&gap<86){d=gap;best=i}
 }
 return best
}
run({
 init(){
  drag('.petG',(el,e)=>{
   const id=+el.dataset.id,i=+el.dataset.spot;
   const screen=$('.woodG'),start=pointAt(screen,e),[x,y,s]=seatsG[axisG][i];
   let moving=false;
   function move(ev){
    if(state.challenge)return;
    const p=pointAt(screen,ev);
    if(!moving&&Math.hypot(p.x-start.x,p.y-start.y)<9)return;
    if(!moving){$('#castG').append(el);el.classList.add('movingG');moving=true}
    el.setAttribute('transform',`translate(${p.x+x-start.x} ${p.y+y-start.y}) scale(${s})`);
    const j=closestG(p.x,p.y,axisG);
    $$('.petG').forEach(g=>g.classList.toggle('targetG',+g.dataset.spot===j&&j!==i))
   }
   return {move,end:ev=>{
    const p=pointAt(screen,ev),j=closestG(p.x,p.y,axisG);
    if(!moving&&Math.hypot(p.x-start.x,p.y-start.y)<15){tapPalG(id);return}
    if(state.challenge)return;
    if(j>=0&&j!==i)orderG=swapG(orderG,i,j);
    parkG()
   },cancel:parkG}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.matches('.petG')&&['Enter',' '].includes(e.key)){
    e.preventDefault();tapPalG(+e.target.dataset.id)
   }
  })
 },
 newRound(l,c){roundG=c?fresh(()=>questionG(l),roundG):{axis:0,order:[0,1,2],who:0,ref:1,level:0}},
 reset(){
  axisG=roundG.axis;orderG=roundG.order.slice();whoG=roundG.who;refG=roundG.ref;
  coverG=false;betweenG=roundG.level===2
 },
 draw:parkG,
 prompt:()=>roundG.level===0?'從自己的方向看。':'點選一位朋友。',
 action(k,n){
  if(k==='chooseG'){guessG(n);return}
  if(k==='axisG')axisG=n;
  if(k==='betweenG')betweenG=!!n;
  if(k==='flipG')[whoG,refG]=[refG,whoG];
  if(k==='mixG')orderG=fresh(()=>shuffled(orderG),orderG);
  if(k==='coverG')coverG=!coverG;
  parkG()
 },
 solution(){
  const s=roundG;
  return s.level===2?`${tokenG(s.who)}在${tokenG(s.order[0])}和${tokenG(s.order[2])}之間`:`${tokenG(s.who)}在${tokenG(s.ref)}的<b>${relG(s.order,s.who,s.ref,s.axis)}</b>`
 }
})
