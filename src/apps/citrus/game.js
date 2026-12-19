
const cuts=[4,8,16,32,64],pi=Math.PI;
let slices,unfold,fruitQ,recipe,citrusR;
function sectorData(n,r){
 const alpha=pi/n,half=r*Math.sin(alpha),h=r*Math.cos(alpha);
 return {alpha,half,h,edge:n*half,arc:pi*r}
}
function sectorPose(n,r,i,u){
 const {half,h}=sectorData(n,r),up=i<n/2,j=up?i:n-i-1;
 const left=-(n-1)*half/2,tx=left+(2*j+(up?0:1))*half;
 const dest=up?0:180,from=(i+.5)*360/n-90;
 const a=from*pi/180,space=Math.sin(pi*u)*r*.25;
 return {x:u*tx+space*Math.sin(a),y:u*h*(up ? .5 : -.5)-space*Math.cos(a),turn:from+u*(dest-from),up}
}
function fruitSlice(n,r,i){
 const {half:w,h}=sectorData(n,r),upper=i<n/2;
 const pulp=upper?'#ffb327':'#ff7848',peel=upper?'#ca6a00':'#b73926';
 const arc=`M${-w} ${-h}A${r} ${r} 0 0 1 ${w} ${-h}`;
 return `<path d="${arc}L0 0Z" fill="${pulp}" stroke="#fff8d9" stroke-width="${n>=32?1.2:2.8}" stroke-linejoin="round"/>
 <path d="${arc}" stroke="${peel}" fill="none" stroke-width="5"/>
 <path d="${arc}" transform="scale(.932)" stroke="#fff6bb" fill="none" stroke-width="${Math.min(5,r*.046)}"/>
 ${n<64?`<ellipse cy="${-r*.57}" rx="${Math.min(w*.16,5)}" ry="${r*.075}" fill="#fff6d8" transform="rotate(${n<16?-7:0})"/>`:''}
 ${n<=16?`<path d="M0 ${-r*.72}v${-r*.1}" stroke="#ffeb99" stroke-width="6" stroke-linecap="round" transform="rotate(${68/n})"/>`:''}`
}
function fruitProblem(l){
 const r=rand(l===2?4:2,10);
 return {l,r,small:l===2?rand(2,r-1):0}
}
function fruitArea({r,small=0}){return 314*(r*r-small*small)/100}
function citrusText(x,y,msg,size=32,color='#164937'){
 return `<text text-anchor="middle" x="${x}" y="${y}" font-size="${size}" style="fill:${color};stroke:#fff8e7;stroke-width:7px;stroke-linejoin:round;paint-order:stroke">${msg}</text>`
}
const leafPair=`<path d="M0 0Q-43 7-52-44Q-8-48 0 0" fill="#68b355"/><path d="M0 0Q10-72 79-60Q78-2 0 0" fill="#279962"/><path d="M-33-28L0 0 57-43" stroke="#b9e987" fill="none" stroke-width="4" stroke-linecap="round"/>`;
function miniFruit(){
 return group(67,79,.93,`${group(-3,-27,.58,leafPair,7)}<circle fill="#ffac2d" r="37" stroke="#df852b" stroke-width="4"/><path d="M-26-13q5-11 16-12" stroke-width="6" stroke-linecap="round" stroke="#fff4a5" fill="none"/>${face(1,0,1.12)}`,-8)+sparkle(125,42,13,'#ffbe28')+sparkle(24,123,11,'#ed7c36')
}
function measureFruit(r,d,tag){
 return `<path d="M${d?-r:0} 0H${r}" stroke="#15475d" stroke-dasharray="9 5" stroke-width="6"/><circle r="7" fill="#15475d"/>${citrusText(0,r+44,tag,34)}`
}
function sliceBoard(){
 const r=fruitSize(),n=cuts[slices];
 return `${miniFruit()}${group(822,361,.68,leafPair,76)}
 <g transform="translate(430 198)">
 ${repeat(n,i=>`<g class="slice">${fruitSlice(n,r,i)}</g>`)}
 <g id="rLine">${measureFruit(r,false,`半徑 ${citrusR} cm`)}</g>
 <g id="reference">${puzzleLegend(n,r)}</g></g>`
}
function puzzleLegend(n,r){
 const {arc,edge,h,half}=sectorData(n,r);
 const tags=recipe?['長 → πr','高 → r']:['上方橙皮 ＝ 半個圓周','接近半徑'];
 return `${recipe?`<rect x="${-arc/2}" y="${-r/2}" width="${arc}" height="${r}" fill="none" stroke="#127875" stroke-width="3.5" stroke-dasharray="8 7"/>`:''}
 <path d="M${-(edge+half)/2} -104v-15h${edge}v15" fill="none" stroke="#b46515" stroke-width="4" stroke-linecap="round"/>
 ${citrusText(0,-138,tags[0],33,'#9e4d00')}
 <path d="M${(edge+half)/2+15} ${-h/2}h13v${h}h-13" fill="none" stroke="#127875" stroke-width="4"/>
 ${citrusText((edge+half)/2+90,10,tags[1],26,'#08765e')}
 ${citrusText(0,157,recipe?'圓面積 ＝ π × r × r':'切得越細，越像長方形',36)}`
}
function fruitSize(){return 115+4*citrusR}
function updateSlices(){
 const n=cuts[slices],r=fruitSize();
 $$('.slice').forEach((el,i)=>{
  const {x,y,turn}=sectorPose(n,r,i,unfold);
  el.setAttribute('transform',`translate(${x} ${y}) rotate(${turn})`)
 });
 $('#rLine').setAttribute('opacity',Math.max(0,1-8*unfold));
 $('#reference').setAttribute('opacity',Math.max(0,8*(unfold-.875)));
 $('#unfold').value=Math.round(unfold*100);
 $('[data-act=arrange]').textContent=unfold===1?'還原圓形':'排成一行';
 $('#formulaResult').textContent=recipe?`面積 ≈ 3.14 × ${citrusR} × ${citrusR} = ${fruitArea({r:citrusR})} cm²`:'';
}
function fruitLook(){
 const c=state.challenge,{l,r,small}=fruitQ;
 const orange=(x,R,v,d)=>group(x,193,1,`<circle r="${R+3}" fill="#ffc137"/>${repeat(8,i=>group(0,0,1,fruitSlice(8,R,i),i*45+22.5))}${measureFruit(R,d,(d?'直徑 '+2*v:'半徑 '+v)+' cm')}`);
 const inside=!c?sliceBoard():`${l===2?'':miniFruit()}${orange(l===2?268:430,149,r,l===1)}${l===2?orange(637,149*small/r,small,false):''}`;
 stage.innerHTML=`<div class="fruitLab"><div class="boardC">${svg('0 0 860 410',inside,'orangeImage',c?'已知的圓':'等分的圓形橙片')}</div>
 <div class="fruitTools">
 ${c?`<div class="fruitAsk">${l===2?'兩圓面積相差多少？':'圓的面積是多少？'}<small>π 取 3.14</small></div>
 <div class="row answerC">${field('areaInput','面積',6,true)} cm² ${btn('check','檢查','btn primary')}</div>`:
 `<div class="row knife"><span>切成</span>${segment('cutFruit',cuts,slices,'等分數目')}<span>片</span></div>
 <div class="row sizeC">半徑 r ${stepper('fruitRadius',citrusR,2,10,'半徑')} cm</div>
 <div class="row sortC">${btn('arrange','排成一行','btn yellow')}<input type="range" aria-label="重排進度" id="unfold" min="0" max="100" value="0"></div>
 <div class="row recipe">${btn('formula',recipe?'收起公式':'看公式','btn primary','','',`aria-pressed="${recipe}"`)}</div><output id="formulaResult"></output>`}
 </div></div>`;
 if(!c)updateSlices()
}
function arrangeTo(target){
 const start=unfold;
 tween(1200,t=>{unfold=start+(target-start)*t;if(t===1)unfold=target;updateSlices()})
}
run({
 init(){stage.addEventListener('input',e=>{if(e.target.id==='unfold'){stopAnimation();unfold=+e.target.value/100;updateSlices()}})},
 newRound(l,c){fruitQ=c?fresh(()=>fruitProblem(l),fruitQ):{l:0,r:6}},
 reset(){unfold=0;recipe=false;slices=1;citrusR=fruitQ.r},
 draw:fruitLook,prompt:()=>['試用半徑計算。','先找出半徑。','大圓面積減小圓面積。'][state.level],
 action(k,n){
  if(k==='cutFruit'){stopAnimation();slices=n;drawAgain()}
  if(k==='fruitRadius'){stopAnimation();citrusR+=n;drawAgain()}
  if(k==='arrange')arrangeTo(unfold===1?0:1);
  if(k==='formula'){stopAnimation();recipe=!recipe;drawAgain();if(recipe&&unfold<1)arrangeTo(1)}
  if(k==='check'&&!state.solved){
   const v=numberOf('areaInput'),ans=fruitArea(fruitQ);
   if(!Number.isFinite(v))return feedback(false,'請填上面積。');
   if(Math.abs(v-ans)<1e-7){$('#areaInput').disabled=true;feedback(true,`答對了！約 ${ans} cm²。`)}
   else feedback(false,fruitQ.l===2?'分別計算，再求差。':fruitQ.l===1?'把直徑除以 2，才是半徑。':'3.14 要乘兩次半徑。')
  }
 },
 solution(){
  const {l,r,small}=fruitQ;
  return `<p>${l===1?`半徑 = ${r*2} ÷ 2 = ${r} cm`:'π 取 3.14'}</p>
   3.14 × ${r} × ${r} = ${fruitArea({r})}${small?`<br>3.14 × ${small} × ${small} = ${fruitArea({r:small})}<p>${fruitArea({r})} − ${fruitArea({r:small})} = ${fruitArea(fruitQ)}</p>`:''}<br>${small?'相差':'面積'}約 ${fruitArea(fruitQ)} cm²`
 }
})
