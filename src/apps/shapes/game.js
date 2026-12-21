const labelsP=['三角形','四邊形','五邊形','六邊形','圓形','未圍好'];
const stylesP=[['#176cb0','#8edbff'],['#7438b6','#d9adff'],['#007b62','#7ee8bf'],['#b33d63','#ffadc1'],['#b04916','#ffd478']];
const samplesP=[
 [[[-3,2],[0,-3],[3,2]],[[-3,-2],[3,-2],[2,3]],[[-1,3],[0,-3],[3,1]],[[-3,-3],[-3,2],[2,2]]],
 [[[-2,-2],[2,-2],[2,2],[-2,2]],[[-3,-2],[3,-2],[2,2],[-1,2]],[[-3,-3],[2,0],[-3,3],[-1,0]],[[0,-3],[2,0],[0,3],[-2,0]]],
 [[[-3,-1],[0,-3],[3,-1],[2,3],[-2,3]],[[-3,-2],[1,-2],[3,0],[1,2],[-3,2]],[[-3,-2],[0,0],[3,-2],[3,3],[-3,3]],[[-3,-3],[3,-3],[3,1],[0,3],[-3,0]]],
 [[[-3,0],[-2,-3],[2,-3],[3,0],[2,3],[-2,3]],[[-3,-3],[0,-3],[0,0],[3,0],[3,3],[-3,3]],[[-3,0],[-1,-2],[3,-2],[1,0],[3,2],[-1,2]],[[-3,-2],[0,-3],[3,-1],[3,2],[0,3],[-3,2]]],
 [[[3,0]],[[2,0]],[[1,0]]]
];
let problemP,kindP,variantP,ptsP,openP,numbersP,revealP,spinningP;
const posP=x=>278+x*71;
const snapP=x=>clamp(Math.round((x-278)/71),-3,3);
const rotateP=([x,y])=>[-y,x],flipP=([x,y])=>[-x,y];
const detP=([x,y],[u,v],[s,t])=>(u-x)*(t-y)-(v-y)*(s-x);
const pointP=([x,y],[u,v])=>(x-u)**2+(y-v)**2;
function hitP(a,b,c,d){
 const o=detP(a,b,c),p=detP(a,b,d),q=detP(c,d,a),r=detP(c,d,b);
 if(o*p>0||q*r>0)return false;
 return [0,1].every(j=>Math.max(a[j],b[j])>=Math.min(c[j],d[j])&&Math.max(c[j],d[j])>=Math.min(a[j],b[j]))
}
function nearP(a,b,c){
 const w=pointP(a,b);
 if(!w)return true;
 const t=clamp(((c[0]-a[0])*(b[0]-a[0])+(c[1]-a[1])*(b[1]-a[1]))/w,0,1);
 return pointP([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])],c)<.76
}
function legalP(v){
 const n=v.length;
 if(n<3||n>6||v.some(p=>p.some(x=>!Number.isInteger(x)||Math.abs(x)>3)))return false;
 for(let i=0;i<n;i++){
  const j=(i+1)%n,a=v[i],b=v[j];
  if(pointP(a,b)<2||!detP(a,b,v[(i+2)%n]))return false;
  for(let k=0;k<n;k++){
   if(k===i||k===j)continue;
   if(nearP(a,b,v[k]))return false;
   if((k+1)%n!==i&&hitP(a,b,v[k],v[(k+1)%n]))return false
  }
 }
 return true
}
function taskP(l){
 const kind=rand(0,4),variant=l===0?0:rand(1,samplesP[kind].length-1);
 const turn=rand(0,3),mirror=rand(0,1);
 let points=samplesP[kind][variant];
 if(kind!==4){
  for(let j=0;j<turn;j++)points=points.map(rotateP);
  if(mirror)points=points.map(flipP)
 }
 return {kind,variant,points,open:l===2&&rand(0,1)===1}
}
function restoreP(kind,variant,points=samplesP[kind][variant],open=false){
 kindP=kind;variantP=variant;ptsP=points.map(a=>a.slice());openP=open;
 numbersP=[];revealP=false;spinningP=false
}
const answerP=()=>openP?5:kindP;
const sidesP=()=>kindP===4?0:ptsP.length-Number(openP);
const vertexP=([x,y])=>[posP(x),posP(y)];
function makeP(i,p){
 if(kindP===4)return [[clamp(p[0],1,3),0]];
 const v=ptsP.map((a,j)=>i===j?p:a);
 return legalP(v)?v:null
}
function numberP(i){
 if(spinningP||i<0||i>=sidesP())return;
 if(numbersP.includes(i))numbersP=numbersP.filter(j=>j!==i);
 else numbersP.push(i);
 paintP()
}
function tagP(k){
 const [ink,fill]=stylesP[k%5],ps=samplesP[k%5][0].map(([x,y])=>[32+7.4*x,32+7.4*y]);
 return svg('0 0 64 64',k===4?`<circle cx="32" cy="32" r="23" fill="${fill}" stroke="${ink}" stroke-width="4.6"/>`:
 `<path d="M${ps.join('L')}${k===5?'':'Z'}" fill="${k===5?'none':fill}" stroke-width="4.6" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round"/>`,'previewP')
}
function edgesP(){
 const points=ptsP.map(vertexP);
 const [ink,fill]=stylesP[state.challenge&&!state.solved?2:kindP];
 if(kindP===4){
  const r=ptsP[0][0]*71;
  return `<path class="circleP" d="M${278+r} 278A${r} ${r} 0 1 1 278 ${278-r}${openP?'':`A${r} ${r} 0 0 1 ${278+r} 278Z`}" fill="${openP?'none':fill}" fill-opacity=".77" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>`
 }
 const line=repeat(sidesP(),i=>{
  const n=numbersP.indexOf(i)+1,d=`M${points[i]}L${points[(i+1)%points.length]}`;
  return `<g class="edgeP drag" tabindex="0" data-edge="${i}" role="button" aria-label="標記第 ${i+1} 條直邊">
   <path d="${d}" stroke="${n?'#e45238':ink}" stroke-width="12" stroke-linecap="round"/>
   <path d="${d}" stroke="#fff" opacity=".39" stroke-width="3"/>
   <path d="${d}" stroke="transparent" stroke-width="50"/></g>`
 });
 const tags=numbersP.map((i,k)=>{
  const a=points[i],b=points[(i+1)%points.length];
  return group((a[0]+b[0])/2,(a[1]+b[1])/2,1,`<circle r="23" fill="#ffe395" stroke="#a74129" stroke-width="3"/>
  <text y="11" text-anchor="middle" font-size="31" style="fill:#9d2e18">${k+1}</text>`)
 }).join('');
 return `${openP?'':`<polygon points="${points.join(' ')}" fill="${fill}" opacity=".79"/>`}${line}<g class="tagsP" pointer-events="none">${tags}</g>`
}
function pinsP(){
 return state.challenge?'':ptsP.map((p,i)=>{
  const [x,y]=vertexP(p);
  return `<g class="gripP drag" data-pin="${i}" tabindex="0" role="button" aria-label="${kindP===4?'拖動調整半徑':'移動釘子 '+(i+1)}" transform="translate(${x} ${y})">
  <circle r="29" fill="transparent"/>${knobP(0,0,1.13)}</g>`
 }).join('')
}
function paintP(){
 $('#edgeLayerP').innerHTML=edgesP();
 $('#gripsP').innerHTML=pinsP();
 $('#totalP').textContent=kindP===4?'沒有直邊':numbersP.length===0?'數直邊':numbersP.length+' 條直邊';
 if(kindP!==4)$('#totalP').closest('button').setAttribute('aria-pressed',String(numbersP.length===sidesP()));
}
function drawP(){
 const quiz=state.challenge,known=quiz?state.solved:revealP;
 const n=quiz&&state.level===2?6:5;
 const palette=repeat(n,i=>btn('pickP',tagP(i)+(quiz?`<span>${labelsP[i]}</span>`:''),'pieceP',i,labelsP[i],!quiz||state.solved?`aria-pressed="${i===(quiz?answerP():kindP)}"`:''));
 const field=svg('0 0 556 556',`<rect x="9" y="9" width="538" height="538" rx="36" fill="#f6c576" stroke="#bd763d" stroke-width="7"/>
 <rect x="25" y="25" width="506" height="506" rx="25" fill="#fffae0" stroke="#d8934d" stroke-width="4"/>
 ${repeat(49,i=>group(posP(i%7-3),posP(Math.floor(i/7)-3),1,`<circle r="7" cy="2" fill="#d09a60"/><circle r="7" fill="#eccb92"/><circle r="4" fill="#ac774a"/>`))}
 <g id="movingP"><g id="edgeLayerP"></g><g id="gripsP"></g></g>`,'geoP','平面圖形釘板');
 const t=kindP===4?'<div id="totalP" class="amountP"></div>':btn('markP','<span id="totalP"></span>','btn yellow amountP',0,'顯示或清除所有直邊編號');
 const tools=`<div class="pairP">${btn('turnP',imageLabel('rotate','轉動'),'btn',0,'轉動四分一圈',kindP===4?'disabled':'')}${btn('mirrorP',imageLabel('swap','翻轉'),'btn',0,'左右翻轉',kindP===4?'disabled':'')}</div>`;
 const name=known?labelsP[answerP()]:'？';
 const control=quiz?`<strong class="nameP">${name}</strong>`:btn('revealP',name+icon(revealP?'eyeoff':'eye',24),'btn nameP',0,'揭開或隱藏圖形名稱');
 stage.innerHTML=`<div class="rackP">
 <div class="paletteP">${palette}</div>
 <div class="plateP">${field}</div>
 <div class="adjustP">${svg('0 0 205 110',sparkle(27,50,12,'#fff')+snailP(97,58,1.1)+sparkle(183,25,15,'#f5b43d'),'friendP')}
 ${control}${t}${tools}${quiz?'':`<div class="pairP">${btn('openP',openP?'圍好':'開口','btn primary')}${btn('sampleP',imageLabel('dice','換款'),'btn primary')}</div>`}
 </div></div>`;
 paintP()
}
function swingP(mirror){
 if(kindP===4||spinningP)return;
 spinningP=true;
 const part=$('#movingP');
 tween(420,t=>part.setAttribute('transform',`translate(278 278) ${mirror?`scale(${1-2*t} 1)`:`rotate(${t*90})`} translate(-278 -278)`),()=>{
  ptsP=ptsP.map(mirror?flipP:rotateP);spinningP=false;
  part.removeAttribute('transform');paintP()
 })
}
run({
 init(){
  drag('.gripP',(el,e)=>{
   if(state.challenge||spinningP)return;
   const i=+el.dataset.pin,orig=ptsP.map(p=>p.slice());
   const point=ev=>pointAt($('.geoP'),ev);
   const start=point(e),[u,v]=vertexP(ptsP[i]);
   function read(ev){
    const a=point(ev),x=snapP(u+a.x-start.x),y=snapP(v+a.y-start.y);
    return makeP(i,[x,y])
   }
   return {
    move(ev){
     const next=read(ev);
     if(!next)return;
     if(next[i][0]===ptsP[i][0]&&next[i][1]===ptsP[i][1])return;
     ptsP=next;paintP()
    },
    end(ev){
     const next=read(ev);
     ptsP=next||orig;paintP();
     if(!next)toast('試試另一粒釘，讓每個角都清楚可見。')
    },
    cancel(){ptsP=orig;paintP()}
   }
  });
  drag('.edgeP',(el,e)=>{
   const i=+el.dataset.edge;
   return {end(ev){if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<18)numberP(i)}}
  });
  stage.addEventListener('keydown',e=>{
   const el=e.target;
   if(el.matches('.edgeP')&&['Enter',' '].includes(e.key)){
    e.preventDefault();numberP(+el.dataset.edge);$(`[data-edge="${el.dataset.edge}"]`)?.focus({preventScroll:true});return
   }
   if(spinningP||!el.matches('.gripP'))return;
   const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];if(!d)return;
   e.preventDefault();
   const i=+el.dataset.pin,p=ptsP[i].map((x,j)=>x+d[j]),next=makeP(i,p);
   if(!next)return;
   ptsP=next;paintP();$(`[data-pin="${i}"]`).focus({preventScroll:true})
  })
 },
 newRound(l,c){problemP=c?fresh(()=>taskP(l),problemP):{kind:0,variant:0}},
 reset(){const {kind,variant,points,open}=problemP;restoreP(kind,variant,points,open)},
 draw:drawP,
 prompt:()=>state.level===2?'圍好了嗎？選一選。':'這是甚麼圖形？',
 action(k,n){
  if(spinningP)return;
  if(k==='turnP'||k==='mirrorP'){swingP(k==='mirrorP');return}
  if(k==='markP'){numbersP=numbersP.length===sidesP()?[]:Array.from({length:sidesP()},(_,i)=>i);paintP();return}
  if(k==='pickP'&&state.challenge){
   if(state.solved)return;
   const ok=n===answerP();
   feedback(ok,ok?openP?'線沒有回到起點，還有缺口。':labelsP[kindP]+(kindP===4?'沒有直邊。':`有 ${sidesP()} 條直邊。`):state.level===2?'先找缺口，再看看有多少條直邊。':'方向會變，直邊的數目不變。');
   if(ok){numbersP=Array.from({length:sidesP()},(_,i)=>i);drawP()}
   return
  }
  if(state.challenge)return;
  if(k==='pickP')restoreP(n,0);
  if(k==='openP'){openP=!openP;numbersP=[]}
  if(k==='sampleP')restoreP(kindP,(variantP+1)%samplesP[kindP].length);
  if(k==='revealP')revealP=!revealP;
  drawAgain()
 },
 solution(){
  return openP?'<div>未圍好</div><p>沿着線走，兩個末端之間還有空隙。</p>':kindP===4?'<div>圓形</div><p>圓形由曲線圍成，沒有直邊。</p>':`<div>${labelsP[kindP]}</div><p>${sidesP()} 條直邊首尾相連，圍成一個${labelsP[kindP]}。</p>`
 }
})
