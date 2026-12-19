"""Mark only the AI test state, after actual browser evidence has been reviewed."""
from pathlib import Path
import json,sys
root=Path(__file__).resolve().parents[1]
for key in sys.argv[1:]:
    f=root/'src/apps'/key/'meta.json'
    a=json.loads(f.read_text())
    data=json.loads((root/'evidence'/(key+'.json')).read_text())
    assert a['status']=='待測試'
    assert data['math']['cases']>0
    wide=json.loads((root/'evidence/landscape'/(key+'.json')).read_text())
    assert len(wide['screens'])==5 and not wide['errors'] and wide['status']=='PASS'
    assert all(not item['failures'] for item in wide['screens'].values())
    assert set(data['views'])=={'desktop','tablet','ipad-touch'}
    for k,r in data['views'].items():
        assert r['status']=='PASS' and not r['errors'] and r['assertions']>0
        for suffix in ['','-play']:
            assert (root/'evidence/views'/key/(k+suffix+'.webp')).stat().st_size>1000
    a['status']='已通過 AI 測試'
    f.write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n')
    print(key,a['status'])
