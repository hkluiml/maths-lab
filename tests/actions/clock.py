import re
def exercise(t):
    val=lambda:t.text('#timeValue')
    def set_time(m):
        t.p.eval_on_selector('#dayRange',"(e,t)=>{e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))}",m)
    t.eq(val(),'8:50')
    t.eq(t.attr('#hoursHand','transform'),'rotate(265)')
    t.click('[data-act=clockHide]')
    t.eq(val(),'?:??')
    t.click('[data-act=clockHide]')
    t.click('[data-act=dots]')
    t.ok(t.loc('#minuteHints').is_visible())
    t.click('[data-act=mark]')
    t.eq(t.attr('#dayRange','max'),'590')
    for m in [535,540,545]:
        t.click('[data-act=moveClock][data-n="5"]')
        t.p.wait_for_function(f"document.querySelector('#dayRange').value==='{m}'")
    t.eq(val(),'9:05')
    t.ok('15 分鐘' in t.text('#passage'))
    t.eq(t.attr('#elapsed','stroke-dasharray'),'15 61')
    t.click('[data-act=mark]')
    t.click('[data-act=format][data-n="1"]')
    t.key('#dayRange','End')
    t.eq(val(),'24:00')
    t.key('#dayRange','Home')
    t.eq(val(),'00:00')
    set_time(720)
    t.eq(val(),'12:00')
    t.click('[data-act=format][data-n="0"]')
    t.eq(t.text('#timeLabel'),'正午')
    set_time(480)
    t.drag('#minutesHand path','.owlClock',.5,.68,.21,365/635)
    t.ok(493<=int(t.value('#dayRange'))<=497,t.value('#dayRange'))
    t.click('[data-act=hop][data-n="3"]')
    t.click('[data-act=moveClock][data-n="60"]')
    t.p.wait_for_function('Number(document.querySelector("#dayRange").value)>550')
    t.click('#reset')
    t.eq(val(),'8:50')
    t.challenge()
    for i in range(4):
        if i:t.level(i)
        hand=float(re.search(r'[\d.]+',t.attr('#hoursHand','transform'))[0])
        dial=int(hand*2)
        hours=dial//60 or 12
        mins=dial%60
        t.eq(t.attr('#minutesHand','transform'),f'rotate({6*mins})')
        if i in (0,1):
            answer=f'{hours}時'+('半' if i==0 and mins else f'{mins}分' if mins else '')
        elif i==2:
            h,m=map(int,re.findall(r'\d+',t.text('#clockQuestion')))
            answer=f'{dial-h*60-m} 分鐘'
        else:
            period=t.text('#clockQuestion')
            hour24={'一天開始':0,'一天結束':24,'正午':12,'上午':dial//60,'下午':12+dial//60}[period]
            answer=f'{hour24:02d}:{mins:02d}'
        options=t.p.locator('[data-act=tell]').all_inner_texts()
        t.ok(answer in options,[answer,options])
        for n in [next(j for j,v in enumerate(options) if v!=answer),options.index(answer)]:
            t.click(f'[data-act=tell][data-n="{n}"]')
            t.tone(options[n]==answer)
        t.next()
