def exercise(t):
    def loc(n):return f'.petG[data-id="{n}"]'
    def spot(n):return f'.petG[data-spot="{n}"]'
    def press(k,n=None):t.click(f'button[data-act={k}]'+(f'[data-n="{n}"]' if n!=None else ''))
    def at(i):return int(t.attr(spot(i),'data-id'))
    def ids():return [int(v) for v in t.p.locator('.phraseG .petTagG').evaluate_all('els=>els.map(e=>e.dataset.i)')]
    def word():return t.text('.wordG')
    def check_scene():
        boxes=t.p.locator('.petG, #viewerG').evaluate_all('els=>els.map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.right,r.bottom]})')
        for i,(x,y,r,b) in enumerate(boxes):
            t.ok(r-x>=44 and b-y>=34,(x,y,r,b))
            for (u,v,c,d) in boxes[i+1:]:
                t.ok(min(r,c)-max(x,u)<2 or min(b,d)-max(y,v)<2,boxes)
    t.eq(ids(),[0,1])
    t.eq(word(),'左邊')
    check_scene()
    t.drag(loc(0),loc(2))
    t.eq(at(2),0)
    t.eq(word(),'右邊')
    press('flipG')
    t.eq(ids(),[1,0])
    t.eq(word(),'左邊')
    press('coverG')
    t.eq(word(),'？')
    press('coverG')
    press('axisG',1)
    t.eq(word(),'上面')
    check_scene()
    t.click(loc(0))
    t.eq(word(),'下面')
    t.eq(ids(),[0,1])
    press('axisG',2)
    t.eq(word(),'前面')
    check_scene()
    t.drag(spot(2),spot(0))
    t.eq(word(),'後面')
    t.eq(at(0),0)
    press('betweenG',1)
    t.eq(word(),'之間')
    t.eq(ids(),[1,0,2])
    t.drag(spot(1),spot(2))
    t.eq(ids(),[2,0,1])
    press('mixG')
    t.ok(ids()!=[2,0,1])
    t.click('#reset')
    t.eq(word(),'左邊')
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        if l==0:
            a,b=ids()
            correct=int(t.attr(loc(a),'data-spot'))>int(t.attr(loc(b),'data-spot'))
            press('chooseG',int(not correct))
            t.tone(False)
            press('chooseG',int(correct))
        else:
            if l==1:
                t.eq(ids(),[at(1)])
                answer=0 if any(w in t.text('.phraseG') for w in ['左邊','上面','後面']) else 2
            else:
                t.eq(ids(),[at(0),at(2)])
                answer=1
            t.click(spot((answer+1)%3))
            t.tone(False)
            t.click(spot(answer))
        t.tone(True)
        t.next()
