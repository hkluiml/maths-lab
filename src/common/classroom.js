// UI for the teacher at the projector. Only the local demonstration state is shared.
let sceneNumber=-1, penMode=false, inkHue='red', currentInk=null;
const lessonKey=n=>n>=0?'#demo-'+(n+1):'';
function showNavigator(){
 $('#lessonNav').hidden=state.challenge||penMode||!info.scenes.length;
 $('#classModes').hidden=penMode;
 $('#controlBar').classList.toggle('following',sceneNumber>=0&&!state.challenge);
 if(state.challenge||!info.scenes.length)return;
 const data=info.scenes,n=sceneNumber;
 $('#chooseScene').innerHTML=(n<0?'示範':'<small>'+(n+1)+'/'+data.length+'</small><span>'+escapeHTML(data[n][0])+'</span>')+icon('down',17);
 $('#chooseScene').title=n<0?'選擇示範例子':data[n][1];
 $('#goBack').hidden=n<0;
 $('#goBack').disabled=n<0;
 $('#goNext').disabled=n===data.length-1;
 $('#goNext').title=n===data.length-1?'最後一步':'下一步 · '+data[n+1][0];
 $('#goBack').title=n<=0?'自由示範':'上一步 · '+data[n-1][0];
}
function sceneMenu(){
 const rows=info.scenes.map(([name,question],i)=>
  '<button class="lessonRow" data-act="toScene" data-n="'+i+'" aria-pressed="'+(sceneNumber===i)+'"><span>'+(i+1)+'</span><div><b>'+escapeHTML(name)+'</b><p>'+escapeHTML(question)+'</p></div>'+icon('forward',20)+'</button>').join('');
 modal('<h2>'+escapeHTML(info.topic)+'</h2><div class="sceneList">'+rows+'</div>'+
  '<div class="row wrap jumpRow">'+btn('toScene','自由示範','chip',-1)+
  btn('replay',imageLabel('reset','重播這一步'),'chip',0,'',sceneNumber<0?'disabled':'')+'</div>'+
  '<p class="sceneHelp">用左右箭嘴或簡報遙控器逐步示範。可直接在圖上繼續操作。</p>','sceneModal');
}
function goScene(n){
 if(n<-1||n>=info.scenes.length)return;
 closeModal();
 endInk(true);
 sceneNumber=n;state.challenge=false;
 startRound();
 if(n!==-1)present(n);
 showNavigator();
}
function openInk(){
 penMode=true;
 $('#ink').setAttribute('aria-pressed','true');
 $('#chalkPalette').hidden=false;
 $('#inkLayer').classList.add('pencilOn');
 showNavigator();
}
function endInk(clear=false){
 penMode=false;
 $('#ink').setAttribute('aria-pressed','false');
 $('#chalkPalette').hidden=true;
 $('#inkLayer').classList.remove('pencilOn');
 if(clear)$('#inkLayer').replaceChildren();
 currentInk=null;
 showNavigator()
}
function colourInk(c){
 inkHue=c;
 $$('[data-ink]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.ink===c)))
}
function initClassroom(){
 const sheet=$('#inkLayer');
 $('#goBack').innerHTML=icon('back',23);
 $('#goNext').innerHTML=icon('forward',24);
 $('#goBack').onclick=()=>goScene(sceneNumber-1);
 $('#goNext').onclick=()=>goScene(sceneNumber+1);
 $('#chooseScene').onclick=sceneMenu;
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
  if(e.target.closest?.('input,select,textarea,[role=slider],[contenteditable=true],[data-pin],[data-tower]'))return;
  if(state.challenge||penMode||e.defaultPrevented||gesture)return;
  if(['ArrowRight','PageDown','ArrowLeft','PageUp'].includes(e.key)){
   e.preventDefault();goScene(sceneNumber+(['ArrowRight','PageDown'].includes(e.key)?1:-1))
  }
 });
 // The ink layer uses physical screen coordinates. Do not leave a cover over an unrelated number.
 let last=sheet.getBoundingClientRect();
 new ResizeObserver(()=>{
  const box=sheet.getBoundingClientRect();
  if(Math.abs(box.width-last.width)>2||Math.abs(box.height-last.height)>2)sheet.replaceChildren();
  last=box
 }).observe(sheet);
}

