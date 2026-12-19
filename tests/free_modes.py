"""Test the two-mode interface, including old bookmarks, with touch enabled."""
from verify import *
def main():
    data=json.loads((DOCS/'data/tools.json').read_text())
    checked={}
    errors=[]
    for path in [*DOCS.rglob('*.html'),*DOCS.glob('data/tools*')]:
        body=path.read_text()
        for word in ['#demo-', 'lessonNav', '逐步示範', '步示範', '示範步驟', 'goScene(', 'chooseScene', 'openScenes', 'sceneNumber', 'data-act="toScene"']:
            assert word not in body,(word,path)
    with site() as base,sync_playwright() as pw:
        browser=pw.chromium.launch()
        p=browser.new_page(has_touch=True,viewport={'width':1024,'height':690},locale='zh-HK',reduced_motion='reduce')
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
        for a in data:
            address=base+'apps/'+a['id']+'/'
            p.goto(address+'#demo-2')
            assert p.url==address,p.url
            assert p.locator('#explore').is_visible() and p.locator('#challenge').is_visible()
            assert p.locator('#explore').get_attribute('aria-pressed')=='true'
            assert p.locator('#stage > *').count()
            state=p.evaluate("""()=>{
              const b=s=>document.querySelector(s);
              b('#teacher').click();
              const plain=!b('[data-act=openScenes]')&&!b('#modalContent').textContent.includes('步驟');
              b('#closeDialog').click();
              b('#ink').click();
              const pens=document.querySelectorAll('#chalkPalette [data-ink]').length;
              const palette=b('#chalkPalette').clientHeight>=44;
              b('#inkDone').click();
              b('#challenge').click();
              const challenge=b('#rail').offsetHeight>0&&location.hash==='#play';
              b('#explore').click();
              b('#reset').click();
              return {plain,pens,palette,challenge,reset:b('#rail').hidden&&location.hash===''&&b('#explore').offsetWidth>0&&b('#challenge').offsetWidth>0}
            }""")
            assert state['pens']==4 and all(state.values()),(a['id'],state)
            checked[a['id']]=state
            print(a['id'],'OK',flush=True)
        assert not errors,errors
        info=dict(date_utc=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),status='PASS',browser='Chromium '+browser.version,viewport=[1024,690],apps=checked,errors=errors)
        (EVIDENCE/'free-modes.json').write_text(json.dumps(info,ensure_ascii=False,indent=2)+'\n')
        browser.close()
if __name__=='__main__':main()
