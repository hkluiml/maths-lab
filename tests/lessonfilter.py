"""Exercise the live lesson menu against the linked textbook contents, without touching teacher exports."""
from verify import *
from collections import defaultdict
from portal import shot

def rows(name):
    for line in (ROOT/'src/curriculum'/(name+'.txt')).read_text().splitlines():
        if line and not line.startswith('#'):yield line.split('|')

def expected():
    menu=defaultdict(set)
    data=rows('app-lessons')
    count=defaultdict(int)
    for book,n,units,title,ids in data:
        year=int(book[0])
        count[year]+=1
        if ids:menu[year,f'第{n}課　{title}'].update(ids.split(','))
    assert [count[i] for i in range(1,7)]==[34,41,32,40,32,29]
    assert (1,'第1課　位置') in menu and (1,'第1課　報時') in menu
    assert 'library' in menu[1,'第10課　有趣的加法']
    assert 'mosaic' in menu[1,'第9課　平面圖形（二）'] and 'mosaic' not in menu[1,'第8課　平面圖形（一）']
    assert sum(year==1 for year,title in menu)==34
    return menu

def check(t,base):
    p=t.p
    p.goto(base)
    t.wait('#topic')
    p.evaluate("document.fonts.ready")
    menu=expected()
    tools=json.loads((DOCS/'data/tools.json').read_text())
    strands=dict(N='數',A='代數',M='度量',S='圖形與空間',D='數據處理',F='探索與研究',E='增潤課題')
    groups={(int(b[0]),f'第{n}課　{title}'):{strands[u[1]] for u in codes.split(',')}
            for b,n,codes,title,_ in rows('app-lessons')}
    counts={}
    def ids():return set(p.locator('.openApp').evaluate_all('ls=>ls.map(el=>el.dataset.open)'))
    t.eq(ids(),{a['id'] for a in tools})
    for y in range(7):
        t.click(f'[data-year="{y}"]')
        labels=[(yr,title) for yr,title in menu if not y or y==yr]
        t.eq(t.loc('#topic option').text_content(),'所有課題')
        t.eq(p.locator('#topic optgroup').evaluate_all('ls=>ls.map(el=>el.label)'),[] if y else list_of_years())
        items=p.locator('#topic option').all_text_contents()
        t.eq(items[1:],[title for yr,title in labels])
        counts[y]=len(labels)
        observed=t.loc('#topic').evaluate("""s=>Array.from(s.options).slice(1).map(o=>{
            s.value=o.value;s.dispatchEvent(new Event('change'));
            return [s.title,...Array.from(document.querySelectorAll('.openApp'),a=>a.dataset.open)]
        })""")
        for key,(title,*result) in zip(labels,observed):
            t.eq(title,key[1])
            t.eq(sorted(result),sorted(menu[key]))
        for strand in p.locator('#strands option').all_text_contents()[1:]:
            t.loc('#strands').select_option(label=strand)
            truth=[]
            for yr,title in labels:
                if strand!='探索與研究' and strand not in groups[yr,title]:continue
                if any(a['id'] in menu[yr,title] and any(int(k[0])==yr and strands[k[1]]==strand for k in a['units']) for a in tools):
                    truth.append(title)
            t.eq(p.locator('#topic option').all_text_contents()[1:],truth)
            t.ok(not t.value('#topic') or len(ids())>0)
    t.click('#clear')
    t.loc('#topic').select_option(label='第1課　報時')
    t.eq(t.attr('[data-open="clock"]','href'),'apps/clock/index.html?grade=1')
    t.click('[data-preview=clock]')
    t.ok(t.attr('.sample iframe','src').endswith('?grade=1'))
    t.ok(t.attr('[download]','download').endswith('-小一.html'))
    p.frame_locator('.sample iframe').locator('#stage > *').first.wait_for()
    t.click('#closeDialog')
    t.click('[data-open=clock]')
    t.wait('#stage > *')
    t.click('#home')
    t.wait('#topic')
    t.eq(t.attr('#topic','title'),'第1課　報時')
    t.click('#recent')
    t.eq(ids(),{'clock'})
    t.click('#clear')
    t.click('[data-year="1"]')
    for q,want in [('第 １ 課',menu[1,'第1課　位置']|menu[1,'第1課　報時']),
                   ('小一第11課減法的認識',menu[1,'第11課　減法的認識']),
                   ('1上B第11課',menu[1,'第11課　減法的認識']),
                   ('第11課 三個數的加法',menu[1,'第11課　三個數的加法']),('四捨五入',set())]:
        t.fill('#find input',q)
        t.eq(ids(),want)
    t.fill('#find input','')
    t.loc('#topic').select_option(label='第3課　順數和倒數、單數和雙數')
    shot(t,'lessons')
    t.click('[data-star=hundred]')
    t.click('#stars')
    t.click('[data-year="1"]')
    t.loc('#topic').select_option(label='第3課　順數和倒數、單數和雙數')
    t.eq(ids(),{'hundred'})
    t.loc('#strands').select_option('度量')
    t.eq(t.value('#topic'),'')
    t.click('#clear')
    sizes=[(1024,665),(1024,768),(1133,744),(1180,704),(1194,834),(1366,1024),(1280,720),(1920,1080)]
    for w,h in sizes:
        p.set_viewport_size(dict(width=w,height=h))
        missing=p.evaluate("""()=>{
          const probe=document.createElement('span');
          document.body.append(probe);probe.style.cssText='position:fixed;white-space:pre;visibility:hidden';
          let misses=[];
          for(const el of document.querySelectorAll('#selects select')){
            const s=getComputedStyle(el),available=el.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);
            probe.style.font=s.font;probe.style.fontFamily=s.fontFamily;probe.style.fontWeight=s.fontWeight;probe.style.fontSize=s.fontSize;
            for(const o of el.options){
              probe.textContent=o.textContent;
              const width=probe.getBoundingClientRect().width;
              if(width>available+1)misses.push([probe.textContent,width,available])
            }
          }
          probe.remove();
          const controls=[...document.querySelectorAll('#filters button,#filters select')];
          if(controls.some((el,i)=>el.clientHeight<44||el.clientWidth<44||i&&el.getBoundingClientRect().left<controls[i-1].getBoundingClientRect().right))misses.push('overlap');
          if(document.documentElement.scrollWidth>innerWidth+1)misses.push('overflow');
          return misses;
        }""")
        t.ok(not missing,(w,h,missing[:6]))
    t.ok(not t.errors and not t.console,(t.errors,t.console))
    return dict(lessons=counts,viewports=sizes,checks=t.assertions,taps=t.touches,errors=t.errors+t.console)

def list_of_years():return ['小'+i for i in '一二三四五六']

if __name__=='__main__':
    results={}
    with site() as base,sync_playwright() as pw:
        for view in ('desktop','tablet'):
            engine,w,h,touch=MATRIX[view]
            b=getattr(pw,engine).launch()
            p=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,reduced_motion='reduce')
            results[engine]=check(Test(p,{},view),base)
            print(engine,results[engine],flush=True)
            b.close()
    (EVIDENCE/'lessonfilter.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
