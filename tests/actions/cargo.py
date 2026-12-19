import re
def exercise(t):
    def press(k,n=None):t.click(f'button[data-act={k}]'+(f'[data-n="{n}"]' if n is not None else ''))
    def setn(i,n):
        press('valD',i)
        for c in str(n):t.click(f'[data-pad="{c}"]')
        t.click('[data-pad=完成]')
    def q():return t.p.locator('.pickPlaceD text').all_text_contents()
    def trial(x):
        n=int(t.text('.trialD output'))
        for _ in range(abs(n-x)):press('tryD',1 if n<x else -1)
        t.eq(t.text('.trialD output'),str(x))
    def bbox():
        t.ok(t.p.evaluate("""()=>{
          const doc=document.documentElement;
          // Measure glyphs, since SVG line boxes also include the font's leading.
          const ctx=document.createElement('canvas').getContext('2d');
          ctx.textAlign='center';ctx.textBaseline='alphabetic';
          const texts=[...document.querySelectorAll('.longD text')].map(n=>{
            const s=getComputedStyle(n);
            ctx.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;
            const g=ctx.measureText(n.textContent),m=n.getScreenCTM();
            const pos=new DOMPoint(+n.getAttribute('x'),+n.getAttribute('y')).matrixTransform(m);
            return {left:pos.x-g.actualBoundingBoxLeft*m.a,right:pos.x+g.actualBoundingBoxRight*m.a,
                    top:pos.y-g.actualBoundingBoxAscent*m.d,bottom:pos.y+g.actualBoundingBoxDescent*m.d}
          });
          return doc.scrollWidth<=innerWidth+1&&doc.scrollHeight<=innerHeight+1&&texts.every((a,i)=>texts.slice(i+1).every(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)<2||Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)<1))
        }"""),'text collision or overflow')
    t.eq(q(),['1','3'])
    t.eq(t.text('#quotD'),'156 ÷ 12 = 13')
    t.eq(t.count('.boxD'),12)
    t.ok('3 個十 = 30 個一' in t.text('#reasonD'))
    t.eq(t.text('#reasonD span'),'30 + 6 = 36')
    bbox()
    trial(2)
    t.eq(t.attr('#reasonD','class'),'over')
    t.ok(t.text('#quotD').endswith('?'))
    trial(0)
    t.eq(t.attr('#reasonD','class'),'more')
    press('fitD')
    t.eq(t.attr('#reasonD','class'),'fit')
    t.click('.pickPlaceD[data-n="1"]')
    t.eq(t.text('.trialD output'),'3')
    t.eq(t.count('.boxD'),36)
    t.eq(t.text('.calcD'),'36 − 36 = 0')
    press('placeD',0)
    press('maskD')
    t.eq(q(),['?','?'])
    t.eq(t.count('.trialD'),0)
    press('maskD')
    t.eq(q(),['1','3'])
    setn(0,408)
    setn(1,4)
    t.eq(q(),['1','0','2'])
    press('placeD',1)
    t.eq(t.text('.trialD output'),'0')
    t.eq(t.text('#reasonD span'),'0 + 8 = 8')
    bbox()
    press('placeD',2)
    t.eq(t.text('#quotD'),'408 ÷ 4 = 102')
    press('valD',1)
    t.click('[data-pad="0"]')
    t.ok(t.loc('[data-pad=完成]').is_disabled())
    t.click('[data-pad="退格"]')
    t.p.keyboard.type('99')
    t.p.keyboard.press('Enter')
    t.eq(q(),['4'])
    t.ok('12' in t.text('#quotD'))
    trial(9)
    t.eq(t.attr('#reasonD','class'),'over')
    bbox()
    setn(0,12)
    t.eq(q(),['0'])
    t.ok('12' in t.text('#reasonD'))
    setn(0,999)
    t.eq(q(),['1','0'])
    bbox()
    setn(1,1)
    t.eq(q(),['9','9','9'])
    bbox()
    t.click('#reset')
    t.eq(q(),['1','3'])
    t.challenge()
    for l in range(3):
        if l:t.level(l)
        a,d=map(int,t.p.locator('.eqD b').all_inner_texts())
        pos=['個位','十位','百位'].index(re.search('[個十百]位',t.text('.stationD h2')).group(0))
        answer=(a//d//10**pos)%10
        if l==1:t.eq(answer,0)
        trial(1 if answer==0 else 0)
        press('check')
        t.tone(False)
        trial(answer)
        press('check')
        t.tone(True)
        t.eq(''.join(q()),str(a//d))
        bbox()
        t.next()
