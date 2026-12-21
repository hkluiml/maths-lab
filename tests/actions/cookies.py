def exercise(t):
    def hit(k,n=None):t.click(f'[data-act={k}]'+('' if n==None else f'[data-n="{n}"]'))
    def loc(i):return f'[data-id="{i}"]'
    def b(i):return f'[data-box="{i}"]'
    def idx(i):return int(t.attr(loc(i),'data-place'))
    def tags():
        return [t.attr(loc(i),'aria-label').split('，') for i in range(12)]
    def count(i):return t.count(f'[data-place="{i}"]')
    def move(i,j):
        t.click(loc(i))
        t.key(b(j),'Enter')
        t.eq(idx(i),j)
    t.eq(count(0),12)
    old=tags()
    t.drag(loc(0),b(1))
    t.eq(count(1),1)
    t.click(loc(1))
    t.click(b(2))
    t.eq(idx(1),2)
    t.key(loc(2),'Enter')
    t.key(b(1),'Enter')
    t.eq(count(1),2)
    hit('unpackY')
    t.eq(count(0),12)
    hit('boxesY',1)
    t.eq(t.count('.binY'),4)
    for k in range(3):
        hit('sortY',k)
        t.eq(count(0),0)
        t.eq(tags(),old)
        t.eq(count(1),4 if k==0 else 6)
        t.eq(t.count('.binY'),4 if k==0 else 3)
        t.ok(t.attr(b(1),'aria-label').startswith(old[next(i for i in range(12) if idx(i)==1)][k]))
        hit('labelsY')
        t.ok(t.attr(b(1),'aria-label').startswith('甲'))
    hit('setY')
    t.ok(tags()!=old)
    t.click('#reset')
    t.eq(tags(),old)
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        table=tags()
        if l==2:
            rule=next(k for k in range(3) if len({v[k] for i,v in enumerate(table) if idx(i)==1})==1)
            hit('sortY',(rule+1)%3)
            t.tone(False)
            hit('sortY',rule)
        else:
            hit('checkY')
            t.tone(False)
            rule=next(k for k in range(3) if len({v[k] for v in table})==l+2)
            labels=sorted({v[rule] for v in table},reverse=True)
            for i,v in enumerate(table):
                move(i,1+labels.index(v[rule]))
            t.eq(count(0),0)
            hit('checkY')
        t.tone(True)
        t.next()
