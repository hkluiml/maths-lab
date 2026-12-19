# 數學探索島

香港小學數學互動教具，設計及開發：呂文樂。獨立試用站。只以原站作備課參考，沒有修改原來的教具或連接兩站的發佈流程。

[試用站網址](https://hkluiml.github.io/maths-lab/) · [教師專區](https://hkluiml.github.io/maths-lab/teacher.html) · [開發及上線紀錄](PROGRESS.md) · [按批次下載網頁](https://github.com/hkluiml/maths-lab/archive/refs/heads/gh-pages.zip)

## 上課前

- 在入口按年級、範疇、課題或關鍵字找教具。按圖開啟，按眼睛預覽目標及操作畫面。星號收藏和最近使用只記在同一瀏覽器，不收集姓名或作答紀錄。
- 探索模式適合投影、共同操作及討論。挑戰模式可換題、查看解法或選難度。在書本圖示下可讀教師步驟、調音效或複製連結。瀏覽器不支援原生全螢幕時，使用隱藏工具列的展示模式。
- 所有教具都是獨立 HTML。下載後即使離線亦可操作。要用完整入口，解壓縮網頁套件後以瀏覽器開啟 index.html。個別流動裝置的檔案預覽程式不執行 JavaScript，建議直接用瀏覽器瀏覽試用站。
- 「已通過 AI 測試」表示通過已記錄的測試，仍需真人課堂驗證。「已獲本人批准」只由呂文樂本人確認，沒有自動整合至正式教學網站的程序。

## 教學資料

[課程覆蓋表](docs/data/coverage.csv) · [238 課教材對照](docs/data/contents.csv) · [教具功能、目標和狀態](docs/data/tools.csv) · [依據和教學取捨](notes/sources.md) · [小二現有教具清單](notes/p2-inventory.md)

CSV 使用 UTF-8 BOM。教師專區的每一項可展開查閱。目標為摘要，配對某課程編號只表示教具支援當中指定的內容。

## 建置和驗證

主分支存放原始碼、靜態輸出、測試及[結果](evidence)。用 Python 3.10 或以上執行以下指令即可重建，網站本身沒有第三方網絡依賴。

```sh
python3 tools/build.py
python3 -m http.server 8000 --directory docs
```

每件教具在 src/apps 下有獨立目錄。meta.json 列出課程編號和教學設計，cover.js 產生原創封面向量圖，game.js 和 game.css 控制操作和場景。新增後補上 tests/flows.py 的實際操作、tests/math.cjs 的獨立數學檢驗及截圖覆核。共用元件位於 src/common。字型檔和授權見 src/fonts。

```sh
python3 -m pip install playwright pillow
python3 -m playwright install --with-deps chromium webkit
node tests/math.cjs
python3 tests/verify.py
python3 tests/portal.py
```

數學測試需 Node.js 18 或以上。瀏覽器測試在本機 HTTP 伺服器進行，使用桌面 Chromium、觸控平板 WebKit 和觸控手機 Chromium 視窗，並非三部真機。每份 JSON 及 views 下的截圖記錄測試範圍，時間為本機載入結果。未在實際學校的網絡、投影機或實體 iPad 核實。

發佈使用 tools/publish.sh，只允許指定的新庫，主分支提交後才發佈 docs 內容至 gh-pages 根目錄。網站只載有公開版資源，沒有教材掃描頁或學生資料。
