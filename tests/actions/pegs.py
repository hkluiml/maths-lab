import re
def exercise(t):
    def press(k,n=None):t.click(f'[data-act={k}]'+(f'[data-n="{n}"]' if n is not None else ''))
    def coords():
        return [tuple(map(float,s.split(','))) for s in t.attr('#pinDrawing polygon','points').split()]
    def facts():
        p=coords()
        e=[complex(*p[(i+1)%4])-complex(*p[i]) for i in range(4)]
        count=sum(abs((e[i]/e[i+2]).imag)<.0001 for i in range(2))
        rect=all(abs((e[i]/e[i-1]).real)<.0001 for i in range(4))
        diamond=len(set(map(abs,e)))==1
        return count,[0]+[i for i,test in enumerate((False,count==1,count==2,rect,diamond,rect and diamond)) if test]
    press('namesQ')
    t.eq(t.count('#pinNames span'),5)
    press('markerQ',1)
    t.eq(t.count('.equalQ'),4)
    t.eq(t.count('.rightQ'),4)
    t.drag('[data-pin="0"]','#pins > rect',.5,.5,.5,(55+76-12)/548)
    t.eq(facts()[0],0)
    t.key('[data-pin="0"]','ArrowUp')
    t.eq(facts()[1],[0,2,3,4,5])
    for i,ns in enumerate([[0],[0,1],[0,2],[0,2,3],[0,2,4],[0,2,3,4,5]]):
        press('modelQ',i)
        t.eq(facts()[1],ns)
        t.eq(t.count('#pinNames span'),len(ns))
        press('spinQ')
        t.eq(facts()[1],ns)
    t.click('#reset')
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        press('check')
        t.tone(False)
        if l==0:press('pickQ',facts()[0])
        if l==1:
            for i in facts()[1]:press('pickQ',i)
        if l==2:
            t.click('#answer')
            letter,x,y=re.search(r'把 ([ABCD]) 移到左起第 (\d+) 列、上起第 (\d+) 行',t.text('#solution')).groups()
            press('hideAnswer')
            v=(int(y)-1)*9+int(x)-1
            pin='[data-pin="%s"]'%'ABCD'.index(letter)
            t.click(pin)
            t.click(f'#pins > g:nth-of-type({v+1}) > circle:nth-child(3)')
            t.eq(coords()['ABCD'.index(letter)],(55+(int(x)-1)*76,55+(int(y)-1)*76))
        press('check')
        t.tone(True)
        t.next()
