def exercise(t):
    def hit(k,n=None): t.click(f'[data-act={k}Y]'+('' if n is None else f'[data-n="{n}"]'))
    def edit(n):
        hit('edit')
        for k in str(n): t.click(f'[data-pad="{k}"]')
        t.click('[data-pad=完成]')
    def check(n,s):
        t.eq(t.text('.wordY'),s)
        t.eq(t.count('.beanY'),n)
        t.eq(''.join(t.attr(f'.writtenY:nth-of-type({i+1})','data-digit') for i in range(len(str(n)))),str(n))
    check(12,'十二')
    t.eq(t.attr('.flyY','visibility'),'visible')
    t.p.emulate_media(reduced_motion='no-preference')
    t.p.evaluate("""()=>{
        const b=document.querySelector('[data-act=playY]');
        b.click();
        const pause=()=>{
            if(parseFloat(document.querySelector('.exampleY').getAttribute('stroke-dasharray'))>5)b.click();
            else requestAnimationFrame(pause)
        }; requestAnimationFrame(pause)
    }""")
    t.p.wait_for_function("()=>document.querySelector('[data-act=playY]').textContent.includes('繼續')")
    part=t.attr('.exampleY','stroke-dasharray')
    t.p.wait_for_timeout(135)
    t.eq(t.attr('.exampleY','stroke-dasharray'),part)
    t.ok(float(part.split()[0])>0)
    hit('play')
    t.p.wait_for_function("()=>document.querySelector('[data-act=playY]').textContent.includes('再寫')",timeout=7000)
    t.eq(t.count('.exampleY[visibility=visible]'),2)
    t.p.emulate_media(reduced_motion='reduce')
    hit('wipe')
    hit('guide')
    t.eq(t.count('.plainY'),1)
    t.drag('.slateY','.slateY',.35,.36,.27,.74)
    t.eq(t.count('.inkY path'),1)
    t.drag('.slateY','.slateY',.59,.7,.34,.75)
    t.eq(t.count('.inkY path'),2)
    hit('guide')
    t.eq(t.count('.inkY path'),2)
    hit('undo')
    t.eq(t.count('.inkY path'),1)
    hit('wipe')
    t.eq(t.count('.inkY path'),0)
    for n,s in [(4,'四'),(30,'三十'),(69,'六十九'),(100,'一百'),(0,'零')]:
        edit(n)
        check(n,s)
        hit('play')
        t.p.wait_for_function("()=>document.querySelector('[data-act=playY]').textContent.includes('再寫')")
        t.eq(t.count('.exampleY[visibility=visible]'),len(str(n))+int(n==4))
        t.eq(t.attr('.flyY','visibility'),'hidden')
        hit('wipe')
        t.eq(t.count('.exampleY[visibility=visible]'),0)
    t.ok(t.loc('[data-act=changeY][data-n="-1"]').is_disabled())
    hit('change',1)
    check(1,'一')
    hit('dice')
    t.ok(t.count('.beanY')>1)
    t.click('#reset')
    check(12,'十二')
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        n=t.count('.beanY')
        if l==1:
            x=n//10 if t.p.evaluate("document.querySelector('.missingY').getAttribute('x')<186") else n%10
        else:x=n
        t.click(f'[data-act=pickY]:not([data-n="{x}"])')
        t.tone(False)
        hit('pick',x)
        t.tone(True)
        t.eq(t.count('.missingY'),0)
        t.eq(''.join(t.p.locator('.writtenY').evaluate_all('els=>els.map(e=>e.dataset.digit)')),str(n))
        t.next()

