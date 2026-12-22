"""Additional WebKit checks with the landscape display partially occupied by browser chrome.
No device claims. See verify.py for functional tests with real taps and drag sequences.
"""
from verify import *
SIZES=[(1024,665),(1133,744),(1180,704),(1194,834),(1366,1024)]
SCAN=r"""async data=>{
 const q=s=>document.querySelector(s),failures=[],small=new Set(),details=[];
 const settle=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(true)));
 async function read(name){
  if(name==='explore'||name==='pen'||name==='challenge')await settle();
  const r=document.documentElement, w=r.scrollWidth-innerWidth,h=r.scrollHeight-innerHeight;
  const controls=[...document.querySelectorAll('.top button,.top a,.top h1,#stage button,#stage input,#stage select,#rail button,#msg')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden');
  const title=e=>e.id||e.getAttribute('aria-label')||e.textContent.trim().slice(0,10)||e.dataset.act||e.tagName;
  const errors=[];
  if(w>1||h>1)errors.push('overflow '+w+' x '+h);
  for(const [i,e] of controls.entries()){
   const a=e.getBoundingClientRect();
   if(a.left< -1||a.right>innerWidth+1||a.top< -1||a.bottom>innerHeight+1)errors.push('outside '+title(e));
   if(e.matches('a,button,input,select')&&(a.width<43.5||a.height<43.5)){
    const tag=title(e)+' '+Math.round(a.width)+'×'+Math.round(a.height);
    small.add(tag);if(e.closest('.top'))errors.push('small top '+tag)
   }
   const hit=document.elementFromPoint(a.x+a.width/2,a.y+a.height/2);
   if(!(name==='pen'&&hit?.id==='inkLayer')&&!e.disabled&&e.matches('a,button,input,select')&&hit&&!e.contains(hit))errors.push('hidden '+title(e)+' behind '+title(hit));
   for(const b of controls.slice(i+1)){
    if(e.contains(b)||b.contains(e))continue;
    const box=b.getBoundingClientRect();
    if(Math.min(box.right,a.right)-Math.max(box.left,a.left)>4&&Math.min(box.bottom,a.bottom)-Math.max(box.top,a.top)>4)errors.push('overlap '+title(e)+' / '+title(b))
   }
  }
  if(name!=='pen'&&['#explore','#challenge'].some(s=>!q(s).offsetWidth))errors.push('missing modes');
  if(q('#lessonNav'))errors.push('unexpected navigation');
  if(errors.length)failures.push([name,...errors]);
  details.push(controls.length)
 }
 await document.fonts.ready;
 q('#explore').click();
 q('#reset').click();
 await read('explore');
 q('#ink').click();
 await read('pen');
 q('#inkDone').click();
 q('#challenge').click();
 await read('challenge');
 for(let l=1;l<data.levels.length;l++){
  q('#level').click();
  q('[data-act="chooseLevel"][data-n="'+l+'"]').click();
  await read('level-'+(l+1))
 }
 return {failures,small:[...small],views:details.length,controls:details.reduce((a,b)=>a+b,0)}
}"""
def main():
    data=json.loads((DOCS/'data/tools.json').read_text())
    folder=EVIDENCE/'landscape'
    folder.mkdir(parents=True,exist_ok=True)
    TEMP.mkdir(exist_ok=True)
    junior='--primary1' in sys.argv
    args=[s for s in sys.argv[1:] if s!='--primary1']
    if junior:data=[{**a,**a['primary1']} for a in data if a.get('primary1')]
    batch=[a for a in data if not args or a['id'] in args]
    assert len(set(args))==len(batch) if args else bool(data)
    failures={}
    with site() as base,sync_playwright() as pw:
        browser=pw.webkit.launch()
        for a in batch:
            key=a['id']
            p=browser.new_page(has_touch=True,reduced_motion='reduce',locale='zh-HK',viewport=dict(zip(['width','height'],SIZES[0])))
            t=Test(p,a,'tablet')
            p.goto(base+'apps/'+key+'/'+('?grade=1' if junior else ''))
            if junior:key+='-primary1'
            p.wait_for_selector('#stage > *',state='attached')
            sizes={}
            for w,h in SIZES:
                p.set_viewport_size({'width':w,'height':h})
                record=p.evaluate(SCAN,a)
                sizes[f'{w}x{h}']=record
                if record['failures']:
                    failures.setdefault(key,{})[str(w)]=record['failures']
            errors=t.errors+t.console
            if errors:failures.setdefault(key,{})['errors']=errors
            if key not in failures:
                evidence=dict(browser='WebKit '+browser.version,date_utc=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),status='PASS',screens=sizes,errors=errors)
                (folder/(key+'.json')).write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
            print(key,'FAIL '+str(failures[key])[:450] if key in failures else 'OK',list(sizes.values())[0]['small'][:7],flush=True)
            p.close()
        browser.close()
    (TEMP/('landscape-'+batch[0]['id']+('-primary1' if junior else '')+'.json')).write_text(json.dumps(failures,ensure_ascii=False,indent=2))
    if failures:sys.exit(1)
if __name__=='__main__':main()
