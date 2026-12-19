// Optional projection pen. It never changes the mathematical model.
let penMode=false, inkHue="red", currentInk=null;
function openInk(){
 penMode=true;
 $('#ink').setAttribute('aria-pressed','true');
 $('#chalkPalette').hidden=false;
 $('#inkLayer').classList.add('pencilOn');
 $('#classModes').hidden=penMode;;
}
function endInk(clear=false){
 penMode=false;
 $('#ink').setAttribute('aria-pressed','false');
 $('#chalkPalette').hidden=true;
 $('#inkLayer').classList.remove('pencilOn');
 if(clear)$('#inkLayer').replaceChildren();
 currentInk=null;
 $('#classModes').hidden=penMode;
}
function colourInk(c){
 inkHue=c;
 $$('[data-ink]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.ink===c)))
}
function initClassroom(){
 const sheet=$('#inkLayer');
 $('#ink').innerHTML=icon('pencil');
 $('#ink').onclick=()=>penMode?endInk():openInk();
 $('#chalkPalette').innerHTML=['red','blue','yellow','mask'].map((v,i)=>
   '<button data-ink="'+v+'" aria-label="'+['紅筆','藍筆','螢光筆','遮蓋數值'][i]+'" title="'+['紅筆','藍筆','螢光筆','拖出一個遮蓋範圍，關筆後按一下揭開'][i]+'">'+(i===3?icon('eyeoff',22):'<i></i>')+'</button>').join('')+
   '<button id="inkUndo" aria-label="復原上一筆" title="復原">'+icon('undo',22)+'</button>'+
   '<button id="inkClear" aria-label="清除全部標記" title="清除全部">'+icon('clear',21)+'</button>'+
   '<button id="inkDone" aria-label="完成標記" title="完成">'+icon('check',23)+'</button>';
 colourInk('red');
 $('#chalkPalette').onclick=e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.dataset.ink)colourInk(el.dataset.ink);
  if(el.id==='inkUndo')sheet.lastElementChild?.remove();
  if(el.id==='inkClear')sheet.replaceChildren();
  if(el.id==='inkDone')endInk();
 };
 const pt=e=>{const box=sheet.getBoundingClientRect();return [e.clientX-box.x,e.clientY-box.y]};
 const create=(tag,p={})=>{const a=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(p))a.setAttribute(k,v);return a};
 for(const type of ['touchstart','touchmove']){
  sheet.addEventListener(type,e=>{
   if(penMode&&e.touches.length===1&&e.cancelable)e.preventDefault()
  },{passive:false})
 }
 sheet.addEventListener('pointerdown',e=>{
  if(!penMode||currentInk||!e.isPrimary||e.button!==0)return;
  e.preventDefault();sheet.setPointerCapture(e.pointerId);
  const [x,y]=pt(e),cover=inkHue==='mask';
  let obj;
  if(cover){
   obj=create('rect',{rx:10,ry:10,x,y,width:1,height:1,fill:'#224365',stroke:'#ffffff','stroke-width':2,'class':'teacherMask',tabindex:0,role:'button','aria-label':'揭開遮蓋'});
   obj.addEventListener('click',()=>{if(!penMode)obj.remove()});
   obj.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')obj.remove()});
  }else{
   const col={red:'#d2153d',blue:'#1257d1',yellow:'#ffd422'}[inkHue];
   obj=create('path',{d:'M'+x+' '+y+'l.01 0',fill:'none',stroke:col,'stroke-linecap':'round','stroke-linejoin':'round','stroke-width':inkHue==='yellow'?25:5,opacity:inkHue==='yellow' ? .46 : 1})
  }
  sheet.append(obj);currentInk={obj,cover,x,y,id:e.pointerId}
 });
 const update=e=>{
  if(!currentInk||e.pointerId!==currentInk.id)return;
  const {obj,x,y,cover}=currentInk,[u,v]=pt(e);
  if(cover){
   for(const [k,value] of Object.entries({x:Math.min(x,u),y:Math.min(y,v),width:Math.abs(x-u),height:Math.abs(y-v)}))obj.setAttribute(k,value);
  }else obj.setAttribute('d',obj.getAttribute('d')+'L'+Math.round(u)+' '+Math.round(v));
 };
 sheet.addEventListener('pointermove',update);
 sheet.addEventListener('pointerup',e=>{
  if(!currentInk||e.pointerId!==currentInk.id)return;
  update(e);
  if(currentInk.cover&&(+currentInk.obj.getAttribute('width')<8||+currentInk.obj.getAttribute('height')<8))currentInk.obj.remove();
  currentInk=null
 });
 sheet.addEventListener('pointercancel',()=>{currentInk?.obj.remove();currentInk=null});
 document.addEventListener('keydown',e=>{
  if($('#dialog').open||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  if(penMode&&e.key==='Escape'){endInk();return}
 });
 // The ink layer uses physical screen coordinates. Do not leave a cover over an unrelated number.
 let last=sheet.getBoundingClientRect();
 new ResizeObserver(()=>{
  const box=sheet.getBoundingClientRect();
  if(Math.abs(box.width-last.width)>2||Math.abs(box.height-last.height)>2)sheet.replaceChildren();
  last=box
 }).observe(sheet);
}


function markModeURL(){
 const next=state.challenge?'#play':'';
 if(next===location.hash||location.protocol==='file:')return;
 // Avoid filling the Back stack, and tolerate restricted preview frames.
 try{history.replaceState(null,'',location.href.split('#')[0]+next)}catch{}
}
