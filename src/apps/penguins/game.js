const pairNamesG=['雙數','單數'];
const symbolsG=n=>pairNamesG[n%2];
function problemG(l){
 const n=l===0?rand(0,20):l===1?rand(1,18):rand(21,100),add=l===1?rand(1,2):0;
 return {n,add,l,answer:(n+add)%2}
}
// Each full row in the place-value view contains only complete pairs.
function flowG(n,tens){
 const groups=Math.ceil(n/2),units=Math.ceil(n/10);
 if(!groups)return {a:[],pads:[],bands:[],s:1};
 let across,down,width,height,per,stepX,stepY;
 if(tens){
  across=units<=4?1:2;down=Math.ceil(units/across);
  width=Math.min(1128/across,420/down*9.5);height=Math.min(420/down,157);
  per=5;stepX=width/5;stepY=height
 }else{
  across=1;per=groups<=5?groups:groups<=10?5:groups<=24?Math.ceil(groups/3):10;
  down=Math.ceil(groups/per);stepX=Math.min(306,1140/per);
  stepY=Math.min(182,408/down);width=stepX*per;height=stepY
 }
 const a=[],pads=[],bands=[],s=Math.min((stepX-(tens?16:8))/221,(stepY-(tens?15:8))/119,1.38);
 const pos=i=>[600-width*across/2+i%across*width,222-height*down/2+(Math.floor(i/across)+.5)*height];
 if(tens)for(let j=0;j<units;j++){
  const [x,y]=pos(j);
  bands.push({x:x+5,y:y-height/2+3,w:width-10,h:height-6,full:(j+1)*10<=n})
 }
 for(let i=0;i<groups;i++){
  const [u,y]=pos(Math.floor(i/per)),x=u+(i%per+.5)*stepX,solo=i*2+1===n;
  pads.push({x,y,solo});
  a.push({x:x-51*s,y,s});if(!solo)a.push({x:x+51*s,y,s})
 }
 return {a,pads,bands,s}
}
function cutG(people,i){
 const shift=people.slice();shift.splice(2*i,2);return shift
}
function traceG(q,n){return q[q.length-1]===n?q:[...q.slice(-6),n]}
let roundG,peopleG,trackG,tensG,revealG,serialG;
const totalG=()=>peopleG.length;
function fillG(n){
 peopleG=Array.from({length:n},(_,i)=>i);serialG=n;trackG=[n]
}
function resetG(){
 fillG(roundG.n);tensG=roundG.l===2;revealG=false
}
function digitG(n){
 const a=String(n);
 return tensG?`${a.slice(0,-1)}<em>${a.slice(-1)}</em>`:a
}
function rinkG(){
 const n=totalG(),{s,a,pads,bands}=flowG(n,tensG);
 const png=`<defs>${repeat(4,i=>`<g id="glideG${i}">${skaterP(0,0,1,i)}</g>`)}</defs>`;
 const ice=`<rect x="0" y="6" rx="73" width="1200" height="438" fill="#268dbe" opacity=".45"/>
 <rect x="0" y="-1" rx="73" width="1200" height="431" fill="#ccf4ff" stroke="#eaffff" stroke-width="9"/>
 <path d="M67 364Q-12 255 201 213T230 55M972 384Q1184 309 1006 168T1131 52" fill="none" stroke="#f5fdff" stroke-width="8" opacity=".58"/>
 ${sparkle(61,175,16)}${sparkle(472,386,18)}${sparkle(1161,173,15)}${sparkle(726,58,18)}`;
 const band=bands.map(b=>`<rect class="bandG ${b.full?'tenG':'onesG'}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="22" fill="${b.full?'#92d1ed':'#ffe390'}" stroke="${b.full?'#4597c1':'#ce7919'}" stroke-width="3.5" ${b.full?'':'stroke-dasharray="11 6"'}/>`).join('');
 const slots=pads.map(({x,y,solo},i)=>{
  const click=state.challenge?'':`tabindex="0" role="button" aria-label="滑走第 ${i+1} ${solo?'組落單的企鵝':'對企鵝'}"`;
  return `<g class="padG ${solo?'loneG':''} drag" data-ice="${i}" transform="translate(${x} ${y}) scale(${s})" ${click}>
   <rect x="-111" y="-55" width="222" height="114" rx="54" fill="${solo?'#ffdeb3':'#fbffff'}" stroke="${solo?'#d76928':'#84c8dc'}" stroke-width="5"/>
   ${solo?'<ellipse cx="50" cy="7" rx="35" ry="41" fill="none" stroke="#cb6b33" stroke-width="5.5" stroke-dasharray="10 6"/>':''}
  </g>`
 }).join('');
 const birds=peopleG.map((v,i)=>`<use class="birdG" href="#glideG${v%4}" data-who="${v}" transform="translate(${a[i].x} ${a[i].y}) scale(${a[i].s})"/>`).join('');
 let message='';
 if(n===0)message=`<text x="600" y="275" font-size="208" text-anchor="middle" style="fill:#4285a8">0</text><text x="600" y="355" font-size="43" text-anchor="middle">沒有企鵝</text>`;
 return svg('0 -12 1200 465',png+ice+band+slots+birds+message,'rinkG',n+' 隻企鵝')
}
function arcticG(){
 return svg('0 0 1200 150',snowLandP(1200)+cloud(301,52,1.1)+cloud(860,31,.88),'backG').replace('class="backG"','class="backG" preserveAspectRatio="none"')
}
function drawG(){
 const n=totalG(),c=state.challenge,l=roundG.l;
 const top=c?`<div class="row quizG"><span class="qtyG">${digitG(n)} 隻</span>${l===1&&!state.solved?`<span>再來 ${roundG.add===1?'一隻':'一對'}</span>`:''}</div>`:
 `<div class="headG">
 ${segment('viewG',['兩兩配對','看個位'],+tensG,'排列方法')}
 ${btn('editG',`<span>${digitG(n)} 隻</span> ${icon('pencil',23)}`,'qtyG','','更改企鵝數量')}
 ${btn('showG',`${revealG?symbolsG(n):'單數？雙數？'} ${icon(revealG?'eyeoff':'eye',24)}`,'btn revealG '+(revealG?'primary':''),'','單數或雙數',`aria-pressed="${revealG}"`)}
 </div>`;
 const history=`<div class="row pathG">${trackG.map((v,i)=>btn('pastG',digitG(v),'hopG',i,'回到 '+v+' 隻',i===trackG.length-1?'aria-current="true"':'')).join(icon('forward',22))}</div>`;
 const controls=`<div class="row bottomG">
 ${['走一對','走一隻','來一隻','來一對'].map((label,i)=>{
  const d=[-2,-1,1,2][i];
  return btn('shiftG',icon(d<0?'minus':'plus',25)+label,'btn '+(d<0?'yellow':'primary'),d,'',n+d<0||n+d>100?'disabled':'')
 }).join('')}
 </div>`;
 const choose=`<div class="row bottomG">${pairNamesG.map((x,i)=>btn('chooseG',x,'btn '+(state.solved&&roundG.answer===i?'primary':''),i)).join('')}</div>`;
 stage.innerHTML=arcticG()+`<div class="bayG">${top}${rinkG()}${c?choose:history+controls}</div>`
}
function moveG(before,oldView){
 const old=flowG(before.length,oldView).a,next=flowG(totalG(),tensG).a;
 stopAnimation();drawG();
 if(reduce())return;
 const map=new Map(before.map((key,i)=>[key,old[i]])),rink=$('.rinkG');
 const birds=$$('.birdG').map((el,i)=>{
  const to=next[i],from=map.get(peopleG[i])||{x:1240,y:350,s:.18};
  return {el,from,to}
 });
 const lost=before.filter(k=>!peopleG.includes(k));
 if(lost.length<=2)for(const key of lost){
  const el=document.createElementNS('http://www.w3.org/2000/svg','use');
  el.setAttribute('href','#glideG'+key%4);el.classList.add('awayG');rink.append(el);
  const from=map.get(key);birds.push({el,from,to:{x:from.x+147,y:447,s:.13},bye:true})
 }
 function glide(p){
  for(const {el,from:u,to:v,bye} of birds){
   const x=u.x+(v.x-u.x)*p,y=u.y+(v.y-u.y)*p;
   el.setAttribute('transform',`translate(${x} ${y}) scale(${u.s+(v.s-u.s)*p})`);
   if(bye)el.setAttribute('opacity',1-p)
  }
 }
 glide(0);
 tween(510,glide,()=>$$('.awayG').forEach(x=>x.remove()))
}
function changeG(d,i){
 const original=peopleG.slice();
 if(i!==undefined)peopleG=cutG(peopleG,i);
 else if(totalG()+d<0||totalG()+d>100)return;
 else if(d===-2)peopleG=cutG(peopleG,Math.floor(totalG()/2)-1);
 else if(d===-1)peopleG.pop();
 else for(let j=0;j<d;j++)peopleG.push(serialG++);
 trackG=traceG(trackG,totalG());moveG(original,tensG)
}
function reasonG(n){
 return n===0?'0 隻，沒有一隻落單。':n%2?'有一隻落單，是單數。':'每隻都有伴，是雙數。'
}
function takeG(el){
 if(!state.challenge)changeG(0,+el.dataset.ice)
}
run({
 init(){
  drag('[data-ice]',el=>state.challenge?null:{end(){takeG(el)}});
  stage.addEventListener('keydown',e=>{
   if(e.target.hasAttribute('data-ice')&&['Enter',' '].includes(e.key)){
    e.preventDefault();const id=+e.target.dataset.ice;takeG(e.target);
    ($$('[data-ice]')[id]||$('[data-act=editG]'))?.focus({preventScroll:true})
   }
  })
 },
 newRound(l,c){roundG=c?fresh(()=>problemG(l),roundG):{l:-1,n:8}},
 reset:resetG,draw:drawG,
 prompt:()=>roundG.l===1?'滑進來後，總數是單數還是雙數？':roundG.l===2?'每十隻都成對。看一看個位。':'兩隻一對，有沒有企鵝落單？',
 action(k,n){
  const count=totalG(),before=peopleG.slice();
  if(state.challenge){
   const q=roundG;
   if(k!=='chooseG'||state.solved)return;
   const ok=n===q.answer,x=q.n+q.add;
   feedback(ok,ok?(x===0?'0 是雙數，沒有一隻落單。':reasonG(x)):
    q.l===1?q.add===1?'多一隻後，原來的配對會怎樣？':'多一對，會多了一隻落單嗎？':
    q.n%2?'找一找末尾空着的位置。':'看看有沒有一隻落單。');
   if(ok){if(q.add)changeG(q.add);else drawG()}
   return
  }
  switch(k){
   case 'editG':integerPad('企鵝數量',count,0,100,v=>{stopAnimation();fillG(v);drawG()});break;
   case 'showG':revealG=!revealG;stopAnimation();drawG();break;
   case 'viewG':{const old=tensG;tensG=!!n;moveG(before,old);break}
   case 'pastG':{
    const back=trackG.slice(0,n+1);fillG(trackG[n]);trackG=back;stopAnimation();drawG();break
   }
   case 'shiftG':changeG(n);break
  }
 },
 solution(){
  const q=roundG,x=q.n+q.add;
  return `<div class="math">${x} 是${symbolsG(x)}</div><p>${q.l===2?'每十隻都有伴，個位是 '+x%10+'。':''}${reasonG(x)}</p>`
 }
})
