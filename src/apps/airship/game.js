const placesU=['千','萬','十萬','百萬','千萬','億'];
const limitU=1000000000;
function spanU(a,i,base){
 const unit=10**(i+3),lo=base??Math.min(Math.floor(a/unit)*unit,limitU-unit),hi=lo+unit;
 const left=a-lo,right=hi-a,mid=lo+unit/2,rounded=left<right?lo:hi;
 return {a,i,unit,lo,hi,mid,left,right,rounded,x:150+900*left/unit,next:Math.floor(a/(unit/10))%10}
}
function nextU(l){
 const i=[0,rand(1,2),rand(3,5),rand(0,5)][l];
 const unit=10**(i+3),hi=limitU/unit;
 let times=rand(1,Math.min(hi-1,l===0?99:l===1?499:999));
 if(l===3&&rand(1,3)===1)times=hi-1;
 const offset=l===3?unit/2+pick([-1,0,0,1]):rand(0,unit-1);
 return {i,a:times*unit+offset}
}
let taskU,wU,answerU,distanceU;
function resetU(){
 wU=spanU(taskU.a,taskU.i);
 answerU=false;distanceU=!state.challenge
}
function changeU(a,i=wU.i,base){wU=spanU(clamp(a,0,limitU),i,base);answerU=false}
function readU(){
 const {a,i}=wU;
 const digits=String(a).padStart(i+4,'0');
 const number=digits.split('').map((d,n)=>{
  const p=digits.length-n-1;
  return `<span class="${p===i+3?'keepU':p===i+2?'judgeU':p<i+2?'sfxU':''} ${n<digits.length-String(a).length?'blankU':''}">${d}</span>`
 }).join('');
 return state.challenge?`<div class="row valueU" data-value="${a}">${number}</div>`:btn('editU',number+icon('pencil',26),'btn valueU',0,'輸入原數',`data-value="${a}"`)
}
function tagU(x,y,s,col,scale=1){
 const len=String(s).length,w=Math.max(98,len*21+26);
 return group(x,y,scale,`<rect x="${-w/2}" y="-27" width="${w}" height="56" rx="16" fill="#fffdf7" stroke="${col}" stroke-width="3"/>
 <text y="12" text-anchor="middle" font-size="34" style="fill:${col}">${s}</text>`)
}
function skyU(){
 const {a,i,lo,hi,mid,left,right,rounded,x,unit}=wU;
 const show=distanceU||answerU;
 const dx=rounded===lo?150:1050;
 let ticks=repeat(11,j=>{
  const hot=j%5===0;
  return `<path d="M${150+j*90} ${hot?161:171} V${hot?216:199}" stroke="${j===5?'#be3758':'#243f68'}" stroke-width="${hot?7:4}" stroke-linecap="round"/>`
 });
 const flight=show?`<path d="M150 187H${x}" stroke="#148575" stroke-width="10"/><path d="M${x} 187H1050" stroke="#804495" stroke-width="10"/>
 ${tagU(370,323,'差 '+left,'#146759',.94)}${tagU(830,323,'差 '+right,'#754478',.94)}
 <path d="M600 205V246" stroke="#ba3653" stroke-width="4" stroke-dasharray="6 7"/>${tagU(600,250,mid,'#af3653',.93)}`:'';
 const pointer=`<circle cx="${x}" cy="187" r="11" fill="#f9443c" stroke="white" stroke-width="4"/>
 <path d="M${x} 131v37" stroke="#bc4039" stroke-width="5" stroke-linecap="round"/>
 <path d="M${x-13} 158h26l-13 18Z" fill="#bc4039"/>`;
 const motion=answerU?`<path d="M${x} 187H${dx}" stroke="#ffd544" stroke-width="10" stroke-dasharray="12 10"/>`:'';
 const cab=`<g class="craftU" transform="translate(${answerU?dx:x} 74)">${zeppelinU(0,0,1.05)}</g>`;
 const grab=state.challenge?'':`<rect class="drag laneU" x="14" y="5" width="1172" height="218" rx="29" fill="transparent" tabindex="0" role="slider" aria-label="飛船位置" aria-valuemin="${lo}" aria-valuemax="${hi}" aria-valuenow="${a}"/>`;
 return svg('0 0 1200 382',`${cloud(86,62,1.05)}${cloud(777,95,1.13)}${cloud(1118,60,.96)}
 ${floatU(116,346,.52,'#78dfac','#738eb4')}${floatU(1084,346,.52,'#b6df78','#ac749a',-1)}
 <path d="M127 187H1073" stroke="#243f68" stroke-width="11" stroke-linecap="round"/>
 <path d="M1091 187l-26-16v32Z" fill="#243f68"/>
 ${ticks}${flight}${motion}${pointer}${cab}
 ${tagU(151,250,lo,'#146759')}${tagU(1049,250,hi,'#74398b')}${grab}`,'skyU','相鄰兩個'+placesU[i]+'的倍數')
}
function conclusionU(){
 const {a,rounded}=wU;
 const text=answerU?rounded:'？';
 return `<span class="approxU">${a===rounded&&answerU?'＝':'≈'}</span>`+btn('answerU',text+icon(answerU?'eyeoff':'eye'),'btn resultU',0,'顯示或隱藏近似值')
}
function renderU(){
 const {a,i,lo,hi,mid,rounded}=wU;
 const show=state.challenge;
 const mov=(d,s)=>btn('moveU',s,'btn',d,s,a+d>limitU||a+d<0?'disabled':'');
 const actions=show?`<div class="row choiceU">${[lo,hi].map(v=>btn('chooseU',v,'btn '+(answerU&&v===rounded?'primary':'yellow'),v)).join('')}</div>`:
 `<div class="row movesU">${mov(-1,'− 1')}${btn('halfU','中點','btn')}${mov(1,'＋ 1')}
 ${btn('distanceU',imageLabel(distanceU?'eyeoff':'eye','距離'),'btn',0,'顯示距離',`aria-pressed="${distanceU}"`)}
 ${btn('randomU',icon('dice'),'round',0,'換數')}</div>`;
 const caption=show?`<b class="whichU">最接近的${placesU[i]}位</b>`:`<div class="row pickU"><span>取至</span>${segment('placeU',placesU.map(s=>s+'位'),i,'選擇數位')}</div>`;
 stage.innerHTML=`<section class="labU">${caption}
 <div class="row equationU">${readU()}${show?'':conclusionU()}</div>
 <div class="boardU">${skyU()}</div>${actions}</section>`
}
function revealU(){
 answerU=!answerU;renderU();
 if(answerU&&!reduce()){
  const {x,rounded,lo}=wU,to=rounded===lo?150:1050;
  const el=$('.craftU');el.setAttribute('transform',`translate(${x} 74)`);
  tween(680,t=>el.setAttribute('transform',`translate(${x+(to-x)*t} ${74-12*Math.sin(Math.PI*t)})`))
 }
}
function nearU(v){
 const {lo,hi,i}=wU;
 changeU(v,i,v>=lo&&v<=hi?lo:undefined);renderU()
}
function moveU(el,e){
 if(state.challenge)return;
 const parent=el.ownerSVGElement;
 const {i,lo,hi,unit,x}=wU;
 const orig=wU;
 const start=pointAt(parent,e).x;
 const gap=Math.abs(start-x)<89?start-x:0;
 function place(ev,end){
  const ratio=clamp((pointAt($('.skyU'),ev).x-gap-150)/900,0,1);
  const delta=Math.abs(.5-ratio)<.009 ? .5 : ratio;
  changeU(lo+Math.round(unit*delta),i,lo);
  if(end)renderU();
  else{
   $('.boardU').innerHTML=skyU();
   $('.equationU').innerHTML=readU()+conclusionU()
  }
 }
 return {move(ev){place(ev,false)},end(ev){place(ev,true)},cancel(){wU=orig;renderU()}}
}
function ruleU(w){
 if(w.left===w.right)return '在中點，按四捨五入向上取值。';
 if(w.a===w.rounded)return '原數已是整'+placesU[w.i]+'，數值不變。';
 return '右邊一位是 '+w.next+'，'+(w.next>=5?'向上進一。':'保留原位的數字。')
}
run({
 init(){
  drag('.laneU',moveU);
  stage.addEventListener('keydown',e=>{
   if(!e.target.classList.contains('laneU'))return;
   const {a,lo,hi,unit}=wU;
   const v={ArrowLeft:a-1,ArrowRight:a+1,ArrowUp:a+unit/10,ArrowDown:a-unit/10,Home:lo,End:hi}[e.key];
   if(v===undefined)return;
   e.preventDefault();nearU(v);$('.laneU').focus({preventScroll:true})
  })
 },
 newRound(l,c){taskU=c?fresh(()=>nextU(l),taskU):{i:1,a:123456789}},
 reset:resetU,draw:renderU,
 prompt:()=>`取近似值至${placesU[wU.i]}位，應選哪個數？`,
 action(k,n){
  if(state.challenge){
   if(k==='chooseU'&&!state.solved){
    const ok=n===wU.rounded;
    feedback(ok,ok?ruleU(wU):wU.left===wU.right?'兩邊一樣近，想一想四捨五入的約定。':'比較原數和兩端相差多少。');
    if(ok)revealU();
    else{distanceU=true;renderU()}
   }
   return
  }
  if(k==='answerU'){revealU();return}
  if(k==='editU'){integerPad('輸入原數',wU.a,0,limitU,n=>{changeU(n);renderU()});return}
  if(k==='moveU'){nearU(wU.a+n);return}
  if(k==='placeU')changeU(wU.a,n);
  if(k==='distanceU')distanceU=!distanceU;
  if(k==='randomU')changeU(fresh(()=>rand(wU.unit,Math.min(limitU-1,wU.unit*460)),wU.a));
  if(k==='halfU')changeU(wU.mid);
  renderU()
 },
 solution(){
  const {a,i,lo,hi,left,right,rounded}=wU;
  return `<div>${a} ${a===rounded?'＝':'≈'} ${rounded}</div><p>取至${placesU[i]}位。${ruleU(wU)}</p><p>與 ${lo} 相差 ${left}，與 ${hi} 相差 ${right}。</p>`
 }
})
