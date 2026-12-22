def exercise(t):
    def hit(k,n=None): t.click(f'[data-act={k}D]'+('' if n is None else f'[data-n="{n}"]'))
    def tab(i):return f'[data-table="{i}"]'
    def cell(i):return f'[data-cell="{i}"]'
    def tables():
        return t.p.locator('[data-table]').evaluate_all('els=>els.map(e=>+e.dataset.table)')
    def perimeter(a):
        joins=sum(abs(i%7-j%7)+abs(i//7-j//7)==1 for i in a for j in a if i<j)
        return 4*len(a)-2*joins
    t.eq(t.count('.seatD'),10)
    hit('show')
    t.eq(t.text('.targetD b'),'10')
    t.click('.seatD')
    t.eq(t.text('.satCountD b'),'1')
    t.key('.seatD','Enter')
    t.eq(t.count('.satD'),0)
    hit('sit')
    t.eq(t.count('.satD'),10)
    hit('layout',2)
    t.eq(t.count('.seatD'),8)
    t.eq(t.count('.satD'),8)
    hit('seams')
    t.eq(t.count('#seatsD > g:not(.seatD)'),4)
    hit('layout',0)
    t.eq(t.count('.satD'),16)
    hit('size',1)
    t.eq(t.count('.seatD'),20)
    hit('size',-1)
    hit('layout',1)
    t.drag(tab(8),cell(1))
    t.eq(t.count('.seatD'),12)
    t.key(tab(1),'ArrowDown')
    t.eq(t.count('.seatD'),10)
    t.click(tab(9))
    t.click(cell(16))
    t.eq(t.count('.seatD'),14)
    t.drag(tab(16),tab(10))
    t.eq(t.count('.seatD'),14)
    t.click('#reset')
    t.eq(t.count('.satD'),0)
    t.eq(t.count('.seatD'),10)
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        a=tables()
        if l==1:
            k=t.p.locator('.spotD').evaluate_all("xs=>+xs.find(g=>g.querySelector('path')).dataset.cell")
            a.append(k)
        if l==2:
            import itertools
            x=int(t.text('.targetD b'))
            hit('check')
            t.tone(False)
            sample=next(k for k in itertools.combinations(range(21),len(a)) if perimeter(k)==x)
            for src,dest in zip(sorted(set(a)-set(sample)),sorted(set(sample)-set(a))):
                t.drag(tab(src),cell(dest))
            t.eq(t.count('.seatD'),x)
            hit('check')
        else:
            x=perimeter(a)
            t.click(f'[data-act=pickD]:not([data-n="{x}"])')
            t.tone(False)
            hit('pick',x)
        t.tone(True)
        t.eq(t.count('.satD'),x)
        t.next()

