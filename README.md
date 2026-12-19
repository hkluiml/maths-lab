# 數學探索島

香港小學數學互動教具，設計及開發：呂文樂。獨立試用站。只以原站作備課參考，沒有修改原來的教具或連接兩站的發佈流程。

[試用站網址](https://hkluiml.github.io/maths-lab/) · [教師專區](https://hkluiml.github.io/maths-lab/teacher.html) · [開發及上線紀錄](PROGRESS.md) · [按批次下載網頁](https://github.com/hkluiml/maths-lab/archive/refs/heads/gh-pages.zip)

## 上課前

- 在入口按年級、範疇、課題或關鍵字找教具。按圖開啟，按眼睛預覽目標及操作畫面。星號收藏和最近使用只記在同一瀏覽器，不收集姓名或作答紀錄。
- 設計給教師操作，優先支援 iPad 橫放和課室 16∶9 投影。按「探索」可自由改動數值及圖形。「挑戰」保留在旁邊，方便教師拋出全班思考題、調整難度及揭示解法。音效預設關閉。
- 按「示範」直接挑選教學片段，或按右箭嘴開始第一步。每步可停下、重播，或在當前的圖上操作。左右箭嘴和簡報器的 Page Up、Page Down 都可換步驟。按書本圖示複製這一步的連結。備課時也可從預覽或教師專區直接打開指定步驟。
- 按畫筆圈出重點，用螢光筆標示對應部分，或按遮眼圖示拖出遮蓋範圍。按剔號可繼續操作教具，點遮蓋即可逐一揭開。換步驟、重設或大幅改變視窗尺寸會清除標記。瀏覽器不支援原生全螢幕時，使用隱藏工具列的展示模式。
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

每件教具在 src/apps 下有獨立目錄。meta.json 列出課程編號和教學設計，cover.js 產生原創封面向量圖，game.js 和 game.css 控制操作和場景。scenes.json 列出各示範的名稱及提問，lesson.js 會建立指定步驟的圖像。新增後補上 tests/actions 的實際操作、tests/maths 的獨立數學檢驗及 tests/scenes 的逐步畫面檢查，並覆核截圖。共用元件位於 src/common。字型檔和授權見 src/fonts。

```sh
python3 -m pip install playwright pillow
python3 -m playwright install --with-deps chromium webkit
node tests/math.cjs
python3 tests/verify.py
python3 tests/portal.py
```

數學測試需 Node.js 18 或以上。瀏覽器測試在本機 HTTP 伺服器進行，以 Chromium 1280 × 720 模擬投影，WebKit 1024 × 768 和 Chromium 1180 × 820 模擬橫向平板。兩個平板環境均測試觸控點按，另以 Chromium 送出連續觸控拖曳事件。各教具的 JSON 列明本輪實測範圍，views 保存截圖，舊版的手機截圖只作歷史記錄。本輪不處理手機及直向。載入時間來自本機，尚未以實體 iPad、學校網絡或課室投影機驗證。

發佈使用 tools/publish.sh，只允許指定的新庫，主分支提交後才發佈 docs 內容至 gh-pages 根目錄。網站只載有公開版資源，沒有教材掃描頁或學生資料。
