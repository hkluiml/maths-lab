"""Regenerate optional local font subsets from Google Fonts OFL source fonts."""
from pathlib import Path
import re, sys, logging, string
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
logging.getLogger("fontTools").setLevel(logging.ERROR)
from hashlib import sha1
root=Path(__file__).resolve().parents[1]
out=root/'src/fonts'
def extract(n,chars,weights,expected):
    src=Path(sys.argv[1])/(n+'.ttf')
    data=src.read_bytes()
    assert sha1(b'blob %d\0'%len(data)+data).hexdigest()==expected
    font=TTFont(src)
    options=subset.Options()
    options.name_IDs += [13,14]
    sub=subset.Subsetter(options=options)
    sub.populate(text=chars)
    sub.subset(font)
    instantiateVariableFont(font,{"wght":weights},inplace=True)
    font.flavor='woff2'
    font.save(out/(n+'.woff2'))
    print(n,len(chars),len(font.getBestCmap()),(out/(n+'.woff2')).stat().st_size,flush=True)
s=''.join(f.read_text() for f in (root/'src').rglob('*') if f.suffix in ['.txt','.html','.js','.json','.css'] and f.parent!=out)
s+='數學探索島小一二三四五六年級我的收藏最近使用全部教具預覽進入練習挑戰自由試試看答對了再下一題思考提示學習目標教師指南回到主頁設定重設全螢幕聲音開關高低初進階基礎操作按鈕隨機檢查動手做移動放大縮小切換開始停止重播重來角柱圓錐球正方長體量度分鐘時刻容量面積周界圖形空間規律代數數據處理工具所有範疇搜尋找不到符合結果呂文樂設計及開發回答正確再試一次返回遊戲速度慢快中間按住拖動拼砌對稱大小多少兩邊顯示隱藏答案再玩更多關閉選擇標記目錄認識基本進行了解演示例子觀察問題行列更改原來現在總共每個十百千萬零第點份等倍還要加減乘除組單位元角比較不足超過公升毫厘米平方立周長高寬底邊半徑直徑名稱切割數線長度倍數因數奇偶船隻色彩菱三角形百分率等腰時鐘時間日期星期排隊名稱分子分母大小相同等值答案顯示挑戰最近用'
glyphs=''.join(sorted(set(re.findall('[\u3000-\u9fff\uf900-\uffef]',s))))
extract('chirongoroundtc',glyphs,800,'19c23f315935741f8e2079a6dc430162dd6f5826')
extract('nunito',string.printable+'×÷−±·–—℃%²³°≈≤≥π△≠…∠½¼✓→←↻',(600,1000),'2ec1f4b0676c83ef33049db87b311171699e9192')
