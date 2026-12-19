"""Check the projected demonstration, independent scene links and annotation tools."""
from pathlib import Path
import io,json
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
def teaching(t,base):
    p=t.p
    key=t.meta['id']
    scenes=t.meta['scenes']
    checks=json.loads((ROOT/'tests/scenes'/(key+'.json')).read_text())
    t.eq(len(scenes),len(checks))
    t.ok(len(scenes)>=3)
    t.ok(t.loc('#explore').is_visible() and t.loc('#challenge').is_visible())
    t.click('#chooseScene')
    t.eq(t.count('.lessonRow'),len(scenes))
    t.ok(scenes[0][1] in t.text('.lessonRow'))
    t.click('.lessonRow')
    def current(j):
        p.wait_for_function("()=>{const $=(s)=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));return !!("+checks[j]+")}",timeout=3200)
        t.eq(t.text('#chooseScene small'),str(j+1)+'/'+str(len(scenes)))
        t.ok(t.loc('#explore').is_visible() and t.loc('#challenge').is_visible())
        t.ok(p.evaluate("""()=>{
            let r=document.documentElement;
            const parts=[...document.querySelectorAll('.top button:not([hidden]),.top a,#stage button,#stage input')].filter(e=>e.getClientRects().length&&!e.hidden);
            return r.scrollWidth<=innerWidth+1&&parts.every(b=>{
               const a=b.getBoundingClientRect();
               return a.left>=-1&&a.right<=innerWidth+1
            })
        }"""),'scene width '+str(j))
        if t.view=='desktop':
            t.ok(p.evaluate('document.documentElement.scrollHeight<=innerHeight+1'), 'scene height '+str(j))
    for i,scene in enumerate(scenes):
        if i:t.click('#goNext')
        current(i)
        if t.view=='desktop':
            dest=ROOT/'evidence/views'/key
            dest.mkdir(exist_ok=True,parents=True)
            shot=Image.open(io.BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
            shot.thumbnail((880,495))
            shot.save(dest/('step-'+str(i+1)+'.webp'),quality=83,method=3)
    t.ok(t.loc('#goNext').is_disabled())
    t.click('#goBack')
    current(len(scenes)-2)
    t.click('#chooseScene')
    t.click('[data-act=replay]')
    current(len(scenes)-2)
    if t.view=='desktop':
        p.keyboard.press('PageDown')
        current(len(scenes)-1)
        p.keyboard.press('ArrowLeft')
        current(len(scenes)-2)
    t.click('#challenge')
    t.ok(t.loc('#rail').is_visible())
    t.click('#explore')
    t.eq(t.text('#chooseScene'),'示範')
    # Open the shareable link independently, including the default keyboard position.
    p.goto(base+'apps/'+key+'/index.html#demo-2')
    p.reload()
    current(1)
    t.click('#reset')
    t.click('#ink')
    t.ok(t.loc('#chalkPalette').is_visible())
    for hue in ('red','blue','yellow','mask'):
        t.click('[data-ink='+hue+']')
        t.eq(t.attr('[data-ink][aria-pressed=true]','data-ink'),hue)
        t.drag('#inkLayer','#inkLayer',.16,.65,.16,.42)
    t.eq(t.count('#inkLayer path'),3)
    t.eq(t.count('.teacherMask'),1)
    t.click('#inkDone')
    t.ok(t.loc('#challenge').is_visible())
    t.click('.teacherMask')
    t.eq(t.count('.teacherMask'),0)
    t.click('#ink')
    t.click('#inkUndo')
    t.eq(t.count('#inkLayer path'),2)
    t.click('#inkClear')
    t.eq(t.count('#inkLayer > *'),0)
    t.click('#inkDone')
    t.click('#reset')
    t.eq(t.text('#chooseScene'),'示範')
    t.eq(t.errors+t.console,[])
    return len(scenes)

