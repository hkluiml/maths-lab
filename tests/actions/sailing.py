def exercise(t):
    def hit(k,n=None): t.click(f'[data-act={k}V]'+('' if n is None else f'[data-n="{n}"]'))
    def pin(i):return f'[data-pin="{i}"]'
    def get(i):return int(t.attr(pin(i),'aria-valuenow'))
    def hours():return [t.count(f'.trackV:nth-of-type({j}) .hourV') for j in (1,2)]
    def totals():return t.p.locator('.totalV').all_text_contents()
    def play():
        hit('play')
        t.p.wait_for_function("document.querySelector('[data-act=playV]').textContent.includes('再開')")
    def spacing():
        t.ok(t.p.evaluate("""()=>{
          const [a,b]=Array.from(document.querySelectorAll('.boatV'),x=>x.getBoundingClientRect());
          const top=document.querySelector('.seaV text').getBoundingClientRect();
          const edge=document.querySelector('.seaV').getBoundingClientRect();
          return a.top>top.bottom+3&&b.top>a.bottom+3&&b.bottom<edge.bottom-3
        }"""),'Keep both boats, masts and dock labels separated')
    spacing()
    t.eq(hours(),[4,3])
    t.eq(totals(),['? 小時','? 小時'])
    hit('known')
    t.eq(totals(),['4 小時','3 小時'])
    t.eq(t.text('[data-act=knownV]'),'藍船較快')
    t.drag(pin(1),'.chartV',.5,(151+3*73)/1200,.5,98/235)
    t.eq(get(1),3)
    t.eq(t.text('[data-act=knownV]'),'一樣快')
    t.key(pin(0),'ArrowRight')
    t.eq(t.text('[data-act=knownV]'),'紅船較快')
    t.key(pin(0),'ArrowLeft')
    t.drag(pin(1),'.chartV',.5,1027/1200,.5,98/235)
    t.eq(totals()[0],'12 小時')
    t.eq(t.attr(pin(0),'aria-valuetext'),t.attr(pin(1),'aria-valuetext'))
    t.click('#reset')
    t.drag('.chartV','.chartV',.14,(151+4*73)/1200,.19,.19)
    def pos():return t.p.locator('.boatV').evaluate_all("els=>els.map(e=>Math.round(e.transform.baseVal[0].matrix.e))")
    t.eq(pos(),[1058,753])
    hit('align',1)
    t.eq(pos(),[142,142])
    t.eq(t.count('.handleV'),0)
    t.eq(hours(),[4,3])
    t.drag('.chartV','.chartV',.15,(151+3*73)/1200,.28,.28)
    t.eq(pos(),[829,1058])
    play()
    t.eq(pos(),[1058,1058])
    spacing()
    hit('random')
    t.eq(t.count('.handleV'),4)
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        a,b=hours()
        x=2 if a==b else int(a>b)
        hit('pick',(x+1)%3)
        t.tone(False)
        hit('align',1)
        t.eq(hours(),[a,b])
        hit('pick',x)
        t.tone(True)
        t.eq(totals(),[str(a)+' 小時',str(b)+' 小時'])
        t.next()

