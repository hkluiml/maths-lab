const tags=['等腰','等邊','直角','等腰直角','不等邊'];
let problem,poles,folding,selected,isClass;
function classify(sides){
 const [a,b,c]=sides.slice().sort((x,y)=>x-y);
 const possible=a+b>c+1e-8,iso=a===b||b===c,equal=a===c,right=Math.abs(a*a+b*b-c*c)<1e-6;
 return {a,b,c,possible,names:possible?[iso,equal,right,right&&iso,!iso].flatMap((v,i)=>v?[i]:[]):[]}
}
const casesT=[[4,4,4],[3,4,5],[5,5,7],[5,5,5*Math.SQRT2],[4,5,6],[3,5,5]];
function campTask(l){
 if(l===2)return {sides:pick(casesT),l};
 if(l===1){
  const b=rand(3,6),c=rand(b+1,9);
  return {sides:[1,b,c],target:c-b+1,l}
 }
 const a=rand(1,4),b=rand(a,5),c=pick([a+b,rand(b,a+b-1),Math.min(10,a+b+rand(1,3))]);
 return {sides:shuffled([a,b,c]),l}
}
function hinge(sides,f){
 const {a,b,c,possible}=classify(sides);
 const angle=(p,r)=>possible?Math.acos(clamp((p*p+c*c-r*r)/(2*p*c),-1,1)):0;
 const left=(1-f)*Math.PI*.534+f*angle(a,b),right=(1-f)*Math.PI*.534+f*angle(b,a);
 return [[0,0],[c,0],[a*Math.cos(left),-a*Math.sin(left)],[c-b*Math.cos(right),-b*Math.sin(right)]]
}
function messageT(sides){
 const {a,b,c,possible,names}=classify(sides);
 return possible?names.map(i=>tags[i]).join(' · '):a+b<c?'兩端還有空隙':'只成一直線'
}
function lineT(sides){
 const {a,b,c}=classify(sides);return `${a} + ${b} ${a+b>c?'&gt;':a+b===c?'=':'&lt;'} ${c}`
}
function hills(){
 const fir=(x,y,z)=>group(x,y,z,`<path d="M-9-9V-80H9V0H-9Z" fill="#9c6637"/><path d="M0-168-53-75H-28L-68-19H68L28-75H53Z" fill="#19876e"/><path d="M0-168-53-75H-28L-68-19H-18L4-78H-15Z" fill="#3fb27a"/>`);
 return `<div class="hills">${svg('0 0 1250 660',`${cloud(128,110,1.25)}${cloud(861,95,1.6)}
 <path d="M0 426 97 235 194 379 296 264 473 429 706 224 985 426 1139 214 1250 421V522H0Z" fill="#77b7b2"/>
 <path d="M34 356 97 235 156 323 121 308 100 332 76 308ZM1054 328 1139 214 1199 325 1161 300 1131 319 1101 287Z" fill="#fdffff"/>
 <path d="M0 402Q261 355 513 409Q668 377 921 403Q1145 363 1250 411V660H0" fill="#abd77b"/>
 ${fir(55,466,.89)}${fir(109,440,.52)}${fir(1200,413,1)}
 ${repeat(17,i=>group(i*337%1240,480+i*17%147,.75,`<path d="M-14-8 0 0 9-13M0 0 16-3" fill="none" stroke="#6cb35f" stroke-width="6" stroke-linecap="round"/>`))}`)}</div>`
}
function drawTent(){
 const cls=classify(poles),{a,b,c,possible,names}=cls;
 const scale=Math.min(486/c,269/b);
 const conv=([x,y])=>[330+(x-c/2)*scale,345+y*scale];
 const [p,q,r,s]=hinge(poles,folding).map(conv),closed=folding>.99999;
 const line=(m,n,col,width)=>`<path d="M${m}L${n}" fill="none" stroke="${col}" stroke-width="${width}" stroke-linecap="round"/>`;
 const dot=([x,y])=>`<circle cx="${x}" cy="${y}" r="12" stroke="#75412c" fill="#ffe694" stroke-width="4"/>`;
 const rod=(m,n,id)=>line(m,n,'#744b32',24)+line(m,n,['#fb9061','#ffcf58','#6ed3da'][id],16);
 const label=([x,y],[u,v],n,side)=>{
  const dx=side===0?0:side===1?-38:38,dy=side===0?47:closed&&!possible?-42:0;
  const xx=(x+u)/2+dx,yy=(y+v)/2+dy;
  return `<g transform="translate(${xx} ${yy})"><circle r="22" fill="#fffdf1" stroke="#93643c" stroke-width="3"/><text font-size="31" text-anchor="middle" y="11">${n}</text></g>`
 };
 const flag=possible&&closed?`<g transform="translate(${r})"><path d="M0 0V-55" stroke="#634137" stroke-width="6"/><path d="M2-54 51-40 2-23Z" fill="#f56257" stroke="#9a3b28" stroke-width="3"/></g>`:'';
 const tick=(m,n)=>{
  const x=(m[0]+n[0])/2,y=(m[1]+n[1])/2,theta=Math.atan2(n[1]-m[1],n[0]-m[0]);
  return group(x,y,1,`<path d="M0-17V17" stroke="#643849" stroke-width="5"/>`,theta*180/Math.PI)
 };
 let marks='';
 if(closed&&possible){
  if(a===b)marks+=tick(p,r);
  if(a===b||b===c)marks+=tick(s,q);
  if(b===c)marks+=tick(p,q);
  if(names.includes(2)){
   const edge=(p,t)=>p.map((k,i)=>t*(k-r[i])/Math.hypot(p[0]-r[0],p[1]-r[1]));
   const l=edge(p,34),h=edge(q,34),u=l.map((n,i)=>n+r[i]),v=u.map((n,i)=>n+h[i]),w=h.map((n,i)=>n+r[i]);
   marks+=`<path d="M${u}L${v}L${w}" stroke="#175067" stroke-width="5" fill="none"/>`
  }
 }
 const fabric=possible&&closed?`<path d="M${p}L${r}L${q}Z" fill="#ffe7a8"/>
 <path d="M${r}L${r[0]-(r[0]-p[0])*.46} 345H${r[0]+(q[0]-r[0])*.46}Z" fill="#cf804e"/>`:'';
 const flat=closed&&!possible;
 const tagsOn=!isClass&&Number.isInteger(c);
 $('#tent').innerHTML=`<ellipse cx="330" cy="358" rx="290" ry="20" fill="#397e573d"/>${fabric}${flag}
 ${rod(p,q,1)}
 <g>${rod(p,r,0)}${rod(q,s,2)}${dot(r)}${dot(s)}</g>${dot(p)}${dot(q)}${marks}
 ${tagsOn?label(p,q,c,0)+label(p,r,a,1)+label(q,s,b,2):''}`;
 $('#swing').value=Math.round(folding*100);
 $('#swing').setAttribute('aria-valuetext',closed?'合攏':'移動中');
 const toggle=$('[data-act=join]');
 if(toggle)toggle.textContent=closed?'張開':'合攏';
 if($('#observeT')){
  $('#observeT').innerHTML=closed?(tagsOn?lineT(poles)+'　':'')+messageT(poles):'把兩枝棒的端點合起來'
 }
}
function openTent(value){folding=value;drawTent()}
function modelSet(){
 if(!Number.isInteger(poles[2]))return btn('example','調校棒長','btn',2);
 const rank=[0,1,2].sort((i,j)=>poles[i]-poles[j]);
 return `<div class="row rods">${poles.map((v,i)=>stepper('p'+i,v,1,10,'第'+(i+1)+'枝棒').replace('class="stepper"',`class="stepper" style="--rod:${['#fb9061','#6ed3da','#ffcf58'][rank.indexOf(i)]}"`)).join('')}</div>`
}
function drawCamp(){
 const c=state.challenge,l=problem.l;
 const nameChoice=tags.map((name,i)=>btn('tag',name,'chip',i,'',`aria-pressed="${selected.includes(i)}"`)).join('');
 stage.innerHTML=`${hills()}<div class="camp">
 <div class="sketchTent"><svg class="tent" id="tent" viewBox="0 0 660 430" role="img" aria-label="三枝木棒"></svg>
 <div class="row motionT" ${c&&l===2?'hidden':''}>${btn('join','合攏','btn yellow')}<input id="swing" type="range" min="0" max="100" aria-label="合攏程度"></div>
 </div><div class="choicesT">
 ${!c?`<h2>搭個帳篷</h2>${modelSet()}<div id="observeT" aria-live="polite"></div>
 <div class="row wrap">${btn('example','2、3、5','btn',0)}${btn('example','等邊','btn',1)}${btn('example','直角','btn',2)}${btn('example','等腰直角','btn',3)}</div>`:
 l===0?`<h2>能圍成三角形嗎？</h2><div class="row">${btn('decide','可以','btn primary',1)}${btn('decide','不可以','btn',0)}</div>`:
 l===1?`<h2>最短要多長？</h2><div class="missingT row">${stepper('missing',poles[0],1,10,'第三枝棒')}<b>、${poles[1]}、${poles[2]}</b></div>${btn('check','檢查','btn primary')}`:
 `<h2>選出所有名稱</h2><div class="row wrap namesT">${nameChoice}</div>${btn('check','檢查','btn primary')}`}
 </div></div>`;
 drawTent()
}
function applyT(state){poles=state.slice();folding=0;drawAgain()}
function tryT(v){
 if(state.solved)return;
 const l=problem.l,cl=classify(poles);
 let ok,msg;
 if(l===0){ok=Boolean(v)===cl.possible;msg=ok?(cl.possible?'三枝棒圍成了三角形！':messageT(poles)):'兩短邊合起來，比最長邊長嗎？'}
 if(l===1){ok=poles[0]===problem.target;msg=ok?'再短一格就只成一直線！':poles[0]>problem.target?'試一試再短一點。':'兩枝短棒合起來還不夠長。'}
 if(l===2){
  ok=cl.names.length===selected.length&&cl.names.every(i=>selected.includes(i));
  msg=ok?'所有合適的名稱都找到了！':selected.some(i=>!cl.names.includes(i))?'檢查等長和直角記號。':cl.names.includes(1)?'三邊相等，是否也有兩邊相等？':'還有其他名稱嗎？'
 }
 if(l<2){stopAnimation();openTent(1)}
 if(ok)$$('.choicesT button').forEach(b=>{if(!b.hasAttribute('aria-pressed')||b.getAttribute('aria-pressed')!=='true')b.disabled=true});
 feedback(ok,msg)
}
run({
 init(){stage.addEventListener('input',e=>{if(e.target.id==='swing'){stopAnimation();openTent(+e.target.value/100)}})},
 newRound(l,c){problem=c?fresh(()=>campTask(l),problem):{sides:[3,4,5],l:-1}},
 reset(){poles=problem.sides.slice();isClass=problem.l===2;folding=state.challenge&&!isClass?0:1;selected=[]},
 draw:drawCamp,
 prompt:()=>['先估，再試合攏。','只用整數長度。','看等長和直角記號。'][state.level],
 action(k,n,el){
  if(k==='join'){const start=folding,goal=folding===1?0:1;tween(720,t=>openTent(start+t*(goal-start)));return}
  if(state.solved)return;
  if(k==='example'){
   stopAnimation();poles=[[2,3,5],[4,4,4],[3,4,5],[5,5,5*Math.SQRT2]][n];folding=n===0?0:1;
   drawAgain()
  }
  if(/^p[012]$/.test(k)){
   stopAnimation();const j=+k[1];poles=poles.map(v=>Math.round(v));poles[j]+=n;folding=0;drawAgain()
  }
  if(k==='decide')tryT(n);
  if(k==='missing'){stopAnimation();poles[0]+=n;folding=0;drawAgain();clearResult()}
  if(k==='tag'){selected=selected.includes(n)?selected.filter(t=>t!==n):selected.concat(n);el.setAttribute('aria-pressed',selected.includes(n));clearResult()}
  if(k==='check')tryT()
 },
 solution(){
  const p=problem;
  if(p.l===2)return classify(p.sides).names.map(i=>tags[i]+'三角形').join('、');
  if(p.l===1)return `${p.target} + ${p.sides[1]} &gt; ${p.sides[2]}<p>少 1 就只成一直線，最短是 ${p.target}。</p>`;
  return `${lineT(p.sides)}<p>${classify(p.sides).possible?'可以圍成三角形。':messageT(p.sides)+'，不能圍成三角形。'}</p>`
 }
})
