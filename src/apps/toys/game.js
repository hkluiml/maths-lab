const namesY=['角柱','圓柱','角錐','圓錐','球'],TauY=Math.PI*2;
const liesY=i=>i===1||i===3;
const runY=(i,side)=>i===4||liesY(i)&&side;
const stableY=(i,side)=>i===0||i===1&&!side;
const RY=74,coneLY=242,coneSY=RY/coneLY,coneCY=Math.sqrt(1-coneSY**2);
const depthY=v=>.866025403784*v[1]+.5*v[2];
const floorY=v=>[+v[0].toFixed(2),+(.5*v[1]-.866025403784*v[2]).toFixed(2)];
const vectorY=(a,b,r=1)=>a.map((u,i)=>u+b[i]*r);
const upY=[0,0,1],forwardY=[Math.sqrt(1-.26**2),.26,0],acrossY=[-.26,forwardY[0],0];
const pointY=(c,v,r,u,s)=>vectorY(vectorY(c,v,r),u,s);
const angleY=(c,u,v,a,r)=>pointY(c,u,r*Math.cos(a),v,r*Math.sin(a));
function pathY(p,color,line,w=3.4){
 const pts=p.map(v=>floorY(v).join(',')).join(' ');
 return `<polygon points="${pts}" fill="${color}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round"/>`
}
function prismY(x,z,h,w,size,kind,small=false){
 const angle=.48,d=[Math.cos(angle),Math.sin(angle),0],a=[-d[1],d[0],0],c=[x,z,h];
 const ring=o=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([m,n])=>pointY(vectorY(c,upY,o),d,w*m,a,w*n));
 const base=ring(0),top=ring(size),apex=vectorY(c,upY,size);
 const [light,deep,ink]=small?['#ffe770','#f79b4a','#864135']:toyColorsY[kind];
 return [0,3].map((j,i)=>{
  const k=(j+1)%4;
  return pathY([base[j],base[k],...(kind===2?[apex]:[top[k],top[j]])],i?deep:light,ink,4)
 }).join('')+(kind===2?'':pathY(top,small?'#fff9be':'#b9ffe8',ink,4))
}
function straightY(t){
 const s=734*t;
 return {center:[550+(s-367)*forwardY[0],(s-367)*forwardY[1],RY],turn:-s/RY}
}
function coneY(t,stack=false){
 const angle=stack?0:Math.PI*(1-t);
 const dir=[Math.cos(angle),Math.sin(angle),0],tangent=[-dir[1],dir[0],0];
 const tip=stack?[411,0,0]:[550,-106,0];
 const axis=vectorY(dir.map(v=>v*coneCY),upY,coneSY);
 const radial=vectorY(dir.map(v=>v*coneSY),upY,-coneCY);
 const base=vectorY(tip,axis,coneLY*coneCY);
 const contact=vectorY(tip,dir,coneLY);
 // Arc length of the contact circle equals the distance unrolled on the rim.
 return {tip,base,axis,radial,tangent,contact,turn:-(angle-Math.PI)/coneSY}
}
function ringY(c,u,v,spin,r=RY){
 return Array.from({length:64},(_,i)=>angleY(c,u,v,spin+i*TauY/64,r))
}
function surfaceY(kind,side,t,stack){
 const curved=kind===3;
 let base,end,u,v,spin=0;
 if(side&&curved){
  const con=coneY(t,stack);
  base=con.base;end=con.tip;u=con.radial;v=con.tangent;spin=con.turn
 }else if(side){
  const {center,turn}=straightY(stack ? .5 : t);
  base=vectorY(center,acrossY,86);end=vectorY(center,acrossY,-86);
  u=forwardY;v=upY;spin=turn
 }else{
  base=[stack?550:286,0,0];end=[base[0],0,curved?184:158];u=[1,0,0];v=[0,1,0]
 }
 return {base,end,u,v,spin}
}
function surfaceArtY(kind,side,t,stack){
 const {base,end,u,v,spin}=surfaceY(kind,side,t,stack);
 const cone=kind===3;
 const [light,deep,ink]=toyColorsY[kind];
 const bot=ringY(base,u,v,spin),top=cone?[]:ringY(end,u,v,spin);
 const colors=cone?['#ffe28b','#ffbf47','#fa962c','#e87231']:['#bee7ff','#7fc9ff','#508eed','#3268ba'];
 const faces=bot.map((p,i)=>{
  const j=(i+1)%64,angle=spin+(i+.5)*TauY/64;
  const radial=angleY([0,0,0],u,v,angle,1);
  let normal=radial;
  if(cone){
   const line=vectorY(end,base,-1);
   normal=vectorY(radial,line,RY/(line[0]**2+line[1]**2+line[2]**2))
  }
  const lit=-normal[0]*.6+normal[1]*.13+normal[2]*.78;
  let fill=colors[lit>.68?0:lit>.15?1:lit>-.35?2:3];
  if(side&&(i<3||i>=32&&i<35))fill=cone?'#d94746':'#fffabb';
  return {visible:depthY(normal)>0,pts:cone?[p,bot[j],end]:[p,bot[j],top[j],top[i]],fill}
 });
 let out='';
 faces.forEach((f,i)=>{
  if(!f.visible)return;
  out+=pathY(f.pts,f.fill,f.fill,1.3)
 });
 const cap=(pts,a)=>pathY(pts,a,ink,3.6);
 if(depthY(base)>=depthY(end)){
  out+=cap(bot,cone?'#ffcc59':'#d3ecff');
  if(side){
   const mark=angleY(base,u,v,spin,RY*.68);
   const [x,y]=floorY(mark);
   out+=`<path d="M${floorY(base).join(' ')} L${x} ${y}" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" stroke="${ink}" stroke-width="4" fill="#ff6252"/>`
  }
 }else if(!cone)out+=cap(top,'#ceefff');
 faces.forEach((f,i)=>{
  if(f.visible===faces[(i+63)%64].visible)return;
  out+=`<path d="M${floorY(bot[i]).join(' ')} L${floorY(cone?end:top[i]).join(' ')}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
 });
 function outline(points,front){
  if(front)return '';
  return points.map((p,i)=>faces[i].visible?`<path d="M${floorY(p).join(' ')} L${floorY(points[(i+1)%64]).join(' ')}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`:'').join('')
 }
 return out+outline(bot,depthY(base)>=depthY(end))+outline(top,depthY(end)>depthY(base))
}
function ballY(t,stack){
 const {center,turn}=straightY(stack ? .5 : t);
 const [x,y]=floorY(center);
 const lats=[-.36,.36].map(f=>Array.from({length:65},(_,i)=>{
  const a=turn+i*TauY/64;
  return angleY(vectorY(center,acrossY,RY*f),forwardY,upY,a,RY*Math.sqrt(1-f*f))
 }));
 const patches=repeat(64,i=>{
  const patch=[lats[0][i],lats[1][i],lats[1][i+1],lats[0][i+1]];
  if(depthY(patch[1])+depthY(patch[0])<2*depthY(center))return '';
  const color=i%16<4?'#fff3bf':'#eb4868';
  return pathY(patch,color,color,1.6)
 });
 return `<defs><radialGradient id="redY" cx=".33" cy=".25" r=".8"><stop stop-color="#ffaaa1"/><stop offset=".6" stop-color="#ff687c"/><stop offset="1" stop-color="#b92451"/></radialGradient></defs>
 <circle cx="${x}" cy="${y}" r="${RY}" fill="url(#redY)"/>${patches}
 <ellipse cx="${x-26}" cy="${y-35}" rx="17" ry="11" fill="white" opacity=".7"/>
 <circle cx="${x}" cy="${y}" r="${RY}" stroke="#772844" stroke-width="4" fill="none"/>`
}
let taskY,kindY,sideY,stackY,pY,movingY;
function problemY(l){
 const [i,side]=pick(l===1?[[1,true],[3,true],[4,false]]:[[0,false],[1,false],[1,true],[2,false],[3,false],[3,true],[4,false]]);
 const answer=l===0?runY(i,side):l===1?i===3:stableY(i,side);
 return {l,i,side,answer:+answer}
}
function restY(){stopAnimation();pY=0;movingY=false}
function openY(){
 restY();kindY=taskY.i;sideY=taskY.side;stackY=taskY.l===2
}
function trackY(kind,t){
 const arc=kind===3;
 const points=Array.from({length:49},(_,i)=>{
  const q=t*i/48;
  return arc?floorY(coneY(q).contact).join(','):floorY(vectorY(straightY(q).center,upY,-RY)).join(',')
 });
 return `<polyline points="${points.join(' ')}" stroke="#fffbd4" stroke-width="16" fill="none" stroke-linecap="round"/>
 <polyline points="${points.join(' ')}" stroke="#bb6136" stroke-width="6" stroke-dasharray="14 18" fill="none" stroke-linecap="round"/>`
}
function skylineY(i,side){
 if(i===4)return [550,0,2*RY];
 if(i===3&&side){
  const {base,radial}=coneY(.5,true);
  return vectorY(base,radial,-RY)
 }
 return [550,0,i===0?151:i===1?side?RY*2:158:184]
}
const outcomeY=(kind,side,stack)=>stack?stableY(kind,side)?'放得穩':'不易放穩':runY(kind,side)?kind===3?'沿彎路滾':'沿直路滾':'不易滾動';
function deskSceneY(i,side,stack,t){
 const rolls=runY(i,side),flat=stableY(i,side);
 const x=stack?550:286;
 const art=i===4?ballY(t,stack):liesY(i)?surfaceArtY(i,side,t,stack):prismY(x,0,0,73,i===2?184:151,i);
 const label=outcomeY(i,side,stack);
 const free=!stack&&rolls;
 const pos=free?(i===3?coneY(t).base:straightY(t).center):[x,0,0];
 let details='';
 if(stack){
  details+=topperY(i,side,t);
  if(t>.93&&flat)details+=sparkle(656,-181,22,'#fff6c5')+sparkle(445,-134,14,'white');
 }else if(!rolls){
  const dx=119+29*Math.sin(t*Math.PI);
  details+=`<path d="M${dx-47}-63h52v-19l31 30-31 28v-17h-52Z" fill="#ffef77" stroke="#9a512c" stroke-width="4"/>`
 }
 let result='';
 if(t===1){
  const ax=stack?853:rolls?210:763,ay=stack?167:rolls?90:169;
  result=group(ax,ay,1,`<rect x="-145" y="-39" width="290" height="82" rx="36" fill="#fffdf4" stroke="#773c45" stroke-width="5"/>
  <text y="15" text-anchor="middle" font-size="40" class="resultTextY">${label}</text>`)
 }
 return `<rect x="16" y="17" width="1068" height="359" rx="47" fill="#ae5647" stroke="#693f4a" stroke-width="6"/>
 <rect x="16" y="6" width="1068" height="349" rx="47" fill="#edab66" stroke="#954d3e" stroke-width="5"/>
 ${repeat(4,j=>`<path d="M20 ${78+j*67}H1080" stroke="#d88755" stroke-width="4"/>`)}
 ${repeat(27,j=>`<path d="M${54+(j*113)%938} ${56+(j*63)%267}h${15+j%5*9}" stroke="#ffd594" stroke-width="6" stroke-linecap="round" opacity=".65"/>`)}
 ${group(0,stack?300:240,1,`${free&&t>0?trackY(i,t):''}
 <ellipse cx="${pos[0]}" cy="${pos[1]*.5}" rx="${i===4?71:115}" ry="36" fill="#803638" opacity=".24"/>
 ${art}${details}`)}
 ${free&&i===3?'<circle cx="550" cy="187" r="8" stroke="white" stroke-width="3" fill="#ad355a"/>':''}
 ${result}${wheelY(1002,82,.7)}`
}
function buttonsY(){
 const l=taskY.l;
 if(state.challenge&&!state.solved){
  const words=[['不易滾動','容易滾動'],['直路','彎路'],['不易放穩','放得穩']][l];
  return `<div class="row guessY">${words.map((w,i)=>btn('answerY',w,'btn yellow',i)).join('')}</div>`
 }
 return `<div class="row sliderY">${btn('startY',imageLabel(movingY?'pause':pY===1?'reset':'play',movingY?'暫停':pY===1?'再試':stackY?'放一放':'推一推'),'btn primary')}
 <input type="range" id="moveY" min="0" max="100" value="${Math.round(pY*100)}" aria-label="移動玩具"/>
 ${btn('undoY',icon('back'),'round',0,'放回原位')}</div>`
}
function drawY(){
 const quiz=state.challenge;
 const shelf=quiz?`<div class="nameY">${namesY[kindY]}${liesY(kindY)?sideY?'・橫放':'・直放':''}</div>`:
 `<div class="row toysY">${namesY.map((s,i)=>btn('kindY',svg('0 0 110 98',toyY(i,55,48,1),'thumbY')+s,'btn',i,'',`aria-pressed="${kindY===i}"`)).join('')}</div>`;
 const controls=quiz?'':`<div class="row toggleY">
 ${segment('modeY',['滾一滾','疊一疊'],+stackY,'觀察方式')}
 ${liesY(kindY)?segment('sideY',['直放','橫放'],+sideY,'擺放方式'):''}</div>`;
 stage.innerHTML=`<section class="classY">${shelf}<div class="boardY">
 ${svg('0 0 1100 385',deskSceneY(kindY,sideY,stackY,pY),'deskY','玩具桌上的'+namesY[kindY])}
 </div><div class="row commandsY">${controls}${buttonsY()}</div></section>`;
 const range=$('#moveY');
 if(range)range.addEventListener('input',()=>{
  stopAnimation();movingY=false;paintY(+range.value/100)
 })
}
function paintY(t){
 pY=t;
 $('.deskY').innerHTML=deskSceneY(kindY,sideY,stackY,t);
 const slider=$('#moveY');
 if(slider)slider.value=Math.round(100*t);
 const action=$('[data-act=startY]');
 if(action)action.innerHTML=imageLabel(movingY?'pause':t===1?'reset':'play',movingY?'暫停':t===1?'再試':stackY?'放一放':'推一推')
}
function goY(){
 if(movingY){stopAnimation();movingY=false;paintY(pY);return}
 const begin=pY===1?0:pY;
 movingY=true;paintY(begin);
 const duration=stackY?1550:runY(kindY,sideY)?2980:980;
 tween(duration*(1-begin),t=>paintY(begin+(1-begin)*t),()=>{movingY=false;paintY(1)},stackY?t=>t:t=>t*t*(3-2*t))
}
// The demonstration block is set down just off centre. A round support
// turns the contact normal as the block tips. On a point the pivot stays put.
function blockPoseY(kind,side,t){
 const stable=stableY(kind,side),ref=skylineY(kind,side);
 const pivot=kind===4||kind===1&&side?RY:0;
 const lift=43,h=33,w=34;
 let angle=0,dx=0,cy=ref[2]+h;
 if(stable)cy+=lift*(1-t*t);
 else if(t<=.3){
  dx=23;cy+=lift*(1-(t/.3)**2)
 }else{
  const turning=clamp((t-.3)/.3,0,1);
  const u=turning*turning;
  angle=1.015*u;
  const shift=23+11*u;
  dx=shift*Math.cos(angle)+(pivot+h)*Math.sin(angle);
  cy=ref[2]-pivot+(pivot+h)*Math.cos(angle)-shift*Math.sin(angle);
  if(t>.6){
   const v=clamp((t-.6)/.33,0,1);
   angle+=(Math.PI/2-angle)*v;
   dx+=(154-dx)*v;
   cy-=(cy-w)*v*(.36+.64*v);
   if(t>.93)cy+=6*Math.sin(Math.PI*(t-.93)/.07)
  }
 }
 const H=pointY(ref,forwardY,dx,upY,cy-ref[2]);
 const along=pointY([0,0,0],forwardY,Math.cos(angle),upY,-Math.sin(angle));
 const normal=pointY([0,0,0],forwardY,Math.sin(angle),upY,Math.cos(angle));
 return {H,along,normal,angle}
}
function topperY(kind,side,t){
 const {H,along,normal}=blockPoseY(kind,side,t);
 const axes=[along,acrossY,normal],r=[34,34,33],ink='#794236';
 let panels='';
 for(let i=0;i<3;i++){
  const n=axes[i],f=depthY(n);
  if(Math.abs(f)<1e-7)continue;
  const c=vectorY(H,n,r[i]*Math.sign(f)),a=(i+1)%3,b=(i+2)%3;
  const corners=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([j,k])=>pointY(c,axes[a],r[a]*j,axes[b],r[b]*k));
  panels+=pathY(corners,['#f7a449','#ffdf5c','#fff9bb'][i],ink,3.5)
 }
 return panels
}


run({
 newRound(l,c){taskY=c?fresh(()=>problemY(l),taskY):{l:-1,i:1,side:true}},
 reset:openY,draw:drawY,
 prompt:()=>['這樣放，容易滾動嗎？','向前輕推，會沿哪條路滾？','這樣放，能把小積木疊穩嗎？'][taskY.l],
 action(k,n){
  if(k==='startY'){goY();return}
  if(k==='undoY'){restY();drawY();return}
  if(state.challenge){
   if(k!=='answerY'||state.solved)return;
   const good=n===taskY.answer;
   feedback(good,good?outcomeY(kindY,sideY,stackY)+'。':stackY?'看看上面有沒有平平的地方。':taskY.l===1?'兩端一樣大小嗎？留意尖端。':'看看貼着桌子的地方。');
   if(good){drawY();goY()}
   return
  }
  if(k==='kindY'){kindY=n;sideY=liesY(n)}
  if(k==='sideY')sideY=!!n;
  if(k==='modeY')stackY=!!n;
  restY();drawAgain()
 },
 solution(){
  const note=stackY?stableY(kindY,sideY)?'頂部平平的，可以承托積木。':'上面是彎的或尖的，積木不易放穩。':
   runY(kindY,sideY)?kindY===3?'圓錐的尖端留在原位，另一端繞着它滾。':'這樣輕推，它可以沿直路滾。':'平平的一面貼着桌子。推動它時可能會滑動。';
  return `<div>${outcomeY(kindY,sideY,stackY)}</div><p>${note}</p>`
 }
})

