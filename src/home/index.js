const cn='零一二三四五六',yearText=y=>y?'小'+cn[y]:'全部';
const selectYear=$('#years'),strands=$('#strands'),topic=$('#topic'),search=$('#find input'),cards=$('#cards');
const yearColors=['#13796f','#d5483d','#ae5b10','#397e3b','#1476a7','#7054b8','#b54476'];
function curriculum(a,subject='',grade=year){
 return a.units.filter(k=>(!grade||+k[0]===grade)&&(!subject||topics[k][0]===subject));
}
let saved=new Set(cache.read('stars')),recent=cache.read('recent');
let year=0,mode='',phrase='';
function hero(){
 const sign=(x,y,z,r,c,s)=>group(x,y,z,`<rect x="-30" y="-26" width="60" height="60" rx="16" fill="#276889" opacity=".25"/><rect x="-30" y="-30" width="60" height="60" rx="16" fill="${c}" stroke="white" stroke-width="4"/><text text-anchor="middle" y="17" font-size="49" style="fill:white">${s}</text>`,r);
 const lighthouse=`<path d="M-19 0-11-84H11L19 0Z" fill="#fff8e4" stroke="#ae5a40" stroke-width="2"/>
 <path d="M-17-19-14-40H14L17-19ZM-14-52-11-72H11L14-52Z" fill="#fe7251"/>
 <rect x="-15" y="-106" width="30" height="24" rx="3" fill="#fff59d" stroke="#486486" stroke-width="4"/>
 <path d="M-19-109 0-126 19-109Z" fill="#fb6553" stroke="#bc413b" stroke-width="3"/>
 <path d="M-24-82H24" stroke="#486486" stroke-width="6" stroke-linecap="round"/><rect x="-5" y="-16" width="10" height="20" rx="5" fill="#455574"/>`;
 $('.heroPic').innerHTML=svg('0 0 1400 340',`
 ${cloud(66,144,1.55,'#ecfbff')}${cloud(716,86,1.18,'#f3ffffba')}${cloud(1280,164,1.92,'#ffffffbd')}
 <path d="M687 187C774 75 926 282 1073 171Q1230 40 1345 124" stroke="#fff" stroke-width="4" stroke-dasharray="7 14" stroke-linecap="round" fill="none" opacity=".8"/>
 <g transform="translate(1241 232)">
 <path d="M-165 0Q-142-31-97-29Q-69-82 0-41Q44-68 93-20Q138-30 172 3Z" fill="#3fbb93"/>
 ${group(-47,-27,.9,lighthouse)}${palm(74,-6,.9,14)}${palm(29,-4,.62,-15)}
 <path d="M-190 10Q-130-20-66-16Q90-28 188 12Z" fill="#ffdc83"/><ellipse cy="14" rx="194" ry="7" fill="white" opacity=".75"/></g>
 <g transform="translate(60 274)">
 ${palm(7,2,1.13,-15)}${palm(69,8,.7,15)}
 <path d="M-172 18Q-19-34 143 23Z" fill="#ffdc84"/><path d="M-139 12Q-65-23 7-10Q9-28 32-17Q60-33 85 5Z" fill="#38b883"/>
 </g>
 <g class="sailing">${group(924,196,.95,redBoat(),-3)}</g>
 ${sign(685,155,.88,14,'#ed6182','×')}${sign(1037,95,.62,16,'#756be3','÷')}${sign(786,74,.67,-12,'#ff993c','+')}
 ${sparkle(749,117,13)}${sparkle(561,45,14)}${sparkle(158,109,17)}${sparkle(1090,171,15)}${sparkle(703,245,12)}
 <g stroke="#3385a3" stroke-width="4" stroke-linecap="round" fill="none"><path d="M1104 128q9-10 19 0 6-15 19-9M1146 94q5-8 14-1 5-10 14-6"/></g>
 <g fill="none" stroke="#c6fff6" opacity=".9" stroke-width="5" stroke-linecap="round">${repeat(14,i=>`<path d="M${(i*407)%1360} ${253+i*13%62}q15-9 29 0t32 0"/>`)}</g>
 `);
 $('#find i').innerHTML=icon('search',25);
 $('#stars').innerHTML=imageLabel('star','收藏');
 $('#recent').innerHTML=imageLabel('recent','最近使用');
 $('#teachers').innerHTML=imageLabel('help','教師專區');
}
function fillSelect(select,all,items){
 const prior=select.value,opts=[new Option(all,'')];
 for(const v of new Set(items))opts.push(new Option(v,v));
 select.replaceChildren(...opts);
 select.value=items.includes(prior)?prior:'';
}
const lessonMenu=new Map(),byId=new Map(apps.map(a=>[a.id,a]));
const scope=()=>year||lessonMenu.get(topic.value)?.year||0;
function fillLessons(){
 const prior=topic.value,groups=new Map(),labels=new Map();
 lessonMenu.clear();
 topic.replaceChildren(new Option('所有課題',''));
 for(const item of lessonItems){
  if(year&&item.year!==year)continue;
  if(strands.value&&strands.value!=='探索與研究'&&!item.strands.includes(strands.value))continue;
  const ids=item.apps.filter(id=>curriculum(byId.get(id),strands.value,item.year).length);
  if(!ids.length)continue;
  const name=item.year+item.label;
  if(labels.has(name)){
   const other=labels.get(name);
   other.apps.push(...ids);other.keys.push(item.key);
   continue
  }
  const entry={...item,apps:ids,keys:[item.key]};
  labels.set(name,entry);lessonMenu.set(item.key,entry);
  if(!year&&!groups.has(item.year)){
   const group=document.createElement('optgroup');
   group.label=yearText(item.year);
   groups.set(item.year,group);topic.append(group)
  }
  (year?topic:groups.get(item.year)).append(new Option(item.label,item.key))
 }
 topic.value=lessonMenu.has(prior)?prior:'';
 topic.title=lessonMenu.get(topic.value)?.label||'所有課題'
}
function lessonApp(a){
 if(scope()!==1||!a.primary1)return a;
 return {...a,...a.primary1,units:a.units.filter(k=>k[0]==='1'),years:[1]}
}
function filters(){
 selectYear.innerHTML=repeat(7,y=>`<button data-year="${y}" style="--yc:${yearColors[y]}" aria-pressed="${y===year}">${yearText(y)}</button>`);
 const eligible=apps.filter(a=>!year||a.years.includes(year));
 fillSelect(strands,'所有範疇',eligible.flatMap(a=>curriculum(a).map(k=>topics[k][0])));
 fillLessons()
}
function active(){
 const match=lessonMenu.get(topic.value),grade=scope();
 const q=phrase.normalize('NFKC').toLowerCase().replace(/第\s*(\d+)\s*課/gu,'第$1課').split(/\s+/u).filter(Boolean);
 const words=new Map();
 if(q.length)for(const item of lessonItems){
  if(grade&&item.year!==grade||match&&!match.keys.includes(item.key))continue;
  if(strands.value&&strands.value!=='探索與研究'&&!item.strands.includes(strands.value))continue;
  const title=item.label.replace('　',''),book=item.key.split('-')[0];
  for(const id of item.apps)words.set(id,(words.get(id)||'')+' '+book+title+' '+yearText(item.year)+title)
 }
 const a=apps.map(lessonApp).filter(a=>{
  if(mode==='stars'&&!saved.has(a.id)||mode==='recent'&&!recent.includes(a.id))return false;
  const unitKeys=curriculum(a,strands.value,grade);
  if(!unitKeys.length||match&&!match.apps.includes(a.id))return false;
  if(!q.length)return true;
  let bag=[a.title,a.topic,a.keywords,a.objective,a.activity,words.get(a.id)||'',...unitKeys.flatMap(k=>[k,...topics[k],yearText(+k[0]),'p'+k[0],'小'+k[0]])].join(' ').normalize('NFKC').toLowerCase();
  return q.every(t=>bag.includes(t))
 });
 return mode==='recent'?a.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id)):a;
}
function route(a){return 'apps/'+a.id+'/index.html'+(scope()===1&&a.primary1?'?grade=1':'')}
const drawnCovers=new Map();
function cover(a){
 if(!drawnCovers.has(a.id))drawnCovers.set(a.id,svg('0 0 360 190',covers[a.id](),'cover'));
 return drawnCovers.get(a.id)
}
const coverWatch=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
 for(const entry of entries){
  const tile=entry.target;
  if(!entry.isIntersecting||!tile.isConnected)continue;
  const app=apps.find(a=>a.id===tile.dataset.waiting);
  if(app){
   tile.insertAdjacentHTML('afterbegin',cover(app));
   tile.removeAttribute('data-waiting')
  }
  coverWatch.unobserve(tile)
 }
},{rootMargin:'490px 0px'});
function school(a){return a.years.map(yearText).join(' · ')}
function drawCards(){
 const list=active();
 $('#teachers').href='teacher.html'+(year?'?grade='+year:'');
 $('#stars').setAttribute('aria-pressed',mode==='stars');
 $('#recent').setAttribute('aria-pressed',mode==='recent');
 const bar=$('#resultBar');
 bar.hidden=!(mode||year||phrase||strands.value||topic.value);
 bar.innerHTML=`<span>${mode==='recent'?'最近使用':mode==='stars'?'我的收藏':year?yearText(year):'搜尋結果'}　${list.length} 件</span><button id="clear" class="chip">${icon('close',18)} 顯示全部</button>`;
 $('#resultCount').textContent=`共有 ${list.length} 件教具`;
 coverWatch?.disconnect();
 cards.innerHTML=list.map((a,i)=>`<article class="portalCard" data-id="${a.id}">
 <a class="openApp" href="${route(a)}" data-open="${a.id}" aria-label="開啟${a.title}">
  <div class="picture"${i<6||!coverWatch?'':` data-waiting="${a.id}"`}>${i<6||!coverWatch?cover(a):''}<span class="gradeTag" style="color:${yearColors[a.years[0]]}">${school(a)}</span></div>
  <div class="nameBox"><h2>${a.title}</h2><span>${a.topic}</span></div>
 </a>
 <button class="mark round" data-star="${a.id}" aria-label="收藏${a.title}" aria-pressed="${saved.has(a.id)}">${icon('star',24)}</button>
 <button class="peek" data-preview="${a.id}" aria-label="預覽${a.title}" title="預覽及學習目標">${imageLabel('eye','預覽')}</button>
 </article>`).join('')||
 `<div class="empty">${svg('-105 -108 210 191',panda(0,0,.98,{rot:-9}))}<h2>${mode==='stars'&&!saved.size?'按星星收藏喜愛的教具':mode==='recent'&&!recent.length?'開啟過的教具會放在這裏':'找不到相符的教具'}</h2>
 <button class="btn primary" data-all>顯示全部</button></div>`;
 if(coverWatch)$$('[data-waiting]',cards).forEach(el=>coverWatch.observe(el));
 try{sessionStorage.setItem('lab.filters.m2',JSON.stringify({year,mode,phrase,s:strands.value,t:topic.value}))}catch{}
}
function preview(a){
 modal(`<h2>${a.title}</h2><div class="sample"><iframe src="${route(a)}" title="${a.title}操作預覽" loading="eager" tabindex="-1" inert></iframe></div>
 <p class="previewMeta">${school(a)} · ${a.units.join('、')}　${a.status}</p>
 <p>${a.objective}</p><div class="row wrap go">
 <a class="chip" href="${route(a)}" download="${a.title}${scope()===1&&a.primary1?'-小一':''}.html">${imageLabel('download','下載')}</a>
 <a class="btn primary" href="${route(a)}" data-open="${a.id}">${imageLabel('play','開啟教具')}</a></div>`,'preview');
}
function writeGrade(){
 if(location.protocol==='file:')return;
 const url=new URL(location.href);
 if(year)url.searchParams.set('grade',String(year));else url.searchParams.delete('grade');
 history.replaceState(history.state,'',url)
}
function resetFilters(m=''){
 mode=m;year=0;writeGrade();phrase=search.value=topic.value=strands.value='';filters();drawCards()
}
function initHome(){
 hero();
 for(const el of [topic,strands]){
  el.parentElement.insertAdjacentHTML('beforeend',icon('down',18));
  el.onchange=()=>{if(el===strands)fillLessons();else topic.title=lessonMenu.get(topic.value)?.label||'所有課題';drawCards()}
 }
 try{
  const gradeLink=new URL(location.href).searchParams.get('grade');
  let f=JSON.parse(sessionStorage.getItem('lab.filters.m2'));
  if(/^[1-6]$/.test(gradeLink)){
   const previous=lessonItems.find(it=>it.key===f?.t&&it.year===+gradeLink);
   // App home links return to index.html. A direct ?grade=N at the site root starts afresh.
   if(!previous||!location.pathname.endsWith('/index.html'))f={year:+gradeLink}
  }
  if(f&&Number.isInteger(f.year)&&f.year>=0&&f.year<7){
   year=f.year;mode=['stars','recent'].includes(f.mode)?f.mode:'';phrase=search.value=String(f.phrase||'').slice(0,80);
   filters();strands.value=f.s||'';filters();topic.value=f.t||''
  }
 }catch{}
 filters();drawCards();
 $('#stars').onclick=()=>resetFilters(mode==='stars'?'':'stars');
 $('#recent').onclick=()=>resetFilters(mode==='recent'?'':'recent');
 search.oninput=()=>{phrase=search.value.trim();drawCards()};
 $('#dialog').addEventListener('close',()=>$('#modalContent').replaceChildren());
 document.addEventListener('click',e=>{
  const el=e.target.closest('button,a');if(!el)return;
  const d=el.dataset;
  if(d.year!==undefined){
   year=+d.year;writeGrade();strands.value=topic.value='';filters();drawCards();
   if(e.detail===0)$(`[data-year="${year}"]`).focus()
  }
  if(el.id==='clear'||'all'in d)resetFilters();
  if(d.star){
   saved.has(d.star)?saved.delete(d.star):saved.add(d.star);
   cache.put('stars',[...saved]);
   el.setAttribute('aria-pressed',String(saved.has(d.star)));
   if(mode==='stars')drawCards();
  }
  if(d.preview)preview(lessonApp(apps.find(a=>a.id===d.preview)));
  if(d.open)cache.use(d.open)
 });
 addEventListener('pageshow',e=>{if(e.persisted){recent=cache.read('recent');saved=new Set(cache.read('stars'));drawCards()}});
}
initHome();
