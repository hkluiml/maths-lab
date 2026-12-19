// Piecewise-linear silhouette of an extruded crystal. Levels are expressed in
// equivalent mL of tank capacity. Integrating widths gives exact partial volume.
const profile=[[0,-.18,.12],[.18,-.38,.43],[.53,-.51,.36],[.78,-.26,.49],[1,.04,.13]];
const LOW=23,HIGH=402,SPILL=360,baseY=497,sy=.748;
let setup,stone,wet,spilled,level,revealed,filling=0,hideRead=false;
const yFor=h=>baseY-h*sy;
const crystalH=v=>190*Math.cbrt(v/100);
function sliceArea(q){
 let s=0;
 for(let i=1;i<profile.length;i++){
  const [a,l,r]=profile[i-1],[b,x,y]=profile[i],h=clamp(q-a,0,b-a);
  s+=h*(r-l+h*(y-x-r+l)/(2*(b-a)))
 }
 return s
}
const area=sliceArea(1);
function immersed(v,b,z){
 if(z<=b)return 0;
 if(z>=b+crystalH(v))return v;
 return v*sliceArea((z-b)/crystalH(v))/area
}
function waterAt(w,v,b){
 if(b>=w)return w;
 if(w+v>=b+crystalH(v))return w+v;
 let lo=w,hi=w+v;
 for(let i=0;i<36;i++){
  const mid=(lo+hi)/2;
  if(mid<w+immersed(v,b,mid))lo=mid;else hi=mid
 }
 return (lo+hi)/2
}
function spillAt(set,b,prior=0){
 const d=set.spout?Math.max(prior,immersed(set.v,b,SPILL)):0;
 const w=set.w-d;
 const z=waterAt(w,set.v,b);
 return {d,z,inside:z-w,full:z>=b+crystalH(set.v)-1e-6}
}
function tideTask(l){
 const spout=l===2;
 return {v:rand(3,12)*10,w:spout?SPILL:rand(18,32)*10,spout}
}
function boom(){
 return `<path d="M366 16H486Q509 16 509 39V77" fill="none" stroke="#556889" stroke-width="14" stroke-linecap="round"/>
 <path d="M344 16H459" stroke="#ffc54e" stroke-width="19" stroke-dasharray="29 13"/>
 <rect x="308" y="4" width="62" height="36" rx="16" stroke="#405173" stroke-width="5" fill="#ffbd3e"/>
 <circle cx="334" cy="22" r="11" fill="#fff1ad" stroke="#ae5a34" stroke-width="4"/>`
}
function jewel(){
 const v=setup.v,h=crystalH(v)*sy,w=303*.925*Math.cbrt(v/120);
 const points=profile.map(([t,l])=>[l*w,-t*h]).concat(profile.map(([t,l,r])=>[r*w,-t*h]).reverse());
 const center=[-w*.03,-h*.46],path=points.map(p=>p.join(',')).join(' ');
 const cs=['#7d54cd','#bb81e7','#bba5fb','#e3d5ff','#eee0ff','#a481ed','#875ee6','#aa7fee','#6634b6','#7540c4'];
 return `<g id="stone" class="drag"><rect x="${-w*.54}" y="${-h-11}" width="${w*1.1}" height="${h+19}" fill="transparent"/>
 <circle cx="${.08*w}" cy="${-h}" r="12" fill="none" stroke="#475369" stroke-width="6"/>
 ${repeat(points.length,i=>`<polygon points="${points[i]} ${points[(i+1)%points.length]} ${center}" fill="${cs[i]}" stroke="${cs[i]}" stroke-width="1.4"/>`)}
 <polygon points="${path}" fill="none" stroke="#6336a5" stroke-width="4" stroke-linejoin="round"/>
 ${sparkle(-w*.22,-h*.6,15)}${sparkle(w*.15,-h*.78,8)}
 </g>`
}
function catchCup(){
 const y=yFor(SPILL);
 return `<path d="M489 ${y-8}h74v42" fill="none" stroke="#467a8d" stroke-width="21" stroke-linejoin="round"/>
 <path d="M489 ${y-8}h74v42" fill="none" stroke="#eaffff" stroke-width="13" stroke-linejoin="round"/>
 <path id="pour" d="M563 ${y+34}V484" fill="none" stroke="#11b9e2" stroke-linecap="round" stroke-width="9" opacity="0"/>
 <path d="M526 317H646V497H526Z" stroke="none" fill="#ffffffbe"/>
 <rect id="caught" x="526" width="120" fill="url(#fresh)"/>
 <path d="M518 317H526V494Q526 498 532 498H640Q646 498 646 494V317H655" fill="none" stroke="#3d7187" stroke-width="5" stroke-linejoin="round"/>
 <g font-size="20">${repeat(16,i=>`<path d="M646 ${497-i*12}h${i%5?-14:-30}" stroke="#275777" stroke-width="3"/>${i%5?'':`<text x="655" y="${504-i*12}">${i*10}</text>`}`)}
 <text x="621" y="302" font-size="21">mL</text></g>
 <text id="cupRead" x="627" y="264" font-size="28" text-anchor="middle" style="fill:#175379"></text>`
}
function vessel(){
 const top=baseY-sy*500;
 const x=setup.spout?716:572;
 return svg(`0 0 ${x} 528`,`<defs>${grad('fresh','#60e2fb','#529ced')}${grad('glass','#ffffffa0','#a8e6f770')}</defs>
 <ellipse cx="337" cy="503" rx="207" ry="12" fill="#237d8c" opacity=".18"/>
 <rect x="185" y="${top}" width="303" height="${sy*500}" fill="url(#glass)"/>
 <rect id="water" x="185" width="303" fill="url(#fresh)"/>
 <line id="rope" x1="334" y1="25" stroke="#5b5872" stroke-width="4"/>
 ${boom()}${jewel()}
 <rect id="surfaceTint" x="185" width="303" fill="#25c7fa" opacity=".29" pointer-events="none"/>
 <path id="ripple" fill="none" stroke="#138eb8" stroke-width="5" pointer-events="none"/>
 <path d="M167 ${top-12}H185V486Q185 497 198 497H475Q488 497 488 486V${top-12}H503" fill="none" stroke="#3b6c87" stroke-width="7" stroke-linecap="round"/>
 <path d="M474 ${top+15}V466" stroke="#fff" stroke-linecap="round" stroke-width="9" opacity=".55" pointer-events="none"/>
 <g font-size="23">${repeat(51,i=>`<path d="M185 ${yFor(i*10)}h${i%5?-10:-24}" stroke="#254f67" stroke-width="${i%5?2.4:3.8}"/>${i%5?'':`<text x="155" y="${yFor(i*10)+8}" text-anchor="end">${i*10}</text>`}`)}
 <text x="151" y="${top-33}" text-anchor="middle" font-size="24">mL</text></g>
 <path id="before" d="M185 ${yFor(setup.w)}H488" stroke="#a64b0d" stroke-width="4" stroke-dasharray="9 7" pointer-events="none"/>
 <g id="reading"><rect x="2" y="-22" width="89" height="44" rx="13" fill="#096a87"/>
 <text x="46" y="11" font-size="32" text-anchor="middle" style="fill:white"></text>
 <path d="M91-9 102 0 91 9Z" fill="#096a87"/></g>
 ${setup.spout?catchCup():''}`,'beaker','水缸和可升降的水晶')
}
function labMood(){
 return `<div class="seaview">${svg('0 0 1400 700',`${cloud(110,170,1.85,'#fff9')}${cloud(1287,106,1.35,'#fff9')}
 <g opacity=".38">${repeat(22,i=>`<circle cx="${i*317%1430}" cy="${(i*61)%422+20}" r="${(i*13)%25+6}" fill="#fff" stroke="#76d5d9" stroke-width="3"/>`)}</g>
 <g transform="translate(1310 528) scale(.66)">
 <ellipse cy="45" rx="104" ry="13" fill="#31848e33"/>
 <path d="M-81 12Q-101 13-107 35M-53 22Q-80 23-82 42M-40 33Q-55 35-58 50M81 12Q101 13 107 35M53 22Q80 23 82 42M40 33Q55 35 58 50" fill="none" stroke="#cc523a" stroke-width="11" stroke-linecap="round"/>
 ${[-1,1].map(d=>`<g transform="scale(${d} 1)"><path d="M60-6Q103-18 98-42" fill="none" stroke="#c75b4b" stroke-width="11"/><path d="M83-73Q55-59 89-31Q134-23 127-72L102-49Z" fill="#ff9065" stroke="#c65540" stroke-width="4"/></g>`).join('')}
 <ellipse rx="75" ry="43" fill="#ff8e70" stroke="#c65540" stroke-width="4"/>
 <rect x="-56" y="-39" width="112" height="47" rx="22" fill="#b1fbff" stroke="#155a76" stroke-width="6"/>
 ${face(0,-12,1.55)}<path d="M-42-21l8-9m14 2 4-5" stroke="white" stroke-width="6" stroke-linecap="round"/></g>`)}</div>`
}
function waterUpdate(b){
 const last=spilled;
 stone=clamp(b,LOW,HIGH);
 const now=spillAt(setup,stone,spilled);
 level=now.z;spilled=now.d;wet=now.full;
 const h=sy*level,y=yFor(level);
 const prop=(e,d)=>{for(let k in d)e.setAttribute(k,d[k])};
 prop($('#stone'),{transform:`translate(336 ${yFor(stone)})`});
 prop($('#rope'),{x2:336+303*.925*Math.cbrt(setup.v/120)*.08,y2:yFor(stone+crystalH(setup.v))-10});
 for(const k of ['#water','#surfaceTint'])prop($(k),{height:h,y});
 prop($('#ripple'),{d:`M188 ${y}H485`});
 $('#before').style.display=Math.abs(level-setup.w)<.5&&!setup.spout?'none':'';
 const canRead=!hideRead;
 $('#reading').style.display=canRead?'':'none';
 prop($('#reading'),{transform:`translate(0 ${y})`});
 $('#reading text').textContent=Math.round(level);
 if(setup.spout){
  prop($('#caught'),{height:spilled*1.2,y:497-spilled*1.2});
  $('#cupRead').textContent=canRead?Math.round(spilled):'';
  if(spilled>last+.001){
   prop($('#pour'),{opacity:.8});
   clearTimeout(filling);filling=setTimeout(()=>$('#pour')?.setAttribute('opacity',0),240)
  }
 }
 $('#hoist').value=HIGH-stone;
 $('#hoist').setAttribute('aria-valuetext',wet?'完全浸沒':now.inside<.0001?'離開水面':'部分浸入');
 $('#wet').textContent=wet?'完全浸沒':now.inside<.0001?'水晶在水面上':'部分浸入';
 $('#wet').classList.toggle('deep',wet);
 $('#outputTide').textContent=setup.spout?(canRead?`接水 ${Math.round(spilled)} mL`:'讀接水量杯'):canRead?`${setup.w} → ${Math.round(level)} mL`:'讀水缸刻度';
}
function moveStone(to){
 const b=stone;
 if(state.solved)return;
 clearResult();
 tween(820,t=>waterUpdate(b+(to-b)*t))
}
function tideReset(){
 clearTimeout(filling);stone=HIGH;wet=false;spilled=0;level=setup.w;revealed=false;
 hideRead=state.challenge&&state.level>0
}
function newExperiment(){stopAnimation();clearResult();tideReset();drawAgain()}
function magnify(){
 stopAnimation();
 const cup=setup.spout,hi=cup?150:Math.min(500,Math.ceil((level+25)/50)*50),
 lo=cup?0:Math.max(0,Math.floor((setup.w-30)/50)*50);
 const y=d=>35+(hi-d)*2.7,v=cup?spilled:level;
 const img=svg(`0 0 370 ${y(lo)+35}`,`<rect x="105" y="6" width="245" height="${y(lo)+20}" rx="10" fill="#dff6ff"/>
 <rect x="105" y="${y(v)}" width="245" height="${y(lo)-y(v)+26}" fill="#6ed8f2"/>
 <path d="M105 ${y(v)}H350" stroke="#0f80a5" stroke-width="4"/>
 ${repeat((hi-lo)/10+1,i=>`<path d="M105 ${y(lo+i*10)}h${i%5?25:50}" stroke="#244858" stroke-width="4"/>${i%5?'':`<text x="93" y="${y(lo+i*10)+10}" text-anchor="end" font-size="28">${lo+i*10}</text>`}`)}
 ${cup?'':`<path d="M107 ${y(setup.w)}H347" stroke="#a64b0d" stroke-dasharray="11 7" stroke-width="4"/>`}`,'zoomScale');
 modal(`<h2>${cup?'接水量杯':'水缸'}（mL）</h2>${img}`)
}
function tidePrompt(){return '水晶的體積是多少？'}
function observe(){
 return setup.spout?spilled>=setup.v-.000001:wet
}
function tideAnswer(){
 return setup.spout?`排出的水有 ${setup.v} mL<p>水晶的體積是 ${setup.v} cm³。</p>`:
 `${setup.w+setup.v} − ${setup.w} = ${setup.v}<p>水晶排開 ${setup.v} mL 的水，體積是 ${setup.v} cm³。</p>`
}
run({
 init(){
  drag('#stone',(el,e)=>{
   if(state.solved)return;
   stopAnimation();clearResult();
   const view=$('.beaker'),st=stone,prior=spilled,offset=pointAt(view,e).y;
   const move=ev=>waterUpdate(st-(pointAt(view,ev).y-offset)/sy);
   return {move,end:move,cancel(){spilled=prior;waterUpdate(st)}}
  });
  stage.addEventListener('input',e=>{
   if(e.target.id==='hoist'&&!state.solved){stopAnimation();clearResult();waterUpdate(HIGH-Number(e.target.value))}
  })
 },
 newRound(l,c){setup=c?fresh(()=>tideTask(l),setup):{w:250,v:80,spout:false}},
 reset(){
  if(!state.challenge)setup={w:250,v:80,spout:false};
  tideReset()
 },
 draw(){
  const c=state.challenge;
  stage.innerHTML=`${labMood()}
  <div class="bench">
   <div class="tankArea">${vessel()}</div>
   <div class="operations">
    ${c?'':segment('method',['水缸','排水杯'],+setup.spout,'實驗')}
    <div class="report"><strong id="outputTide"></strong><span id="wet"></span>${btn('magnify',icon('search'),'round','','放大刻度')}</div>
    <div class="craneBox">
     <div class="row">上<input type="range" id="hoist" aria-label="水晶下降距離" min="0" max="${HIGH-LOW}" step="1">下</div>
     <div class="row positions">${['提起','浸一部分','浸沒'].map((s,i)=>btn('place',s,i===2?'btn primary':'btn',i)).join('')}</div>
    </div>
    ${c?`<div class="row tideInput">${field('volume','水晶體積')} cm³ ${btn('check','檢查','btn primary')}</div>`:`<div class="row tune">${setup.spout?btn('refill','重新加滿','btn'):`<label>原有水量</label>${stepper('water',setup.w,180,320,'原有水量',10)}`}${btn('change','換水晶','btn')}</div>
    <div class="row">${btn('cover',imageLabel(hideRead?'eye':'eyeoff',hideRead?'看讀數':'遮讀數'),'chip')}${btn('result','算體積','btn yellow')}</div>`}
   </div>
  </div>`;
  waterUpdate(stone)
 },
 prompt:tidePrompt,
 action(k,n){
  if(k==='magnify'){magnify();return}
  if(state.solved)return;
  if(k==='place')moveStone([HIGH,setup.w-spilled+setup.v*.45-crystalH(setup.v)*.5,LOW][n]);
  if(k==='method'&&!!n!==setup.spout){setup={...setup,spout:!!n,w:n?SPILL:250};newExperiment()}
  if(k==='refill')newExperiment();
  if(k==='water'){setup.w=clamp(setup.w+n,180,320);newExperiment()}
  if(k==='change'){setup.v=fresh(()=>rand(3,12)*10,setup.v);newExperiment()}
  if(k==='cover'){hideRead=!hideRead;drawAgain()}
  if(k==='result'){if(observe())solution();else toast('先把整顆水晶浸沒。')}
  if(k==='check'){
   const x=numberOf('volume');
   if(!observe())return feedback(false,'先把水晶完全浸沒。');
   if(!Number.isInteger(x))return feedback(false,'填上水晶的體積。');
   if(x===setup.v){
    stopAnimation();hideRead=false;waterUpdate(stone);
    $('#volume').disabled=$('#hoist').disabled=true;
    $$('[data-act=place]').forEach(b=>b.disabled=true);
    feedback(true,`${x} mL 的水佔 ${x} cm³！`)
   }else feedback(false,setup.spout?'看接水量杯，每小格是 10 mL。':x===setup.w+setup.v?'最後的讀數還包括原有的水。':'比較水面和橙色虛線，找出相差多少。')
  }
 },
 solution:tideAnswer
})
