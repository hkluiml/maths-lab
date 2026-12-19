def exercise(t):
    def press(k):t.click('[data-act='+k+']')
    def counted():
        return t.count('.packed')*10+t.count('.looseRow .bunPiece')
    def seatCheck():
        t.ok(t.p.evaluate("""()=>[...document.querySelectorAll('.bunPiece')].every(e=>{
            const r=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect();
            return r.width>5&&r.height>5&&r.left>=p.left-1&&r.right<=p.right+1&&r.top>=p.top-1&&r.bottom<=p.bottom+1
        })"""))
    seatCheck()
    t.eq(counted(),24)
    press('wrap')
    t.eq(t.text('#trayCount'),'2 盤')
    t.eq(t.text('#oneCount'),'4 個')
    t.eq(t.text('#bunSum'),'24')
    seatCheck()
    press('hideBuns')
    t.eq(t.text('#bunSum'),'？')
    press('unwrap')
    t.eq(counted(),24)
    press('oneUp')
    press('hideBuns')
    t.eq(t.text('#bunSum'),'25')
    press('trayDown')
    press('oneDown')
    t.eq(counted(),14)
    t.click('#reset')
    t.eq(counted(),24)
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        n=counted()
        if l!=1:t.fill('#bunNumber',0)
        press('check')
        t.tone(False)
        if l==1:
            n=int(t.text('#bunTarget'))
            for i in range(n//10):press('trayUp')
            for i in range(n%10):press('oneUp')
        else:
            t.fill('#bunNumber',n)
            if l==2:
                press('check')
                t.tone(False)
                t.ok('裝成一盤' in t.text('#msg'))
                press('wrap')
                t.eq(t.value('#bunNumber'),str(n))
        t.eq(counted(),n)
        seatCheck()
        press('check')
        t.tone(True)
        t.next()
