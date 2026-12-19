"""Run with python3 tests/verify.py [app-ids]. Uses only docs/ via a loopback server."""
import contextlib, datetime, functools, http.server, io, json, os, subprocess, sys, threading, time, traceback
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import flows, importlib, classroom
ROOT=Path(__file__).resolve().parents[1]
DOCS=ROOT/'docs'
EVIDENCE=ROOT/'evidence'
TEMP=ROOT/'test-output'
MATRIX={'desktop':('chromium',1280,720,False),'tablet':('webkit',1024,768,True),'ipad-touch':('chromium',1180,820,True)}
class Server(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
@contextlib.contextmanager
def site():
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Server,directory=str(DOCS))) as srv:
        thread=threading.Thread(target=srv.serve_forever,daemon=True)
        thread.start()
        try:yield f'http://127.0.0.1:{srv.server_port}/'
        finally:srv.shutdown()

class Test:
    def __init__(self,page,meta,view):
        self.p=page
        self.view=view
        self.meta=meta
        self.errors=[]
        self.layout=[]
        self.assertions=0
        self.touches=0
        self.console=[]
        self.p.set_default_timeout(3800)
        self.p.on('pageerror',lambda exc:self.errors.append(str(exc)))
        self.p.on('console',lambda msg:self.console.append(msg.text[:250]) if msg.type=='error' else None)
        self.p.on('response',lambda r:self.errors.append(str(r.status)+' '+r.url[:150]) if r.status>=400 else None)
        self.p.on('requestfailed',lambda r:self.errors.append(str(r.failure)+' '+r.url[:140]))
    def loc(self,s):return self.p.locator(s).first
    def text(self,s):return self.loc(s).inner_text().strip()
    def value(self,s):return self.loc(s).input_value()
    def attr(self,s,k):return self.loc(s).get_attribute(k)
    def count(self,s):return self.p.locator(s).count()
    def wait(self,s):self.loc(s).wait_for(state='visible')
    def click(self,s):
        if self.view=='desktop':self.loc(s).click()
        else:
            self.loc(s).tap()
            self.touches+=1
    def key(self,s,k):self.loc(s).press(k)
    def fill(self,s,v):self.loc(s).fill(str(v))
    def drag(self,a,b,sx=.5,tx=.5,sy=.5,ty=.5):
        self.loc(a).scroll_into_view_if_needed()
        r=self.loc(a).bounding_box()
        u=self.loc(b).bounding_box()
        x,y=r['x']+r['width']*sx,r['y']+r['height']*sy
        x2,y2=u['x']+u['width']*tx,u['y']+u['height']*ty
        if self.view=='ipad-touch':
            c=self.p.context.new_cdp_session(self.p)
            def touch(k,pts):c.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':pts})
            touch('touchStart',[dict(x=x,y=y)])
            for i in range(1,7):touch('touchMove',[dict(x=x+(x2-x)*i/6,y=y+(y2-y)*i/6)])
            touch('touchEnd',[])
            self.touches+=1
            c.detach()
        else:
            self.p.mouse.move(x,y)
            self.p.mouse.down()
            self.p.mouse.move(x2,y2,steps=7)
            self.p.mouse.up()
    def eq(self,actual,expected):
        self.assertions+=1
        assert actual==expected,(actual,expected)
    def ok(self,test,reason='check failed'):
        self.assertions+=1
        assert test,reason
    def tone(self,good):
        self.eq(self.attr('#msg','data-tone'),'ok' if good else 'try')
        self.ok(len(self.text('#msg'))>0)
    def level(self,n):
        self.click('#level')
        self.click(f'[data-act=chooseLevel][data-n="{n}"]')
        self.ok(self.meta['levels'][n] in self.text('#level'))
    def challenge(self):
        self.click('#challenge')
        self.wait('#rail')
        self.inspect('challenge')
        self.click('#answer')
        self.ok(bool(self.text('#solution')))
        self.click('[data-act=hideAnswer]')
        self.eq(self.p.locator('dialog[open]').count(),0)
        self.click('#reset')
        self.eq(self.attr('#msg','data-tone'),'')
    def next(self):
        self.eq(self.text('#next'),'下一題')
        self.click('#next')
        self.eq(self.text('#next'),'換題')
        self.eq(self.attr('#msg','data-tone'),'')
    def inspect(self,part):
        self.p.evaluate("document.fonts.ready")
        self.p.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))")
        shape=self.p.evaluate("""()=>{
          const visible=e=>e.getClientRects().length&&!e.hidden&&getComputedStyle(e).visibility!=='hidden';
          const controls=[...document.querySelectorAll('.top button, .top a, #stage button, #stage input, #stage select, #rail button, #stage [role=slider]')].filter(visible);
          const name=e=>e.id||e.getAttribute('aria-label')||e.textContent.trim().slice(0,10)||e.className;
          let overlap=[],outside=[],clips=[];
          for(let [i,a] of controls.entries()){
            const r=a.getBoundingClientRect();
            if(r.x< -1||r.right>innerWidth+1)outside.push(name(a));
            if(a.tagName==='BUTTON'&&a.clientWidth&&a.scrollWidth>a.clientWidth+3&&!a.querySelector('svg'))clips.push(name(a));
            for(let b of controls.slice(i+1)){
              const s=b.getBoundingClientRect();
              const w=Math.min(r.right,s.right)-Math.max(r.x,s.x), h=Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top);
              if(w>5&&h>5&&!a.contains(b)&&!b.contains(a))overlap.push(name(a)+' / '+name(b))
            }
          }
          return {width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,outside,overlap,clips};
        }""")
        self.layout.append({'mode':part,**shape})
        self.ok(shape['width']<=self.p.viewport_size['width']+1 and not shape['overlap'] and not shape['outside'] and not shape['clips'],shape)
        if self.view=='desktop':self.ok(shape['height']<=self.p.viewport_size['height']+1,shape)
        raw=self.p.screenshot(full_page=True,animations='disabled')
        out=EVIDENCE/'views'/self.meta['id']
        out.mkdir(parents=True,exist_ok=True)
        im=Image.open(io.BytesIO(raw)).convert('RGB')
        im.save(out/(self.view+('-play' if part=='challenge' else '')+'.webp'),quality=83,method=4)
    def run(self,base):
        name=self.meta['id']
        self.p.goto(base+'apps/'+name+'/index.html')
        self.p.wait_for_selector('#stage > *',state='attached')
        self.p.evaluate("document.fonts.ready")
        metrics=self.p.evaluate("""()=>{const n=performance.getEntriesByType('navigation')[0]; return {load:Math.round(n.loadEventEnd),ready:Math.round(performance.now()),bytes:n.decodedBodySize}}""")
        self.eq(self.text('h1'),self.meta['title'])
        self.eq(self.text('.credit'),'設計及開發：呂文樂')
        self.inspect('explore')
        self.click('#teacher')
        self.ok(self.meta['objective'].replace('**','') in self.text('#modalContent'))
        self.click('[data-act=sound]')
        self.eq(self.attr('[data-act=sound]','aria-pressed'),'true')
        self.click('[data-act=sound]')
        self.eq(self.attr('[data-act=sound]','aria-pressed'),'false')
        self.click('#closeDialog')
        if self.view=='desktop':
            self.click('#full')
            self.p.wait_for_function("document.fullscreenElement!==null||document.body.classList.contains('inset')")
            self.click('#exitInset' if self.count('#exitInset') else '#full')
            self.p.wait_for_function("!document.fullscreenElement&&!document.body.classList.contains('inset')")
        self.click('#reset')
        nscenes=classroom.teaching(self,base) if self.meta.get('scenes') else 0
        fn=name.replace('-','_')
        if hasattr(flows,fn):getattr(flows,fn)(self)
        else:importlib.import_module('actions.'+fn).exercise(self)
        self.click('#explore')
        self.eq(self.attr('#explore','aria-pressed'),'true')
        self.eq(self.errors+self.console,[])
        return {'status':'PASS','scenes':nscenes,'assertions':self.assertions,'touch_actions':self.touches,'layout':self.layout,'navigation_ms':metrics['load'],'bytes':metrics['bytes'],'errors':self.errors+self.console}
def main():
    TEMP.mkdir(exist_ok=True)
    apps=json.loads((DOCS/'data/tools.json').read_text())
    subset=sys.argv[1:] or [a['id'] for a in apps]
    apps=[a for a in apps if a['id'] in subset]
    assert len(subset)==len(apps)
    results={}
    math=json.loads(subprocess.check_output(['node',str(ROOT/'tests/math.cjs'),*subset]))
    assert set(math)==set(subset)
    failed=False
    with site() as base,sync_playwright() as pw:
        for view,(engine,w,h,touch) in MATRIX.items():
            if os.getenv('ONLY') and view not in os.getenv('ONLY').split():continue
            browser=getattr(pw,engine).launch()
            for a in apps:
                id=a['id']
                results.setdefault(id,{'math':math[id],'views':{}})
                p=browser.new_page(viewport={'width':w,'height':h},has_touch=touch,reduced_motion='reduce',locale='zh-HK')
                t=Test(p,a,view)
                try:
                    entry=t.run(base)
                    print(view,id,'OK',entry['assertions'],entry['navigation_ms'],'ms',flush=True)
                except Exception as ex:
                    failed=True
                    entry={'status':'FAIL','error':str(ex),'browser_errors':t.errors+t.console,'layout':t.layout}
                    p.screenshot(path=TEMP/(id+'-'+view+'-error.png'),full_page=True)
                    print(view,id,'FAILED',traceback.format_exc()[-1400:],t.errors,t.console,flush=True)
                entry.update({'browser':engine+' '+browser.version,'screen':[w,h],'touch':touch})
                results[id]['views'][view]=entry
                p.close()
            browser.close()
    (TEMP/('last-run-'+subset[0]+'.json')).write_text(json.dumps(results,ensure_ascii=False,indent=2))
    if not os.getenv('ONLY'):
        for k,v in results.items():
            if any(row.get('status')!='PASS' for row in v['views'].values()):continue
            v['date_utc']=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds')
            (EVIDENCE/(k+'.json')).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
    if failed:sys.exit(1)
if __name__=='__main__':
    main()
