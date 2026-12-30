# 萬古仙途｜專案總表

## 2.0.42 Build 182 測試分支

格擋反擊更新（單人及雲端雙人）｜以顯示單位計算，反擊＝（減傷前來傷 × 50% ＋ DEF 物防 ＋ 九劫不滅經啟用時的最大氣血 × 3%）×（1 ＋ 金剛鎮岳功 50% ＋ 九劫不滅經 30%）。最後按戰鬥單位取整，再計敵方減傷與護盾。攻擊與法術格擋共用一般上限 75%，每本生效的格擋功法加 5 個百分點，最多兩本，檮杌斬另加 5 個百分點。金身鎮岳三回合強制格擋。持續扣血不觸發反擊。
回歸範圍包含四種功法組合、普攻、招式、法術、護盾、雙人重連及手機版面。待正式雙帳號實機驗收。

升品每跨一品增加 10 個百分點，黃玄地天升至天品分別為 130%、120%、110%、100%。招式基礎威力每品補 18（一般全體與全體轉單體）或 29（其他正威力招式）。熟練上限依現品階 1800／3600／7200／14400，保留舊點數及解鎖階段 keepStage42。原生天品限定主輔修入門啟用道韻，傳承不啟用。

本機 144 項回歸與 2 項道韻測試通過，另驗證手機版面、18 本啟用條件、雙人模擬與重連、22176 波次和 17424 組招式比對。待實機雙帳號驗收與核准合併，未更新正式服。

配置功法與換招清單將修煉中的主修、輔修及其關聯招式置頂，組內依天、地、玄、黃排列，無功法品級的招式列於後方。已配招保留出招編號。藏經秘攤仍依重數與專屬殘頁排序。

更換主修、輔修與卸下前顯示各欄位變化，沿用 bookStat 計算六項直接屬性加成，輔修減半合計取整，另提示契約靈獸離場。被動、戰鬥倍率不納入。確認後才儲存。既有存檔格式、掉落與戰鬥公式不變。

144 項測試、mobile42.cjs、mobile41.cjs、隔離雙人、22,176 組關卡、17,424 組招式與壓縮包校驗通過。待玩家確認，未合併。正式版 2.0.41 由 PR #36 發布，主站 Build 181、Worker 2.0.41-team1。

## 2.0.41 Build 181 發布紀錄｜2026-12-30

已獲准於回歸通過後合併 main，取代下方測試期間的暫緩發布指示。程式快照 de11e91。144 項測試、22,176 組關卡、17,424 組招式、SQLite 雙人結算與重連、390×844 手機版介面和八段壓縮包驗證通過。發布後核對網頁 Build 181、Worker 2.0.41-team1。實體雙機驗收仍待進行。

### 開發歷程（含當時狀態）

2.0.41 Build 181 測試追加｜冒險「掉落」按鈕金色提示。近期傳說掉落查看即解除新件提示。功法升重、升品、靈獸進化、傳說裝備升境與器靈可升階按現有資源逐項判定，點選僅導覽，保留手動確認與裝備保護。正式版尚未合併。

2.0.41 Build 181 測試追加｜藏經秘攤分行顯示目前重數與上限、熟練度、升重殘頁。未收藏顯示合成殘頁。舊版重複取得曾自動升重，既有重數保留。手動升重、存檔與掉率未改。

2.0.41 Build 181 測試分支 · 線上掉落統一，詳見 [掉落表](DROP_RATES.md)。靈獸進化與功法升重由玩家按鈕執行，熟練度自動累積。144 項測試通過，另以 SQLite 雙人測試菁英、長老、妖王、重連與結算。需一併部署網頁、adventure25 與 Worker，尚未合併或部署。

**2.0.41 測試分支更新（尚未合併）** 領地王每勝抽一本，黃 45%、玄 35%、地 19%、天 1%，移除地品 40 勝保底。保留指定首通與獨立殘頁、尋道保底。靈獸重複 +1，已滿 100 專屬或達三階改得萬用，進化先用專屬。既有存量不回溯。單人及雲端離線掉落按同區最近 20 場巡遊耗時與勝負估計，無樣本每分鐘 1 勝，全敗 0 勝。一般巡遊每勝 8% 裝備，掉裝後 25% 抽靈獸，6 次 1% 凝靈砂，黃 3%、玄 0.3% 互斥。保留經驗、靈石與單人仙鑄材料計時。雲端需同步更新 Worker。

2.0.41 測試追加修訂，停用體魄勝利骨文、長老與妖王寶術及保底、領地王寶術及重複轉骨文、指定地圖奇遇功法、秘境隱藏寶箱與末層天品功法。保留既有骨文、秘典、功法及寶術等級，已學寶術沿用招式欄。

## 2.0.41 測試分支

schoolBase40、arts 與 castElement41 管理招式分類和火雷軌跡。bookOrder41 供 shelf221 與 bookShelf 共用。

## 2.0.40 同步

cloud-core 從正式存檔建立 practiceIds40。room 勝場寫入 practice40，receipt 回傳 study40。apply25 和 creditStudy40 將差額及游標與背包一起存。trainPoints40 共用升階提示。schoolBase40 與 arts 記錄流派，skillScope40 限同步計算，hero.forArt40 選取不含異流派武器的加成。

[交接](HANDOFF.md) · [數值](BALANCE.md) · [逐項清單](CATALOG.md) · [歷次合併](CHANGELOG.md)

## 目前可以玩的內容

直式行動網頁仙俠掛機 RPG。主要環境是 iPhone Safari。首頁提供 Google 帳號登入和本機單機試玩。測試和重現回報時先分清楚入口、角色、是否在 W- 戰場，以及是否有第二名隊員。雲端房內只有一人仍走雲端邏輯。

| 玩家入口 | 已有內容 | 查程式的起點 |
|---|---|---|
| 冒險 | 即時巡邏、手動推圖、小關與領地王、好友、同行、掉落小窗及掛機報告 | index.html 的 panel、draw、pulse89、toggleDrops33、idleReport28 |
| 角色 | 種族立繪與體魄疊圖、配點、總數值、裝備欄、圖鑑、靈獸三階 | page188、core30、detail223、codex31、petBook |
| 修煉 | 功法主輔修、圓滿傳承、殘頁、升品升重、招式順序 | practice、receive221、inherited30、bindOrder85 |
| 背包 | 品質及部位篩選、明細、比較、換裝、鎖定、吞噬與出售 | inventory、detail223、canSell、sellMenu、feedCommit |
| 仙途及其他 | 世界進度、演武場木樁、鍛造、角色存檔與公告等功能分布於主頁及相關彈窗 | journey、more、forge、storeSlot、checkRelease |

進度以領地和過關紀錄為準。每領地五小關後再打領地王，通關才可前往下一領地。新建正式隊伍使用 W- 邀請碼或好友邀請。兩人均可主動推圖或撤退，每次推進一關。撤退和「退隊並結算」是不同動作，後者會結束整個雲端房間，離線方重連再領取。進房以較低進度對齊，個人存檔另存，不可用房間進度直接覆蓋較高的個人紀錄。

## 哪裡需要同步修改

| 範圍 | 檔案與責任 |
|---|---|
| 單人與前端 | [index.html](index.html) 包含 HTML、CSS、遊戲腳本、素材與舊檔相容程式。依函式名搜尋，小範圍修改，避免格式化整個內嵌資源檔 |
| 雲端畫面 | [adventure25.mjs](party-lab/adventure25.mjs) 的 connect、draw26、send、visible 處理輪詢、互動與戰況。index.html 的 serverOpen23 提供角色、憑證、特效與 apply25 |
| 正式戰場 | [cloud-worker.mjs](party-lab/cloud/cloud-worker.mjs) 接收請求，ARENA Durable Object 使用 SQLite。[cloud-core](party-lab/cloud-core.mjs) 的 official、command 管理對帳與指令，[room](party-lab/room.mjs) 的 step、advance、attack、nextWave、view 計算戰況 |
| 角色與戰鬥 | [character](party-lab/character.mjs) 轉角色資料，[hero](party-lab/hero.mjs) 出招與消耗，[battle-effects](party-lab/battle-effects.mjs) 處理效果，[rules37](party-lab/rules37.mjs) 處理格擋、反擊、防禦及雙人倍率 |
| 關卡與王 | [route](party-lab/route.mjs)、[encounter](party-lab/encounter.mjs)、[bosses](party-lab/bosses.mjs)、[rites](party-lab/rites.mjs) 對照主程式的地圖表、formation、make74、health101 |
| 養成與好友 | [靈獸](party-lab/beast29.mjs)、[器靈](party-lab/spirits31.mjs)、[好友](party-lab/friends33.mjs)。部分規則也內嵌在 index.html，改一邊後要查另一邊 |
| 一致性檢查 | [reference](party-lab/reference.mjs) 和 [extract](party-lab/extract.mjs) 擷取主程式片段。新增函式依賴時一併補齊測試環境；compare 和 compare-heroes 是獨立腳本 |
| 發佈 | GitHub Pages 提供固定入口和分段入口。根目錄與 [Worker 設定](party-lab/cloud/wrangler.jsonc) 分開核對。詳見 [發版步驟](HANDOFF.md) |

### 資料如何流動

1. **個人狀態**。保留 schema 248 既有角色和版次。查看 storeSlot、restoreSlot、hydrateGear、saveGear。裝備按實例 ID 辨識，陣列位置可能在同步後改變。經 JSON 複製要還原裝備存取器。確認前再次核對材料、鎖定及選取物。
2. **同步**。進房時產生 session，依玩家 seq 防止指令重送。過關檢查 zone、pass、wave。角色變更由 signature、refresh、nextBuild 銜接，下一波套用。冒險以外停止輪詢，不代表雙方一直有保持在線。
3. **收益**。房間回傳個人累計經驗、靈石、掉落及進度。apply25 配合 delta 只付差額，並處理凝靈砂、training31、books33。個人物品與領取游標一起存。重試不得重抽已領項目。隊友經驗按各自基礎和已得經驗顯示，兩人的百分比不必相等。
4. **舊隊伍**。六碼舊房仍有結算、退出及對帳相容路徑。舊房已領與尚未確認分開處理。遇到卡住先查 pendingSettlement、已確認游標與當前 session，禁止直接刪除舊房資料。
5. **好友**。friends33、links33、history33 分開記個人、關係和歷史。舊名單能提供線索，雙方有相符房間紀錄才可核對舊關係。只有顯示名稱時需以好友碼確認，避免合併同名玩家。

## 畫面約定與分工

- **01 主程式**負責整合、存檔、數值、介面與發佈。一次指定一個整合分支，避免不同聊天室互蓋 index.html。
- **02 戰鬥與招式**核對單人與雲端攻擊判定、武器軌跡、命中時間、狀態、格擋、反擊與嘲諷。施術者和招式名放在各自角色卡，傷害在受擊目標附近顯示。
- **03 美術與卡牌**維持直式水墨仙俠、暗金邊框、體魄底圖加種族立繪和名牌。靈獸橫幅置於角色上方，氣血與蓄力分列。王立繪留獨立空間。資產名稱須與程式完全相符。
- **04 測試**依 [問題清單](BUGS.md) 驗收手機、斷線、結算及舊檔，記錄可重現步驟。以上為分工建議，其他聊天室不會因本檔自動開工。

## 保留的歷史資料

原有 [登入](docs/google-login.md)、[舊同行](docs/firebase-party.md)、[同步](docs/party-sync.md)、[退隊](docs/party-exit.md)、[裝備](docs/gear-p0.md)、[仙鑄](docs/immortal-forge.md) 與 [試戰說明](party-lab/README.md) 可供追查舊版。新需求先比對正式入口實際載入的程式及測試，尤其留意原型與正式房間的權限差異。
