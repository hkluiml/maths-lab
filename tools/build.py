"""Build the classroom site and single-file apps. Python 3.10+, no build dependencies."""
from pathlib import Path
from collections import defaultdict, Counter
from html import escape
import csv, base64, json, re, sys
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/'src'
OUT=ROOT/'docs'
STRANDS=dict(N='數',A='代數',M='度量',S='圖形與空間',D='數據處理',F='探索與研究',E='增潤課題')
STATUSES=['開發中','待測試','已通過 AI 測試','已獲本人批准']
PRIOR={'2S2':'原站第7至9課','2S3':'原站第10課','2N3':'原站第12、13課'}
def read(name):
    return (SRC/name).read_text(encoding='utf8')
def save(path,text):
    f=OUT/path
    f.parent.mkdir(exist_ok=True,parents=True)
    f.write_text(text,encoding='utf8')
def export_csv(path,headers,rows):
    (OUT/path).parent.mkdir(exist_ok=True,parents=True)
    with (OUT/path).open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f,lineterminator='\n')
        w.writerow(headers)
        w.writerows(rows)
def js(obj):
    return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def table(name):
    return [line.split('|') for line in read('curriculum/'+name+'.txt').splitlines() if line and not line.startswith('#')]
def make_units():
    teaching={k:dict(goal=g,trap=t,load=l,teach=teach,choice=c) for k,g,t,l,teach,c in table('teaching')}
    books=defaultdict(list)
    seen=set()
    for book,start,k,entries in table('books'):
        for j,entry in enumerate(entries.split('/'),int(start)):
            assert k[0]==book[0] and (book[:2],j) not in seen,(book,j)
            seen.add((book[:2],j))
            books[k].append([book,j,entry])
    for term,n in zip([str(y)+s for y in range(1,7) for s in '上下'],[16,18,23,21,20,20,20,23,18,21,19,19]):
        assert sorted(j for t,j in seen if t==term)==list(range(1,n+1)),term
    units={}
    for k,name,p,h in table('units'):
        units[k]=dict(code=k,name=name,year=int(k[0]),strand=STRANDS[k[1]],page=int(p),hours=h,prior=PRIOR.get(k,''),books=books[k],apps=[],**teaching[k])
        assert bool(books[k])==(k[1]!='F'),k
    assert len(units)==len(teaching)==97 and len(seen)==238 and set(books)==set(units)
    for y in range(1,7):
        assert sum(float(r['hours']) for r in units.values() if r['year']==y and r['hours']!='-')==95
    return units
def catalog(units):
    apps=[]
    for f in sorted((SRC/'apps').glob('*/meta.json')):
        a=json.loads(f.read_text())
        a['id']=f.parent.name
        assert re.fullmatch('[a-z0-9-]+',a['id'])
        assert a['status'] in STATUSES and a['objective'] and a['activity'] and a['trap'] and a['units']
        if a['status']==STATUSES[-1]:
            assert (ROOT/'approvals'/(a['id']+'.md')).is_file(), 'Owner approval is required'
        if a['status']==STATUSES[0] and '--dev' not in sys.argv:continue
        a['years']=sorted(set(int(k[0]) for k in a['units']))
        a['strands']=list(dict.fromkeys(units[k]['strand'] for k in a['units']))
        for k in a['units']:
            units[k]['apps'].append(a['id'])
        apps.append(a)
    return sorted(apps,key=lambda a:a['order'])
def notes_for_original_catalog(units):
    lessons={(b,j): (r,t) for r in units.values() for b,j,t in r['books']}
    linked=set()
    for b,num,selected,guide in table('lesson-links'):
        key=(b,int(num))
        assert key in lessons and key not in linked and guide,key
        linked.add(key)
        r,t=lessons[key]
        ids=selected.split(',') if selected else []
        assert set(ids).issubset(r['apps']) and len(ids)==len(set(ids)),(key,ids,r['apps'])
        r.setdefault('lessons',{})[b+'-'+str(key[1])]=dict(apps=ids,guide=guide)
    assert {k for k in lessons if k[0][0]=='1'}.issubset(linked)
def lesson_links(units):
    # Modern Primary Mathematics, second edition. The upper and lower terms
    # restart at lesson 1. A lesson can span two EDB units (for example 4上A-1).
    items=[]
    by_term=defaultdict(list)
    linked=set()
    for b,num,codes,title,selected in table('app-lessons'):
        n=int(num)
        keys=codes.split(',')
        assert re.fullmatch('[1-6][上下][AB]',b) and title and all(k[0]==b[0] and k in units for k in keys)
        by_term[b[:2]].append(n)
        linked.update(keys)
        ids=selected.split(',') if selected else []
        available={a for k in keys for a in units[k]['apps']}
        assert len(ids)==len(set(ids)) and set(ids).issubset(available),(b,num,title,ids,available)
        if not ids:continue
        items.append(dict(key=b+'-'+num,year=int(b[0]),label=f'第{num}課　{title}',apps=ids,
                          strands=list(dict.fromkeys(units[k]['strand'] for k in keys))))
    assert linked=={k for k in units if k[1]!='F'}
    terms=[str(y)+s for y in range(1,7) for s in '上下']
    assert list(by_term)==terms
    for term,n in zip(terms,[16,18,21,20,17,15,20,20,16,16,14,15]):
        assert by_term[term]==list(range(1,n+1)),term
    available={(k,int(code[0])) for code,u in units.items() for k in u['apps']}
    assert available=={(k,t['year']) for t in items for k in t['apps']},'Every app needs a lesson for each listed grade'
    return items
def exports(units,apps):
    index={a['id']:a for a in apps}
    def names(r):
        return '、'.join(index[i]['title'] for i in r['apps'])
    export_csv('data/coverage.csv',['級別','範疇或類別','課程編號','官方名稱','學習內容印刷起頁','參考小時','教材對應','學習目標摘要','可診斷的錯誤想法','認知負荷來源','策略與追問','教學媒介選擇','原站參考','新教具（部分目標）','開發情況'],
      [[r['year'],r['strand'],r['code'],r['name'],r['page'],r['hours'],'、'.join(f'{b} {j} {t}' for b,j,t in r['books']) or '跨課題',r['goal'],r['trap'],r['load'],r['teach'],r['choice'],r['prior'],names(r),'有新教具' if r['apps'] else '沿用原站' if r['prior'] else '未設獨立教具'] for r in units.values()])
    headers=['冊別','課次','目錄課題','主要單位','官方名稱','新教具','原站參考','配對範圍','課堂操作和提問','試用站連結']
    rows=[]
    for r in units.values():
        for b,j,t in r['books']:
            detail=r.get('lessons',{}).get(b+'-'+str(j))
            matched=detail or r
            urls=' '.join('https://hkluiml.github.io/maths-lab/apps/'+i+'/' for i in matched['apps'])
            rows.append([b,j,t,r['code'],r['name'],names(matched),r['prior'],'本課' if detail else '所屬單位',matched.get('guide',''),urls])
    rows.sort(key=lambda row:(row[0],row[1]))
    export_csv('data/contents.csv',headers,rows)
    export_csv('data/primary1.csv',headers,[row for row in rows if row[0][0]=='1'])
    export_csv('data/tools.csv',['教具','課題','狀態','年級','單位','學習目標','操作','易錯提醒','相對路徑'],
       [[a['title'],a['topic'],a['status'],'、'.join(map(str,a['years'])),'、'.join(a['units']),a['objective'],a['activity'],a['trap'],'apps/'+a['id']+'/index.html'] for a in apps])
    save('data/units.json',json.dumps(list(units.values()),ensure_ascii=False,indent=1))
    save('data/tools.json',json.dumps(apps,ensure_ascii=False,indent=1))
def font_css():
    tags=''
    for family,name,weight in [('LabNums','nunito','600 1000'),('LabTC','chirongoroundtc','600 1000')]:
        data=base64.b64encode((SRC/'fonts'/(name+'.woff2')).read_bytes()).decode()
        license=read('fonts/'+name+'-OFL.txt')
        tags+=f"/*{license}*/\n@font-face{{font-family:{family};font-weight:{weight};font-display:swap;src:url(data:font/woff2;base64,{data})format('woff2')}}\n"
    return tags
def page(title,html,css,code,fonts,mobile='#f3f8ef'):
    return f'''<!DOCTYPE html>
<html lang="zh-HK"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="{mobile}"><meta name="referrer" content="no-referrer">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%2305827b'/%3E%3Cpath d='M32 5Q34 29 59 32Q34 35 32 59Q29 35 5 32Q29 29 32 5' fill='%23ffde56'/%3E%3C/svg%3E">
<title>{escape(title)}</title><style>{fonts}{read("common/base.css")}{css}</style></head>
<body>{html}<dialog id="dialog" aria-label="詳細資料"><button id="closeDialog" class="round" data-close aria-label="關閉"></button><div id="modalContent"></div></dialog>
<noscript>請啟用 JavaScript 使用互動教具。</noscript>
<script>(()=>{{
{read("common/base.js")}
{code}
}})();</script></body></html>'''
def build():
    units=make_units()
    apps=catalog(units)
    lesson_items=lesson_links(units)
    if '--apps-only' in sys.argv:
        save('data/tools.json',json.dumps(apps,ensure_ascii=False,indent=1))
    else:
        notes_for_original_catalog(units)
        exports(units,apps)
    fonts=font_css()
    arts=''
    for a in apps:
        p='apps/'+a['id']+'/'
        helpers='\n'.join(read('art/'+k+'.js') for k in a.get('art',[]))
        modules=a.get('modules',[])
        assert all(re.fullmatch('[a-z0-9-]+',m) for m in modules)
        if modules:helpers+='\n'+'\n'.join(read('modules/'+m+'.js') for m in modules)
        code='const info='+js(a)+';\n'+helpers+'\n'+read('common/app.js')+'\n'+read('common/classroom.js')+'\n'+read(p+'game.js')
        css=read('common/app.css')+'\n'+read('common/classroom.css')+'\n'+''.join(read('modules/'+m+'.css')+'\n' for m in modules)+read(p+'game.css')
        save(p+'index.html',page(a['title']+' · 數學探索島',read('common/app.html'),css,code,fonts))
        if (SRC/p/'cover.js').exists():
            arts+='covers['+js(a['id'])+']=()=>{'+read(p+'cover.js')+'};\n'
    for k in (['index'] if '--apps-only' in sys.argv else ['index','teacher']):
        if not (SRC/'home'/(k+'.html')).exists():continue
        code='const apps='+js(apps)+';\n'
        if k=='index':
            code+='const lessonItems='+js(lesson_items)+';\n'
            code+='const topics='+js({k:[r['strand'],r['name']] for k,r in units.items() if r['apps']})+';\n'
            art_names=list(dict.fromkeys(['panda','boat','bus']+[key for a in apps for key in a.get('art',[])]))
            code+='\n'.join(read('art/'+key+'.js') for key in art_names)+'\nconst covers={};\n'+arts
        else:
            code+='const units='+js(list(units.values()))+';\n'
        code+=read('home/'+k+'.js')
        save(k+'.html',page('數學探索島 · '+('小一至小六互動教具' if k=='index' else '教師手冊'),read('home/'+k+'.html'),read('home/'+k+'.css'),code,fonts))
    print('Verified 97 units / 208 second-edition lessons /',len(lesson_items),'linked /',len(apps),'apps',flush=True)
if __name__=='__main__':
    build()
