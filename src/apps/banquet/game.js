const sidesD=[[0,-1],[1,0],[0,1],[-1,0]],stylesD=['分開','一排','拼桌'];
const centreD=k=>({x:139+(k%7)*128,y:119+Math.floor(k/7)*128});
const cellD=(x,y)=>x<0||x>6||y<0||y>2?-1:y*7+x;
function layoutD(n,m){
 if(m===0)return [[10],[8,12],[8,10,12],[1,5,15,19],[1,5,10,15,19]][n-1].slice();
 if(m===1)return Array.from({length:n},(_,i)=>7+Math.floor((7-n)/2)+i);
 return [[10],[3,10],[2,3,9],[2,3,9,10],[2,3,4,9,10]][n-1].slice()
}
function spotsD(arr){
 const free=[],joints=[];
 arr.forEach(k=>{
  const {x,y}=centreD(k);
  sidesD.forEach(([h,v],i)=>{
   const near=cellD(k%7+h,Math.floor(k/7)+v);
   if(!arr.includes(near))free.push({x:x+85*h,y:y+85*v,code:k*4+i,i});
   else if(k<near)joints.push({x:x+64*h,y:y+64*v,i})
  })
 });return {free,joints}
}
const seatsD=a=>spotsD(a).free.length;
function moveD(a,k,p){
 if(p<0||p>20||a.includes(p)||!a.includes(k))return a.slice();
 return a.map(v=>v===k?p:v)
}
function orderD(l){
 const n=rand(l===2?3:2,5),m=rand(0,2);
 let arr=layoutD(n,m),example=arr.slice(),extra=-1;
 if(l===1){
  arr=layoutD(n-1,rand(1,2));
  const open=spotsD(arr).free.map(p=>{
   const k=Math.floor(p.code/4),[h,v]=sidesD[p.i];
   return cellD(k%7+h,Math.floor(k/7)+v)
  }).filter(k=>k>=0);
  extra=pick(open);example=arr.concat(extra)
 }
 if(l===2){
  arr=layoutD(n,0);
  example=layoutD(n,rand(1,2));
  if(n>=3&&rand(0,1))example=layoutD(n-1,1).concat(20)
 }
 const x=seatsD(example);
 const options=shuffled([x,...shuffled([x-1,x+1,x-2,x+2,4*n,seatsD(arr)].filter((j,i,b)=>j>=2&&j<=20&&j!==x&&b.indexOf(j)===i)).slice(0,2)]);
 return {arr,example,x,l,extra,options}
}
let taskD,planD,selectedD,occupiedD,showD,modeD,seamsD;
function startD(){
 planD=taskD.arr.slice();occupiedD=new Set();selectedD=-1;
 showD=false;modeD=state.challenge?-1:1;seamsD=false
}
const adjustD=()=>!state.challenge||taskD.l===2&&!state.solved;
function placeD(k){
 const {x,y}=centreD(k);
 const sel=k===selectedD;
 const style=adjustD()?`class="tableD drag" role="button" tabindex="0" aria-label="移動第 ${planD.indexOf(k)+1} 張桌子"`:'class="tableD"';
 return `<g ${style} data-table="${k}" transform="translate(${x} ${y})">
 ${sel?'<rect x="-68" y="-68" width="136" height="136" rx="16" fill="#ffde46" stroke="#a9447a" stroke-width="7"/>':''}
 ${picnicD(0,0,1,planD.indexOf(k))}</g>`
}
function tilesD(){
 return repeat(21,k=>{
  const {x,y}=centreD(k),hint=taskD.l===1&&k===taskD.extra&&!state.solved;
  return `<g class="spotD" data-cell="${k}" transform="translate(${x} ${y})">
  <rect x="-62" y="-62" width="124" height="124" rx="14" fill="${hint?'#fffcc1':selectedD>=0&&!planD.includes(k)?'#fff7d0':'#ffefcc'}" stroke="${hint?'#bd3764':'#e3b891'}" stroke-width="${hint?6:2.5}" stroke-dasharray="${hint?'10 6':'6 8'}"/>
  ${hint?'<path d="M-15 0H15M0-15V15" stroke="#a14469" stroke-width="12" stroke-linecap="round"/>':''}
  </g>`
 })
}
function seatsViewD(a,solution=false){
 const {free,joints}=spotsD(a),interactive=!solution&&(!state.challenge||taskD.l===0&&!state.solved);
 const lines=solution||seamsD?joints.map(({x,y,i})=>group(x,y,1,`<path d="M0-47V47" stroke="#7d3458" stroke-width="8" stroke-linecap="round"/>
 <circle r="18" stroke="#7d3458" fill="#fff5ee" stroke-width="4"/><path d="M-7-7L7 7M-7 7L7-7" stroke="#7d3458" stroke-width="5" stroke-linecap="round"/>`,(i-1)*90)).join(''):'';
 const seats=free.map(({x,y,i,code})=>{
  const used=!solution&&occupiedD.has(code);
  return `<g transform="translate(${x} ${y})" class="seatD ${used?'satD':''} ${interactive?'drag':''}" ${!interactive?'':`data-seat="${code}" role="button" tabindex="0" aria-label="${used?'離座':'入座'}"`}>
   ${used?cubD(0,0,.595,code%4):chairD(0,0,.89,90*i)}
   <circle r="22" fill="transparent"/>
  </g>`
 }).join('');
 return lines+seats
}
function sceneD(){
 const bg=`<defs><pattern id="clothD" width="74" height="74" patternUnits="userSpaceOnUse">
  <rect width="74" height="74" fill="#fff5e3"/>
  <path d="M0 18H74M18 0V74" stroke="#ffd19f" stroke-width="36" opacity=".48"/>
 </pattern></defs>
 <rect width="1046" height="494" rx="48" fill="url(#clothD)" stroke="#fffdf1" stroke-width="8"/>
 <path d="M41 259Q-10 165 60 126Q119 100 103 41M995 245Q1051 367 966 409" fill="none" stroke="#f3b573" stroke-width="6" stroke-dasharray="8 15" opacity=".52"/>
 ${sparkle(50,61,16,'#de8555')}${sparkle(997,79,17,'#d97f4e')}${sparkle(78,401,21,'#80bf88')}${sparkle(974,428,20,'#68b397')}`;
 return svg('0 0 1046 494',bg+tilesD()+`<g id="tablesD">${planD.map(placeD).join('')}</g>
 <g id="seatsD">${seatsViewD(planD)}</g>`,'roomD drag','移動方桌，每條露出的桌邊坐一隻小熊')
}
function numberD(){
 const n=seatsD(planD);
 const open=state.challenge?state.solved:showD;
 return `<span>可坐</span><b>${open?n:'?'}</b><span>人</span>`+(state.challenge?'':icon(open?'eyeoff':'eye',21))
}
function headerD(){
 const n=planD.length,c=state.challenge;
 const head=c?taskD.l===2?`<div class="targetD">剛好坐 <b>${taskD.x}</b> 人</div>`:
  taskD.l===1&&!state.solved?'<div class="targetD">在 ＋ 位多放一桌</div>':`<div class="targetD">${numberD()}</div>`:
  `<div class="row countD">${stepper('sizeD',n,1,5,'方桌數目')} 張方桌</div>
   ${segment('layoutD',stylesD,modeD,'桌子排法')}
   ${btn('showD',numberD(),'btn targetD')}`;
 return `<div class="row headD">${head}</div>`
}
function footD(){
 if(state.challenge){
  if(taskD.l===2)return `<div class="row footD">${btn('checkD',imageLabel('check','試坐'),'btn primary')}</div>`;
  return `<div class="row footD">${taskD.options.map(j=>btn('pickD',j+' 人','btn '+(state.solved&&j===taskD.x?'primary':''),j)).join('')}</div>`
 }
 const full=occupiedD.size===seatsD(planD);
 return `<div class="row footD">
 ${btn('seamsD','看接邊','btn','','',`aria-pressed="${seamsD}"`)}
 ${btn('sitD',full?'離座':'入座','btn yellow')}
 <span class="satCountD">已坐 <b>${occupiedD.size}</b> 人</span></div>`
}
function drawD(){
 stage.innerHTML=`<div class="picnicD">${headerD()}${sceneD()}${footD()}</div>`
}
function rearrangeD(arr,m){
 const old=planD.slice(),set=new Set(occupiedD),full=set.size===seatsD(planD);
 const free=spotsD(arr).free;
 occupiedD=new Set(free.filter(p=>full||set.has(p.code)).map(p=>p.code));
 modeD=m;planD=arr;selectedD=-1;
 if(state.challenge&&!state.solved)clearResult();
 drawD();
 if(!reduce()){
  $$('.tableD').forEach((el,i)=>{
   const to=centreD(arr[i]),from=centreD(old[i]??arr[i]);
   if(old[i]===arr[i])return;
   el.animate([{transform:`translate(${from.x}px,${from.y}px) scale(${i>=old.length?.2:1})`},{transform:`translate(${to.x}px,${to.y}px)`}],{duration:380,easing:'ease-out'})
  });
  $('#seatsD').animate([{opacity:0},{opacity:1}],{duration:265,delay:220,fill:'backwards'})
 }
}
function fitD(k,p){
 if(p===-1||k===p||planD.includes(p)){selectedD=-1;drawD();return}
 rearrangeD(moveD(planD,k,p),-1)
}
function sitD(key){
 if(state.challenge&&(taskD.l!==0||state.solved))return;
 if(occupiedD.has(key))occupiedD.delete(key);else occupiedD.add(key);
 $('#seatsD').innerHTML=seatsViewD(planD);
 $('.footD').outerHTML=footD();
 if(occupiedD.has(key)&&!reduce())$('[data-seat="'+key+'"]').animate([{opacity:.2},{opacity:1}],{duration:170})
}
function gripD(svg,e){
 const el=e.target.closest('[data-table]'),seat=e.target.closest('[data-seat]');
 const p=pointAt(svg,e),k=el?+el.dataset.table:-1;
 const over=ev=>{
  const v=pointAt(svg,ev);
  return cellD(Math.round((v.x-139)/128),Math.round((v.y-119)/128))
 };
 let held=false;
 function move(ev){
  if(!el||!adjustD())return;
  const u=pointAt(svg,ev);
  if(!held&&Math.hypot(u.x-p.x,u.y-p.y)<8)return;
  held=true;$('#tablesD').append(el);
  const xy=centreD(k);el.setAttribute('transform',`translate(${clamp(xy.x+u.x-p.x,67,979)} ${clamp(xy.y+u.y-p.y,67,427)})`);
  $('#seatsD').style.opacity=.28;
  $$('.landingD').forEach(g=>g.classList.remove('landingD'));
  const to=over(ev);if(to>=0&&!planD.includes(to))$('[data-cell="'+to+'"]').classList.add('landingD')
 }
 return {move,end(ev){
  if(held){fitD(k,over(ev));return}
  if(seat&&selectedD<0){sitD(+seat.dataset.seat);return}
  if(!adjustD())return;
  if(el){selectedD=selectedD===k?-1:k;drawD()}
  else if(selectedD!==-1)fitD(selectedD,over(ev))
 },cancel:drawD}
}
function keyD(e){
 const el=e.target.closest('[data-table]'),seat=e.target.closest('[data-seat]');
 if(seat&&['Enter',' '].includes(e.key)){
  e.preventDefault();sitD(+seat.dataset.seat);$('[data-seat="'+seat.dataset.seat+'"]')?.focus({preventScroll:true});return
 }
 if(!el||!adjustD())return;
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(!delta)return;
 e.preventDefault();
 const k=+el.dataset.table,pos=planD.indexOf(k);
 fitD(k,cellD(k%7+delta[0],Math.floor(k/7)+delta[1]));
 $$('[data-table]')[pos].focus({preventScroll:true})
}
function checkD(n){
 const q=taskD,actual=seatsD(planD),ok=q.l===2?actual===q.x:n===q.x;
 if(!ok){
  if(q.l===2){
   const more=actual>q.x;
   feedback(false,more?'座位太多，試把桌子拼近些。':'座位不夠，試把桌子分開些。')
  }else feedback(false,q.l===1?'多放一桌，緊貼的兩邊都不能坐。':'每張椅子只數一次，可逐張點。');
  return
 }
 feedback(true,'一共有 '+q.x+' 個座位。');
 seatsAllD(q.l===1?q.example:planD)
}
function seatsAllD(arr){
 seamsD=true;occupiedD=new Set(spotsD(planD).free.map(p=>p.code));rearrangeD(arr,-1)
}
run({
 init(){drag('.roomD',gripD);stage.addEventListener('keydown',keyD)},
 newRound(l,c){
  taskD=c?fresh(()=>orderD(l),taskD):{l:-1,arr:layoutD(4,1)}
 },
 reset:startD,draw:drawD,
 prompt:()=>['每張椅子坐一人，一共能坐多少人？','多放一桌後，可坐多少人？','移動桌子，每條露出的桌邊坐一人。'][taskD.l],
 action(k,n){
  if(state.challenge){
   if(!state.solved&&['pickD','checkD'].includes(k))checkD(n);
   return
  }
  const count=planD.length;
  switch(k){
   case 'sizeD':{
    if(modeD!==-1)rearrangeD(layoutD(count+n,modeD),modeD);
    else{
     const next=planD.slice();
     if(n<0)next.pop();else next.push([10,9,11,3,17,8].find(x=>!next.includes(x)));
     rearrangeD(next,-1)
    }
    return
   }
   case 'layoutD':return rearrangeD(layoutD(count,n),n);
   case 'seamsD':seamsD=!seamsD;break;
   case 'showD':showD=!showD;break;
   case 'sitD':occupiedD=occupiedD.size===seatsD(planD)?new Set():new Set(spotsD(planD).free.map(p=>p.code));break;
   default:return
  }
  selectedD=-1;drawD();
  if(k==='sitD'&&!reduce())$$('.satD').forEach((el,i)=>el.animate([{opacity:0},{opacity:1}],{duration:155,delay:i*98,fill:'backwards'}))
 },
 solution(){
  const a=taskD.example,model=a.map((k,i)=>{const p=centreD(k);return `<g data-example="${k}">${picnicD(p.x,p.y,1,i)}</g>`}).join('');
  return svg('0 0 1046 494',model+seatsViewD(a,true),'exampleD','其中一個排法')+
   `<div class="math">${taskD.x} 個座位</div><p>兩桌貼在一起的邊不放椅子。</p>`
 }
})
