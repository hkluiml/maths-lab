const typesV=['角柱','圓柱','角錐','圓錐','球'];
const colorsV=[['#aef2ff','#45d7e9','#1391bb','#125381'],['#fff2b5','#ffca4a','#ec8121','#923e19'],['#ffcfda','#ff8598','#df4677','#962962'],['#d4ffb1','#8fdf77','#3ab788','#13745c'],['#ecd3ff','#bd98ff','#8264ed','#4d3497']];
const piV=Math.PI,originV=[-.65,.38,0],posesV=[originV,[-.36,.22,piV/2],[0,piV/2,0]];
function xyzV([x,y,z],[a,b,c]){
 const u=x*Math.cos(a)+z*Math.sin(a),w=z*Math.cos(a)-x*Math.sin(a);
 const t=y*Math.cos(b)+w*Math.sin(b);
 return [u*Math.cos(c)-t*Math.sin(c),u*Math.sin(c)+t*Math.cos(c),w*Math.cos(b)-y*Math.sin(b)]
}
function meshV(n,pointed,pose){
 const r=n===4?124:118,h=pointed?118:n===4?88:99;
 const rotate=v=>xyzV(v,pose);
 const angle=i=>(i+.5)*piV*2/n+piV/2;
 const ring=y=>Array.from({length:n},(_,i)=>rotate([r*Math.cos(angle(i)),y,r*Math.sin(angle(i))]));
 const top=pointed?[rotate([0,-h,0])]:ring(-h),bottom=ring(h);
 const panels=[{poly:bottom,norm:rotate([0,1,0])}];
 if(!pointed)panels.push({poly:top,norm:rotate([0,-1,0])});
 for(let i=0;i<n;i++){
  const j=(i+1)%n,a=angle(i+.5),ny=pointed?-r*Math.cos(piV/n)/(2*h):0,d=Math.hypot(1,ny);
  panels.push({poly:[bottom[i],bottom[j],...(pointed?top:[top[j],top[i]])],norm:rotate([Math.cos(a)/d,ny/d,Math.sin(a)/d])})
 }
 return panels
}
// The cone outline touches the projected base ellipse at these two tangent points.
function coneV(tilt,r,h){
 const c=h*Math.cos(tilt),ry=Math.abs(r*Math.sin(tilt));
 if(2*c<=ry+1e-6)return {c,ry,inside:true};
 const ratio=ry/(2*c);
 return {c,ry,inside:false,x:r*Math.sqrt(1-ratio*ratio),y:c-ratio*ry}
}
function drawingV(k,n,pose,palette,shade,key,sticker=false){
 const [a,b,c]=pose,[light,mid,deep,ink]=colorsV[palette],night='#22234b';
 const tone=x=>shade?night:x;
 const attrs=`stroke="${tone(ink)}" stroke-width="4" stroke-linejoin="round"`;
 const line=(v,d)=>`<path d="${d}" fill="${tone(v)}" ${attrs}/>`;
 const oval=(x,y,rx,ry,col)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${tone(col)}" ${attrs}/>`;
 const gradient=`url(#${key})`;
 const gradientStops=`<stop offset="0" stop-color="${light}"/><stop offset=".46" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/>`;
 if(k===0||k===2){
  return meshV(n,k===2,pose).filter(f=>f.norm[2]>1e-7).map(f=>{
   const [x,y,z]=f.norm,w=-.56*x-.72*y+.33*z;
   const p=f.poly.map(([x,y])=>[+x.toFixed(3),+y.toFixed(3)].join(',')).join(' ');
   return line(w>.65?light:w>0?mid:deep,'M'+p+'Z')
  }).join('')
 }
 if(k===4){
  const [x,y,z]=xyzV([0,0,130],pose);
  return `<defs><radialGradient id="${key}" cx=".30" cy=".24" r=".79">${gradientStops}</radialGradient></defs>`+oval(0,0,130,130,gradient)+
   (shade?'':`<ellipse cx="-59" cy="-76" rx="28" ry="13" transform="rotate(-36 -59 -76)" fill="white" opacity=".6"/>`+
   (sticker&&z>0?`<g transform="translate(${.96*x} ${.96*y}) rotate(${Math.atan2(y,x)*180/piV}) scale(${z/130} 1)"><circle r="19" stroke="white" stroke-width="4" fill="#ff6754"/></g>`:''))
 }
 const cone=k===3,r=cone?114:97,h=cone?117:107;
 const v=coneV(b,r,h),{c:d,ry}=v,cap=oval(0,b<0?d:-d,r,ry,light);
 let s=`<defs><linearGradient id="${key}"><stop stop-color="${mid}"/><stop offset=".23" stop-color="${light}"/><stop offset=".64" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs>`;
 if(cone){
  if(v.inside){
   s=`<defs><radialGradient id="${key}" cx=".5" cy=".5" fy="${clamp(.5-d/ry,.002,.998)}" r=".5">${gradientStops}</radialGradient></defs>`+oval(0,d,r,ry,b<0?light:gradient)
  }else{
   s+=line(gradient,`M0 ${-d}L${v.x} ${v.y}A${r} ${ry} 0 1 1 ${-v.x} ${v.y}Z`);
   if(b<0)s+=cap
  }
 }else{
  s+=line(gradient,`M${-r} ${-d}A${r} ${ry} 0 0 1 ${r} ${-d}V${d}A${r} ${ry} 0 0 1 ${-r} ${d}Z`);
  if(ry>.02)s+=cap
 }
 return `<g transform="rotate(${c*180/piV})">${s}</g>`
}
let solidV,poseV,shadowV,revealV,markV,activityV;
const chooseSolid=l=>{
 const k=rand(0,4),n=pick([3,4,5,6]),color=rand(0,4);
 const v=l===0?[pick([-.66,.54]),.41,0]:l===1?[rand(-20,20)/10,pick([-.53,-.38,.29,.6]),pick([.5,1,1.5])*piV]:[0,piV/2,0];
 return {k,n,color,v,l}
};
function modelV(){
 const {k,n,color}=solidV;
 return drawingV(k,n,poseV,color,shadowV,'ballV',markV&&k===4)
}
function renderModelV(){
 const obj=$('#turnV');if(!obj)return;
 obj.innerHTML=modelV();
 obj.dataset.pose=poseV.map(x=>x.toFixed(3)).join(',');
 obj.dataset.shadow=String(shadowV)
}
function aimV(preset){
 const from=poseV.slice(),to=posesV[preset].slice();
 for(let i of [0,2])from[i]-=Math.round((from[i]-to[i])/(2*piV))*2*piV;
 tween(600,t=>{
  poseV=from.map((v,i)=>v+(to[i]-v)*t);
  renderModelV()
 },()=>{poseV=to;renderModelV()})
}
function pictureV(k,n,color,id,cls='miniV'){
 return svg('-169 -170 338 340',drawingV(k,n,originV,color,false,id),cls)
}
function spaceV(){
 const {k,n,color}=solidV,challenge=state.challenge;
 const select=typesV.map((name,j)=>btn('selectV',pictureV(j,j===0?3:4,j,'miniV'+j)+`<span>${name}</span>`,
 'optionV',j,name,`aria-pressed="${(!challenge&&revealV||state.solved)&&k===j}"`)).join('');
 const toggle=(key,title,s,ic)=>btn(key,imageLabel(ic,title),'btn vctrl',0,'',`aria-pressed="${s}"`);
 const turned=posesV.map((p,i)=>btn('poseV',imageLabel(['reset','rotate','down'][i],['斜看','橫放','從上看'][i]),'btn orientV',i)).join('');
 const marks=!challenge&&k===4?toggle('markV','貼紙',markV,'star'):'';
 const change=!challenge&&(k===0||k===2)?btn('swapV',imageLabel('swap','換款'),'btn yellow'):'';
 stage.innerHTML=`<div class="stationV">
 ${svg('0 0 1230 630',repeat(47,i=>`<circle cx="${(i*193+170)%1200}" cy="${(i*i*33+80)%610}" r="${i%3+1}" fill="#d4ecff" opacity=".61"/>`)+
 sparkle(382,74,14,'#fff1a2')+sparkle(906,414,20,'#ffd077')+sparkle(250,485,15)+
 `<g transform="translate(834 79) rotate(-20)"><circle r="42" fill="#db9af3"/><path d="M-42 0Q0 9 42 0M-36 18Q0 26 36 18" stroke="#f8caf1" stroke-width="8" fill="none"/><ellipse rx="70" ry="13" fill="none" stroke="#feb675" stroke-width="7"/></g>`,'starsV')}
 <div class="picksV">${select}</div>
 <div class="displayV">
 <div class="headV">${!challenge?btn('revealV',imageLabel(revealV?'eyeoff':'eye',revealV?typesV[k]:'猜一猜'),'btn titleV'):state.solved?typesV[k]:'這是哪一類？'}</div>
 <div id="spinV" tabindex="0" role="group" aria-label="拖動或按方向鍵旋轉立體" class="drag">
 ${svg('-230 -178 460 358','<g id="turnV"></g>','objectV')}
 </div>
 <div class="deckV">${svg('0 0 512 98',`<ellipse cx="256" cy="50" rx="235" ry="46" fill="#181748" opacity=".58"/>
 <path d="M33 38v19a223 33 0 0 0 446 0V38" fill="#7761cd" stroke="#25295f" stroke-width="5"/>
 <ellipse cx="256" cy="37" rx="223" ry="33" fill="#bceaff" stroke="#5745af" stroke-width="5"/>
 <ellipse cx="256" cy="37" rx="201" ry="24" fill="#67d7f5" stroke="#fff" stroke-width="5"/>
 <ellipse cx="256" cy="35" rx="103" ry="15" fill="#426ec0" opacity=".42"/>
 <path d="M140 76q110 15 232 0" stroke="#ffd688" stroke-width="6" stroke-linecap="round"/>
 <path d="M46 34Q3 20 57 8M62 1L43 7l13 9M466 34q43-14-11-26M450 1l19 6-13 9" fill="none" stroke="#ddf9ff" stroke-width="5" stroke-linecap="round"/>`)}</div>
 </div>
 <div class="stack toolsV">${orbiterV()}${turned}<i></i>
 ${toggle('shadowV','影子',shadowV,'eyeoff')}${change}${marks}</div>
 </div>`;
 renderModelV()
}
function moveV(start,dx,dy){
 return [start[0]+dx*Math.cos(start[2])+dy*Math.sin(start[2]),clamp(start[1]-dx*Math.sin(start[2])+dy*Math.cos(start[2]),-piV/2,piV/2),start[2]]
}
const hintsV=['兩端有兩個相同的平面，都有直邊。','兩端是圓形，中間有彎曲的面。','看看尖端對面的平面，有直邊嗎？','尖端對面的平面是圓形。','向哪一邊轉也一樣圓，摸不到平面。'];
run({
 init(){
  drag('#spinV',(g,e)=>{
   stopAnimation();
   const initial=poseV.slice(),scale=5/g.getBoundingClientRect().height;
   const move=ev=>{poseV=moveV(initial,(ev.clientX-e.clientX)*scale,(ev.clientY-e.clientY)*scale);renderModelV()};
   return {move,end:move,cancel(){poseV=initial;renderModelV()}}
  });
  stage.addEventListener('keydown',e=>{
   if(e.target.id!=='spinV'||!e.key.startsWith('Arrow'))return;
   e.preventDefault();stopAnimation();
   poseV=moveV(poseV,({ArrowLeft:-.22,ArrowRight:.22})[e.key]||0,({ArrowUp:-.22,ArrowDown:.22})[e.key]||0);
   renderModelV()
  })
 },
 newRound(l,c){activityV=c?fresh(()=>chooseSolid(l),activityV):{k:0,n:4,color:0,v:originV,l:0}},
 reset(){
  solidV={...activityV};poseV=activityV.v.slice();revealV=true;
  shadowV=activityV.l===2;markV=false
 },
 draw:spaceV,
 prompt:()=>state.level===2?'先猜影子，再轉動立體驗證。':'轉一轉，點選同一類立體。',
 action(k,n){
  if(k==='poseV'){aimV(n);return}
  stopAnimation();
  if(k==='selectV'){
   if(state.challenge){
    if(state.solved)return;
    if(shadowV&&Math.abs(Math.cos(poseV[1]))<.025){
     const round=[1,3,4].includes(solidV.k);
     setMsg((round?'圓形':'這個')+'影子不只一種可能。轉一轉，再選一次。');
     shadowV=false;spaceV();aimV(0);return
    }
    if(n!==solidV.k){
     feedback(false,shadowV?'影子可以相同。按「影子」看立體。':hintsV[solidV.k]);return
    }
    feedback(true,`是${typesV[n]}！轉動後仍是同一類。`);
    shadowV=false;spaceV();aimV(0);return
   }
   solidV.k=n;solidV.color=n;solidV.n=n===0?3:4
  }
  if(k==='shadowV')shadowV=!shadowV;
  if(k==='revealV')revealV=!revealV;
  if(k==='swapV')solidV.n=3+(solidV.n-2)%4;
  if(k==='markV')markV=!markV;
  spaceV()
 },
 solution(){
  const {k,n,color}=solidV;
  return pictureV(k,n,color,'rightModel','rightV')+`<b>${typesV[k]}</b><p>${hintsV[k]}</p>`
 }
})
