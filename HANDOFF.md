# 萬古仙途｜01 主程式交接

2.0.41 Build 181 測試追加｜冒險「掉落」按鈕金色提示。近期傳說掉落查看即解除新件提示。功法升重、升品、靈獸進化、傳說裝備升境與器靈可升階按現有資源逐項判定，點選僅導覽，保留手動確認與裝備保護。正式版尚未合併。

2.0.41 Build 181 測試追加｜藏經秘攤分行顯示目前重數與上限、熟練度、升重殘頁。未收藏顯示合成殘頁。舊版重複取得曾自動升重，既有重數保留。手動升重、存檔與掉率未改。

2.0.41 Build 181 測試分支 · 線上掉落統一，詳見 [掉落表](DROP_RATES.md)。靈獸進化與功法升重由玩家按鈕執行，熟練度自動累積。144 項測試通過，另以 SQLite 雙人測試菁英、長老、妖王、重連與結算。需一併部署網頁、adventure25 與 Worker，尚未合併或部署。

**2.0.41 測試分支更新（尚未合併）** 領地王每勝抽一本，黃 45%、玄 35%、地 19%、天 1%，移除地品 40 勝保底。保留指定首通與獨立殘頁、尋道保底。靈獸重複 +1，已滿 100 專屬或達三階改得萬用，進化先用專屬。既有存量不回溯。單人及雲端離線掉落按同區最近 20 場巡遊耗時與勝負估計，無樣本每分鐘 1 勝，全敗 0 勝。一般巡遊每勝 8% 裝備，掉裝後 25% 抽靈獸，6 次 1% 凝靈砂，黃 3%、玄 0.3% 互斥。保留經驗、靈石與單人仙鑄材料計時。雲端需同步更新 Worker。

2.0.41 測試追加修訂，停用體魄勝利骨文、長老與妖王寶術及保底、領地王寶術及重複轉骨文、指定地圖奇遇功法、秘境隱藏寶箱與末層天品功法。保留既有骨文、秘典、功法及寶術等級，已學寶術沿用招式欄。

## 2.0.41 測試分支

2.0.41 Build 181 僅在測試分支，等待玩家確認，不合併或部署。正式版 2.0.40 Build 180。

依招式選用流火與落雷，單機、雲端、演武場保留劍一化劍與普攻武器。雲端表改為 13 招火系、22 招雷系，另有前端至寶與神通。純元素招式不再吃原本硬指定的武器流派加成。功法圖鑑和藏經秘攤以已學重數、該品專屬殘頁數降序，未學算零重。六項舊掉落已停用，詳見[完整掉落核對](DROP_RATES.md)。

Node 24 測試 144/144。隔離 SQLite 雙角色重連、22,176 組關卡、17,424 組招式比對通過。mobile41.cjs 在 Chromium 390×844 驗證排序、演武場、火雷命中時間、劍一、進化與熟練度。八段 Wi-Fi 包逐段雜湊與解壓一致。未做兩台實體 iPhone、兩個真人帳號或正式站驗收。

## 本次交接

2.0.40 / Build 180 · 2026-12-30。靈獸二階需鍛骨、三階需金丹，每次扣 100 碎片。保留已進化階數。雲端每勝為當場主修與最多兩本輔修各加 1，依玩家、房間與功法累計差額。依玩家最新決定不補歷史勝場。招式流派固定，武器專屬詞綴限同流派與普攻，保留一般屬性和劍一化劍。

Node 24 測試 136/136，隔離 SQLite 雙角色異書、退隊重連與重送通過。Chromium 390×844 的 mobile38、mobile40 通過。關卡 22,176 組、招式 17,424 組比對通過，8 個分段雜湊與解壓內容一致。尚未驗證兩個真人 Google 帳戶、實機長掛與特定 Wi-Fi。

[PR #35](https://github.com/daalt77/wangu-xiantu/pull/35) 已合併 [fd1c6f3](https://github.com/daalt77/wangu-xiantu/commit/fd1c6f31c930f06bd537d178e134efb3a76bb4f3)。Cloudflare 預覽建置 a4177b2 成功。2026-12-30 實際驗證固定入口從 2.0.39 公告按「儲存並重新載入」及 Wi-Fi 分段入口均到達 2.0.40 登入頁。release.json?v=180 回報 Build 180，正式 Worker 回報 2.0.40-team1。

雲端 release 為 2.0.40-team1。既有房間更新客戶端後，角色同步並從下一波套用。下一預計版本 2.0.41 Build 181。

**2026-12-30（台灣）** · [回首頁](README.md) · [工作清單](TODO.md) · [問題追蹤](BUGS.md)

## 新聊天室從這裡開始

> 接手《萬古仙途》主程式。先讀 daalt77/wangu-xiantu 的 main 分支 HANDOFF.md、TODO.md 和 BUGS.md，再查 release.json、最新合併與未合併 PR。以實際程式確認規則。保留角色、裝備、好友與結算紀錄。先說明目前版本和接下來要做的事，等我指定開發項目。

換聊天室不用重建專案、重創角色或退出隊伍。這份文件只記交接時的狀態。若主分支有新提交，先比較 [最後一次遊戲合併至今](https://github.com/daalt77/wangu-xiantu/compare/e5199f938ddce395fa68d174fbffb814ffa25171...main)。文件更新本身不代表遊戲發版。

## 2.0.39 歷史交接快照

| 核對點 | 交接時結果 |
|---|---|
| 儲存庫 | [daalt77/wangu-xiantu](https://github.com/daalt77/wangu-xiantu)，主分支 main |
| 遊戲提交 | [PR #33](https://github.com/daalt77/wangu-xiantu/pull/33) · [e5199f9](https://github.com/daalt77/wangu-xiantu/commit/e5199f938ddce395fa68d174fbffb814ffa25171) |
| [固定入口](https://daalt77.github.io/wangu-xiantu/) 與 [分段入口](https://daalt77.github.io/wangu-xiantu/wifi.html) | 都實際載入 2.0.39 登入頁。玩家書籤不必加版本參數 |
| [更新檢查](https://daalt77.github.io/wangu-xiantu/release.json) | 2.0.39，Build 179 |
| [雲端戰場](https://wangu-cloud-test.daf7895123.workers.dev/health) | release 為 2.0.39-team1。version 25、adventure 26 是協定欄位，勿當成遊戲版號 |
| 下一版 | 2.0.40 / Build 180 僅為預計編號，先核對有無其他版本插隊 |

玩家最近希望節奏放慢但保住收益。單人和正式雲端戰鬥為原速 75%，每勝經驗與靈石多三分之一，零頭累計，離線計時不加倍。已做切頁暫停戰場刷新、返回重新讀取與過期回應保護。先驗證實際收益與真機穩定性，勿因過去的 85% 提案再次疊乘。[數值及限制](BALANCE.md)

## 已做過哪些驗證

2.0.39 的 134 項測試、隔離 SQLite 雙角色、手機尺寸模擬、22,176 組關卡與 17,424 組招式比對通過。第一次建置缺少測試環境中的 replay73 和收益函式，補齊 reference.mjs、compare.mjs 後重建成功。正式入口、版本檔與 Worker 都曾核對。未登入兩個真人 Google 帳號，也未實測玩家家中 Wi-Fi 或整夜雙機掛機。比對涵蓋部分公式，不能據此推論所有被動、掉落與畫面完全相同。

## 從乾淨的儲存庫重跑

在根目錄以 Node 24 執行。完整取出 beasts 圖檔，否則美術測試會報缺檔。雲端建置另依 [wrangler.jsonc](wrangler.jsonc) 的實際指令及 Node 版本。

```sh
git status --short
git log -5 --oneline
cat release.json
node --test --test-concurrency=3 party-lab/*.test.mjs party-lab/bag-sale.test.cjs
node party-lab/cloud/check-party.mjs
node party-lab/compare.mjs index.html
node party-lab/compare-heroes.mjs index.html
```

手機模擬另需可載入的 Playwright 和 Chromium。設定 CHROMIUM 為瀏覽器執行檔絕對路徑，執行 `node party-lab/mobile38.cjs && node party-lab/mobile40.cjs`。此腳本攔截網路並模擬慢回應，檢查彈窗、卡片、返回同步與推圖操作。真機驗收另見 [BUGS.md](BUGS.md)。

## 發版與復原順序

1. 從最新 main 開工作分支，核對其他人正在修改的檔案。先重現問題，再做單人和雲端對照。若僅改文件，跳過遊戲版號、資源重包與存檔遷移。
2. 遊戲發版時同步 index.html 標題、gameRelease、公告、變動模組的快取版本、release.json 和 cloud-worker.mjs 的 release。勿隨遊戲版號改動協定版本。
3. 定稿後用 `node party-lab/package33.mjs ../wifi-next --inline` 輸出至不存在的新目錄。把產生的 wifi.html 和它引用的 .bin 複製回根目錄。核對每段雜湊，依清單順序串接、gzip 解壓後須與 index.html 逐位元組一致。保留舊版仍引用的分段檔。
4. 跑上述測試，檢查差異沒有帶入個人存檔或密鑰。更新 [紀錄](CHANGELOG.md)、[數值](BALANCE.md)、[待辦](TODO.md)、[問題](BUGS.md) 和本頁，變更資料表時更新 [索引](CATALOG.md)。
5. 按當次授權上傳 PR。確認 Cloudflare 的成功結果對應最後提交。預覽網址可能未開放。過去使用者接受隔離雙角色通過後上線，仍須依本次指示判斷是否合併。失敗先停止合併，保存錯誤和重現步驟。
6. 合併後確認 main、兩個入口、更新檔與健康檢查。若尚在部署，區分已合併與已上線。避免因串流中斷重建同一 PR。建議雙方在當前戰鬥結束後儲存重載。
7. 重大異常先記下版本、平台、操作與結算前後差額。用修正 PR 或可相容的回退 PR 恢復上一版行為，確認舊客戶端讀得到新存檔，更新檢查仍可識別修正版。不要強推 main、清空資料庫、倒退結算游標或用舊存檔覆蓋新進度。

## 每次交接留下的資料

日期／正式版與 Build／合併 PR 和 SHA／已驗證入口／功能差異／測試結果與未測範圍／未完成事項編號／下一步。只記可重現資訊，勿收錄登入憑證、真實房號、好友碼或個人存檔。
