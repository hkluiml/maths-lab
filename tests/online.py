"""Compare public Pages bytes to local build, then exercise those same responses.
Use the system HTTPS trust store, including in a browser that lacks the local CA.
"""
from verify import *
from urllib.request import urlopen
from urllib.parse import urlsplit
from hashlib import sha256
from concurrent.futures import ThreadPoolExecutor
BASE='https://hkluiml.github.io/maths-lab/'
tree=subprocess.check_output(['git','rev-parse','HEAD:docs'],cwd=ROOT,text=True).strip()
def published_file(path):
    # Compare against the committed release even when a subsequent lesson is being built locally.
    return subprocess.check_output(['git','show',tree+':'+path],cwd=ROOT)
def fetch(key):
    url=BASE+key
    start=time.monotonic()
    with urlopen(url,timeout=30) as r:
        assert r.status==200 and r.geturl()==url,url
        body=r.read()
        mimetype=r.headers.get('Content-Type')
    path=key.split('?',1)[0]
    expect=published_file(path+'index.html' if path=='' or path.endswith('/') else path)
    digest=sha256(body).hexdigest()
    if digest!=sha256(expect).hexdigest():raise ValueError('Published bytes differ from local site at '+url)
    return body,mimetype,dict(bytes=len(body),sha256=digest,ms=round(1000*(time.monotonic()-start)),status=200)
def main():
    apps=json.loads(published_file('data/tools.json'))
    paths=['','index.html','teacher.html','data/coverage.csv','data/tools.csv','data/contents.csv','data/primary1.csv','data/tools.json','data/units.json','?grade=1','teacher.html?grade=1&view=books','teacher.html?grade=1&view=tools']
    apps_only='--apps-only' in sys.argv
    if apps_only:paths=['','index.html','data/tools.json','?grade=1']
    for a in apps:paths.extend(['apps/'+a['id']+'/','apps/'+a['id']+'/index.html'])
    pages={}
    with ThreadPoolExecutor(max_workers=5) as pool:
        for k,r in zip(paths,pool.map(fetch,paths)):
            pages[k]=r
            print(k or '/',r[-1]['status'],r[-1]['bytes'],flush=True)
    errors=[]
    def respond(rt):
        url=rt.request.url.split('#')[0]
        if url.startswith(BASE) and url[len(BASE):] in pages:
            b,m,_=pages[url[len(BASE):]]
            rt.fulfill(status=200,content_type=m,body=b)
        else:
            errors.append('Unexpected resource '+url)
            rt.abort()
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        p=browser.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce')
        p.route('**/*',respond)
        p.on('pageerror',lambda err:errors.append(str(err)))
        p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        p.goto(BASE)
        assert p.locator('.openApp').count()==len(apps)
        if not apps_only:
            p.locator('#teachers').click()
            assert p.locator('details').count()==97
            p.locator('#home').click()
        for a in apps:
            p.locator('[data-open="'+a['id']+'"]').click()
            p.wait_for_selector('#stage>*',state='attached',timeout=6000)
            assert p.locator('h1').inner_text()==a['title']
            assert p.locator('#explore').is_visible() and p.locator('#challenge').is_visible()
            assert p.locator('#lessonNav, [data-act=openScenes]').count()==0
            assert p.locator('#ink').is_visible()
            p.locator('#challenge').click()
            assert p.locator('#rail').is_visible()
            p.locator('#home').click()
        count=sum(1 for a in apps if 1 in a['years'])
        p.goto(BASE+'?grade=1')
        assert p.locator('.openApp').count()==count
        for view,n in ([] if apps_only else [('books',34),('tools',count)]):
            p.goto(BASE+'teacher.html?grade=1&view='+view)
            assert p.locator('details').count()==n
        assert not errors,errors
        browser.close()
    info={'base':BASE,'tree':tree,'verified_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),'method':'HTTPS via system CA, exact byte match, then Chromium navigation with fetched bodies','views':len(apps),'errors':errors,'paths':{k:r[2] for k,r in pages.items()}}
    (EVIDENCE/'deployment.json').write_text(json.dumps(info,ensure_ascii=False,indent=2)+'\n')
    print('Verified',len(paths),'public paths and opened',len(apps),'apps')
if __name__=='__main__':main()
