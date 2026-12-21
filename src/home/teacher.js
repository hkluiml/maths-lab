const grade=y=>'小'+'〇一二三四五六'[y],q=$('#q'),yr=$('#year'),st=$('#strand'),show=$('#show'),list=$('#items');
const byID=new Map(apps.map(a=>[a.id,a])),byCode=new Map(units.map(u=>[u.code,u]));
const books=units.flatMap(u=>u.books.map(([b,j,t])=>{
 const exact=u.lessons?.[b+'-'+j];
 return {b,j,t,guide:exact?.guide,u:exact?{...u,apps:exact.apps}:u}
})).sort((x,y)=>x.u.year-y.u.year||'上下'.indexOf(x.b[1])-'上下'.indexOf(y.b[1])||x.j-y.j);
const initQuery=new URL(location.href).searchParams;
let mode=['tools','books'].includes(initQuery.get('view'))?initQuery.get('view'):'map';
const labels={
 map:['coverage','項','97 項包括五個範疇的 79 個單位、6 個進階學習單位和 12 個增潤課題。配對只代表相關目標。'],
 tools:['tools','件','按教具名稱查看目標、操作和易錯處。按「課程依據」查看測試狀態的說明。'],
 books:['contents','課','小一 34 課各有課堂提問及按課題選配的教具。其餘年級列出同一課程單位的相關教具，選用前請核對目標。']
};
function sources(){
 modal(`<h2>課程依據</h2>
 <p>以教育局現行的《小學數學科學習內容》（2017，2026 年 11 月更新）為準，配對六級教材目錄。時數屬參考，頁碼指書內起頁。增潤課題供選用，探索與研究融入其他課題。</p>
 <a target="_blank" rel="noopener" href="https://www.edb.gov.hk/tc/curriculum-development/kla/ma/curr/index2.html">教育局課程文件</a>
 <a target="_blank" rel="noopener" href="https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/curr/pmc2017_tc_20261125.pdf">小學數學科學習內容</a>
 <h3>高小數學建模</h3><p>小四至小六可於 2026/27、2027/28 學年試行，2028/29 學年起落實，每級每學年約 2 至 3 小時，運用現有課題。</p>
 <a href="https://applications.edb.gov.hk/circular/upload/EDBC/EDBC26018C.pdf" target="_blank" rel="noopener">通告第 18/2026 號第 5、6 段</a>
 <h3>怎樣閱讀</h3>
 <p>目標為摘要。易錯處和學習難點是備課時可驗證的想法，可先聆聽學生的解釋。原站配對只作索引，兩站獨立。</p>
 <h3>教具狀態</h3><ol><li>開發中</li><li>待測試</li><li>已通過 AI 測試（數學案例及模擬裝置操作）</li><li>已獲本人批准（只由呂文樂本人試用後確認）</li></ol>
 <p>瀏覽器模擬結果不代表實機測試或學習成效。</p>
 <a target="_blank" rel="noopener" href="https://github.com/hkluiml/maths-lab/blob/main/notes/sources.md">資料來源與界線</a>
 <a target="_blank" rel="noopener" href="https://github.com/hkluiml/maths-lab/blob/main/notes/p2-inventory.md">小二盤點</a>
 <a target="_blank" rel="noopener" href="https://github.com/hkluiml/maths-lab/tree/main/evidence">測試證據</a>`)
}
const dl=rows=>'<dl>'+rows.map(([n,v])=>`<dt>${n}</dt><dd>${v}</dd>`).join('')+'</dl>';
function link(a,download=false){
 return `<a class="btn primary" href="apps/${a.id}/index.html" data-open="${a.id}">${imageLabel('play',a.title)}</a>`+(download?`<a class="chip" href="apps/${a.id}/index.html" download="${a.title}.html">${imageLabel('download','單頁')}</a>`:'')
}
function entry(k,t,s,body){
 return `<details><summary><span class="code">${k}</span><b>${t}</b>${s}${icon('down',20)}</summary><div class="detail">${body}</div></details>`
}
function unit(u,b){
 const badge=u.apps.length?`<small class="ok">${u.apps.length} 件教具</small>`:u.prior?'<small class="prior">原站已有</small>':'<small class="crumb">未配對</small>';
 const ref=`<p class="ref">${b?u.code+' '+u.name+' · ':''}${grade(u.year)} · ${u.strand} · 第 ${u.page} 頁 · ${u.hours==='-'?'選用':u.hours+' 小時'}</p>`;
 const teach=dl([['學習目標',u.goal],['可能誤解',u.trap],['學習難點',u.load],['示範與追問',u.teach],['選用建議',u.choice],['教材對照',u.books.map(([t,j,n])=>`${t} 第${j}課　${n}`).join('<br>')||'跨課題安排']]);
 const links=u.apps.length?`<div class="toolrow">${u.apps.map(i=>link(byID.get(i))).join('')}</div>`:'';
 if(b?.guide)return entry(b.b,`第${b.j}課　${b.t}`,badge,ref+links+
   dl([['本課提問',escapeHTML(b.guide)],['單位目標',u.goal],['可能誤解',u.trap],['學習難點',u.load],['選用建議',u.choice]]));
 const prior=u.prior?`<div class="stub">${u.prior} · <a target="_blank" rel="noopener" href="https://github.com/hkluiml/maths-lab/blob/main/notes/p2-inventory.md">查閱已有教具</a></div>`:'';
 return entry(b?b.b:u.code,b?`第${b.j}課　${b.t}`:u.name,badge,ref+teach+prior+links)
}
function app(a){
 return entry(a.years.map(grade).join(' · '),a.title,`<small class="state">${a.status}</small>`,
 dl([['課題',a.topic],['課程單位',a.units.map(k=>k+' '+byCode.get(k).name).join('、')],['學習目標',hintText(a.objective)],['操作',a.activity],['易錯處',hintText(a.trap)],['挑戰',a.levels.join(' · ')]])+`<div class="toolrow">${link(a,true)}</div>`)
}
function render(){
 $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 show.hidden=mode==='tools';
 const [file,n,note]=labels[mode],words=q.value.normalize('NFKC').trim().toLowerCase().split(/\s+/);
 const match=s=>words.every(w=>s.normalize('NFKC').toLowerCase().includes(w));
 const valid=u=>(!yr.value||+yr.value===u.year)&&(!st.value||st.value===u.strand);
 const filter=u=>valid(u)&&(!show.value||(show.value==='new'?u.apps.length:show.value==='old'?u.prior:!u.apps.length&&!u.prior));
 const bag=u=>[grade(u.year),u.code,u.name,u.strand,u.goal,...u.apps.map(i=>byID.get(i).title)].join(' ');
 let html=[];
 if(mode==='map')html=units.filter(u=>filter(u)&&match(bag(u)+' '+u.books.map(([t,j,s])=>t+' 第'+j+'課 '+s).join(' '))).map(u=>unit(u));
 if(mode==='books')html=books.filter(b=>filter(b.u)&&match(bag(b.u)+' '+b.b+'第'+b.j+'課 '+b.t+' '+(b.guide||''))).map(b=>unit(b.u,b));
 if(mode==='tools')html=apps.filter(a=>a.units.some(k=>valid(byCode.get(k)))&&match([a.title,a.topic,a.keywords,a.objective,...a.units.map(k=>bag(byCode.get(k)))].join(' '))).map(app);
 $('#count').textContent=`共 ${html.length} ${n}`;
 const first=mode==='books'&&yr.value==='1';
 $('#csv').href='data/'+(first?'primary1':file)+'.csv';$('#csv').innerHTML=imageLabel('download',first?'小一 CSV':'完整 CSV');
 $('#note').textContent=note;
 list.innerHTML=html.join('')||'<p class="no"><button class="btn primary" data-all>清除篩選</button></p>';
}
$('#home').innerHTML=imageLabel('home','探索島');$('#sources').innerHTML=imageLabel('book','課程依據');
$('#finder').insertAdjacentHTML('afterbegin',icon('search',22));
yr.add(new Option('所有年級',''));for(let i=1;i<=6;i++)yr.add(new Option(grade(i),i));
st.add(new Option('所有範疇',''));for(const name of new Set(units.map(u=>u.strand)))st.add(new Option(name,name));
if(/^[1-6]$/.test(initQuery.get('grade')))yr.value=initQuery.get('grade');
function gradeQuery(){
 if(location.protocol==='file:')return;
 const url=new URL(location.href);
 if(yr.value)url.searchParams.set('grade',yr.value);else url.searchParams.delete('grade');
 if(mode==='map')url.searchParams.delete('view');else url.searchParams.set('view',mode);
 history.replaceState(history.state,'',url)
}
q.oninput=render;
for(let el of [yr,st,show])el.onchange=()=>{gradeQuery();render()};
$('#sources').onclick=sources;
document.addEventListener('click',e=>{
 const a=e.target.closest('button,a');if(!a)return;
 const d=a.dataset;
 if(d.mode){mode=d.mode;gradeQuery();q.value='';show.value='';render()}
 if('all'in d){q.value=yr.value=st.value=show.value='';gradeQuery();render()}
 if(d.open)cache.use(d.open)
});
render()
