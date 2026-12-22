"""Exercise the shipped grade-one entry points of shared apps in both engines."""
from verify import *
IDS=['clock','digits','mosaic']
def audit(t,base,meta):
    k=meta['id']
    p=t.p
    def hit(a,n=None):
        t.click('[data-act='+a+']'+('' if n is None else f'[data-n="{n}"]'))
    def card(a):return f'[data-open="{a}"]'
    p.goto(base+'?grade=1')
    t.eq(t.count(card('airship')),0)
    t.eq(t.count(card('weigh')),0)
    t.eq(t.count(card('fireflies')),1)
    t.eq(t.attr(card(k),'href'),'apps/'+k+'/index.html?grade=1')
    t.ok(all(x['id']!=k or 'primary1' in x for x in apps))
    t.click(f'[data-preview="{k}"]')
    t.eq(t.attr('#modalContent iframe','src'),t.attr(card(k),'href'))
    t.ok(meta['primary1']['objective'] in t.text('#modalContent'))
    t.ok('小一' in t.attr('#modalContent a[download]','download'))
    t.click('#closeDialog')
    t.click(card(k))
    t.wait('#stage > *')
    t.eq(t.attr('body','data-grade'),'1')
    t.ok(p.url.endswith('?grade=1'))
    t.eq(t.text('h1'),meta['title'])
    t.inspect('explore')
    t.click('#teacher')
    t.ok(meta['primary1']['objective'] in t.text('#modalContent'))
    t.eq(t.count('[data-act=chooseLevel]'),len(meta['primary1']['levels']))
    t.ok('小一' in t.attr('#modalContent [download]','download'))
    t.click('#closeDialog')
    if k=='clock':
        def time(s):
            p.wait_for_function('s=>document.querySelector("#timeValue").textContent===s',arg=s)
            t.eq(t.text('#timeValue'),s)
        t.eq(t.count('[data-act=format], [data-act=hop], [data-act=mark],#dayRange'),0)
        time('3時半')
        t.eq(t.attr('#hoursHand','transform'),'rotate(105)')
        t.eq(t.attr('#minutesHand','transform'),'rotate(180)')
        hit('partsClock',1)
        t.ok(t.loc('#hourSpan').is_visible())
        t.eq(t.loc('#minutesHand').evaluate('e=>getComputedStyle(e).opacity'),'0.15')
        hit('halfClock',0)
        time('3時')
        t.ok(not t.loc('#hourSpan').is_visible())
        hit('moveClock',-30)
        time('2時半')
        hit('partsClock',2)
        t.eq(t.loc('#hoursHand').evaluate('e=>getComputedStyle(e).opacity'),'0.15')
        hit('clockHide')
        time('？')
        hit('clockHide')
        time('2時半')
        hit('partsClock',0)
        t.drag('#minutesHand','.owlClock',.5,.77,.74,.55)
        p.wait_for_function("['時','半'].includes(document.querySelector('#timeValue').textContent.slice(-1))")
        t.ok(t.attr('#minutesHand','transform') in ['rotate(0)','rotate(180)'])
    if k=='digits':
        t.eq(t.count('[data-act=rangeT]'),0)
        hit('numberT',0)
        for d in '101':t.click(f'[data-pad="{d}"]')
        t.ok(t.loc('[data-pad=完成]').is_disabled())
        t.click('#closeDialog')
        hit('viewT',1)
        hit('compareAnswerT')
        t.eq(t.text('.compareAnswerT'),'24 比 42 小')
    if k=='mosaic':
        t.eq(t.count('[data-act=cutM]'),0)
        t.eq(t.count('[data-act=rotateM]'),1)
    t.click('#reset')
    t.challenge()
    t.ok('?grade=1#play' in p.url)
    for l in range(len(meta['primary1']['levels'])):
        if l:t.level(l)
        t.ok('剪開' not in t.text('#stage') and '四位數' not in t.text('#level'))
        if k=='clock':
            vals=p.locator('[data-act=tell]').all_text_contents()
            t.ok(len(set(vals))==3 and all(x.endswith(('時','時半')) for x in vals))
            if l:t.eq(sum(x.endswith('半') for x in vals),0 if l==1 else 3)
            h=float(t.attr('#hoursHand','transform').split('(')[1][:-1])
            v=str(int(h//30) or 12)+'時'+('半' if h%30 else '')
            j=vals.index(v)
            hit('tell',(j+1)%3)
            t.tone(False)
            hit('tell',j)
            t.tone(True)
            t.next()
        if k=='digits' and l==1:
            t.eq(p.locator('[data-act=pickT]').all_text_contents(),['較小','一樣大','較大'])
            t.ok(max(map(int,p.locator('.numberT').all_text_contents()))<=100)
        if k=='mosaic':t.eq(t.count('[data-act=cutM]'),0)
    t.click('#home')
    t.wait(card(k))
    t.ok(p.url.endswith('?grade=1'))
    t.eq(t.count(card('airship')),0)
    t.click('[data-year="0"]')
    t.eq(t.attr(card(k),'href'),'apps/'+k+'/index.html')
    t.eq(t.count(card('airship')),1)
    t.fill('#find input','四捨五入')
    t.eq(t.count(card('airship')),1)
    t.click('[data-year="1"]')
    t.eq(t.count(card('airship')),0)
    t.ok(not t.errors and not t.console,t.errors+t.console)
    return dict(checks=t.assertions,touch=t.touches,layout=t.layout,errors=t.errors+t.console)
if __name__=='__main__':
    apps=json.loads((DOCS/'data/tools.json').read_text())
    report={}
    with site() as base,sync_playwright() as pw:
        for view,(engine,w,h,touch) in MATRIX.items():
            browser=getattr(pw,engine).launch()
            report[view]={}
            for k in IDS:
                meta=next(x for x in apps if x['id']==k)
                page=browser.new_page(viewport={'width':w,'height':h},has_touch=touch,reduced_motion='reduce',locale='zh-HK')
                t=Test(page,{**meta,**meta['primary1'],'id':k+'-primary1'},view)
                page.set_default_timeout(8000)
                try:
                    report[view][k]=audit(t,base,meta)
                    print(view,k,'OK',t.assertions,flush=True)
                except:
                    page.screenshot(path=TEMP/(k+'-p1-error.png'),full_page=True)
                    raise
                finally:page.close()
            browser.close()
    (EVIDENCE/'primary-apps.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')

