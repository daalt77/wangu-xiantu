# 萬古仙途｜開發紀錄

## 2.0.44 Build 184 第九輪測試（未合併）

調整領地王，修正法寶與招式同步，加入配裝篩選與跨境測試。 [領地王平衡與配裝](LORD44.md)

## 2.0.44 Build 184 第八輪測試（未合併）

神行百變調整攻速與迴避，太極體六項能力提高，修復高境界王輪轉。 雲端沿用單人法寶、法攻裝備與功法熟練增傷係數，舊快照缺少欄位時沿用原值。 [合道滿裝測試](FULL44.md)

## 2.0.44 Build 184 第七輪測試（未合併）

本命神通已接入單人及雲端雙人。加入獨立蓄力、角色說明及合道九層空身對照。 [神通及測試報告](DIVINE44.md)

## 2.0.44 Build 184 第六輪測試（未合併）

九天鎮魔的魔法雷招取物魔高值，移除道體普攻加成與感電。劍體暴擊受王減傷。更新長青、霸泉、混元附傷與太初破甲。 [測試紀錄](PATH44.md)

**2.0.44 Build 184 測試版文字更正**　命中與招式最低威力由靈巧 DEX 提升。悟性 INT 影響魔攻、魔防與靈力上限。舊存檔欄位「悟性」對應畫面靈巧，保留舊鍵。單人配點及雲端投影測試通過，未變更公式或存檔。

## 2.0.44 Build 184 第五輪測試（未合併）

本節取代第四輪待議的怪物迴避、領地王格擋與合併上限。體魄保持不變。單人、雲端角色普攻及招式共用[命中試算及測試結果](ACCURACY44.md)。新手區一般怪 1%，其他一般怪 2%，菁英 3%，敏捷型 8%，小關王 4%，長老及妖王 5%，領地王 3%。首領格擋統一 15%，第一領地全員格擋 0%。角色閃避和敵人命中懲罰合計上限 90%。182 項自動測試通過，實機連線待驗證。

## 2.0.44 Build 184 第四輪測試（未合併）

僅虛空系保留不同前階被動，相同項目取最高值。失神降低目標迴避 20 個百分點，最低 0，怪物一般迴避率尚未啟用。保留 13 招原生空間失神。178 項自動測試通過，已測單人及隔離雙人，未做實機雙機驗證。[49 式、44 條升階及已知風險](BODY44.md)。維持原角色與隊伍資料，其他十條路線僅盤點。

## 2.0.44 Build 184 第三輪測試（未合併）

本輪取代下方舊版的失神與雷系規則。[狀態測試與指定招式](DOT44.md)。失神改為命中 −40 個百分點、首次扣 1 格蓄力，持續 3 回合，重複刷新。原有延長效果最多 4 回合。雷系原麻痺來源改為共享感電，8 戰鬥秒、5 層上限、每層承傷 +5%，與易傷相加，中毒除外。單人與隔離雙人共 173 項自動測試通過，尚待真機連線及第 40 領地平衡驗證。

## 2.0.44 Build 184 第二輪測試（未合併）

[戰鬥數值及 18,480 場模擬](DOT44.md)。本節取代第一輪。流血 10%＋原生命比例，衰弱降低輸出 25%，衰老減速 15% 三回合，易傷 20%。破甲降防 40%，太虛鯨・破陣及空鏡裂隙為 70%，同類取最高。封招可普攻，禁錮重置並禁止蓄力。冰凍、暈眩、失神套用目標抗性及首領連控遞減，失神最多兩回合，麻痺每回合 40%。寒氣刷新延至 8 戰鬥秒。
168 項測試、手機尺寸單人與隔離雙人重連通過。待檢查第 40 領地純流血逾時及實機連線。正式版仍為 2.0.43。

## 2.0.44 Build 184 測試分支

本版以 [持續傷害測試](DOT44.md) 為準。單人與雲端共用 dot44.mjs 的傷害、特殊王物理抗性、蓄力減傷及交替抗性公式。新增每層穿透紀錄，保留既有裝備、功法、角色、好友與組隊資料。未改掉率、組隊難度、王對玩家施加的異常數值。尚未合併。


## 2.0.43 Build 183 發版紀錄

追加異常狀態檢查。單人中毒移除重複判定。雲端補焚訣點燃、失神、易傷等來源，修正小怪破甲、禁療、重傷、嘲諷等及控制中斷重複消耗問題。依序結算中毒、燃燒、流血。敵我狀態列可查看層數和剩餘次數或秒數。舊版停用招式維持停用。
本輪 158 項自動測試通過，含易傷獨立驗證及低血量敗北情境。264 筆招式基礎效果和對應反制比對一致。390px 瀏覽器、SQLite 雙人隔離及重連通過。尚待真機雙人驗證，發版前已重跑單人、雙人與重連測試，158 項全數通過。波次比對 22,176 次、招式參數比對 17,424 次均通過。Wi-Fi 八段還原內容與主程式一致。未變更存檔格式。

前次流血修正紀錄如下。

修正雲端「燎原血契」未套用流血及敵方狀態未顯示。沿用單人全敵各自異常命中判定，成功增加一層，持續四次，刷新保留較長剩餘次數。同步赤羽焚野、赤潮斬及對應功法類別。王卡顯示流血層數，可與嘲諷並列。未調整流血比例、掉率、角色或隊伍存檔。
154 項測試、390px 王與四名隨從狀態顯示、SQLite 雙人隔離、重連、波次及招式比對通過。待正式雙機驗證。

## 2.0.42 Build 182 發版紀錄

本節以最上方內容為準。靈獸普攻 3 次立即施招，原生《原始御靈經》入門並主輔修時「萬靈同契」改為 2 次，按各自角色判定。保留靈獸進化、碎片和好友、組隊、角色存檔。
單人及雲端雙人校正命中、閃避、暴擊、異常命中、敵方格擋與破擋。命中基礎 93% 加悟性加成每點 0.2 個百分點及器靈、靈獸加成，上限 100%。一般閃避上限 60%，靈獸格擋加成併入格擋判定。致盲未命中不反擊。更新後雙方儲存重載以更新戰鬥資料。
152 項測試通過，含蓄力、格擋與命中。另通過單人手機尺寸模擬、SQLite 雲端雙人隔離測試、重連、22,176 組波次與 17,424 組招式比對。兩支實機登入及長時間掛機尚未驗證。部署核對 release.json Build 182 與 Worker /health 2.0.42-team1。

### 本版前期測試紀錄

格擋減傷調整｜單人與雲端雙人普攻、招式及法術成功格擋後抵擋 80% 直接傷害，剩下 20% 按戰鬥單位四捨五入。金身鎮岳三回合必定格擋，仍承受剩餘傷害。先消耗既有護盾再扣血，存活才結算格擋回復與九劫道韻新護盾。格擋機率、反擊公式、閃避和持續傷害維持原規則。
149 項自動測試通過，另通過手機介面、雙人隔離模擬及重連。正式雙帳號尚未驗收。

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

2.0.41 Build 181 僅在測試分支，等待玩家確認，不合併或部署。正式版 2.0.40 Build 180。

依招式選用流火與落雷，單機、雲端、演武場保留劍一化劍與普攻武器。雲端表改為 13 招火系、22 招雷系，另有前端至寶與神通。純元素招式不再吃原本硬指定的武器流派加成。功法圖鑑和藏經秘攤以已學重數、該品專屬殘頁數降序，未學算零重。六項舊掉落已停用，詳見[完整掉落核對](DROP_RATES.md)。

Node 24 測試 144/144。隔離 SQLite 雙角色重連、22,176 組關卡、17,424 組招式比對通過。mobile41.cjs 在 Chromium 390×844 驗證排序、演武場、火雷命中時間、劍一、進化與熟練度。八段 Wi-Fi 包逐段雜湊與解壓一致。未做兩台實體 iPhone、兩個真人帳號或正式站驗收。

## 2.0.40

2.0.40 / Build 180 · 2026-12-30。靈獸二階需鍛骨、三階需金丹，每次扣 100 碎片。保留已進化階數。雲端每勝為當場主修與最多兩本輔修各加 1，依玩家、房間與功法累計差額。依玩家最新決定不補歷史勝場。招式流派固定，武器專屬詞綴限同流派與普攻，保留一般屬性和劍一化劍。

Node 24 測試 136/136，隔離 SQLite 雙角色異書、退隊重連與重送通過。Chromium 390×844 的 mobile38、mobile40 通過。關卡 22,176 組、招式 17,424 組比對通過，8 個分段雜湊與解壓內容一致。尚未驗證兩個真人 Google 帳戶、實機長掛與特定 Wi-Fi。

[PR #35](https://github.com/daalt77/wangu-xiantu/pull/35) 已合併 [fd1c6f3](https://github.com/daalt77/wangu-xiantu/commit/fd1c6f31c930f06bd537d178e134efb3a76bb4f3)。Cloudflare 預覽建置 a4177b2 成功。2026-12-30 實際驗證固定入口從 2.0.39 公告按「儲存並重新載入」及 Wi-Fi 分段入口均到達 2.0.40 登入頁。release.json?v=180 回報 Build 180，正式 Worker 回報 2.0.40-team1。

## 截至 2.0.39 的歷史紀錄

[交接](HANDOFF.md) · [數值](BALANCE.md) · [待辦](TODO.md)

涵蓋截至 2026-12-30 交接的全部 33 筆已合併 PR。標題沿用原始紀錄，日期換算台灣時間。每筆可點入 PR 看描述、測試和變更檔，或點提交看實際差異。合併不等於各版本均已逐一驗證正式環境。未經 PR 的早期討論和原型無法靠編號還原，另見 [完整提交歷史](https://github.com/daalt77/wangu-xiantu/commits/main/)。

## 開發脈絡

- 早期設計從文字戰鬥逐步改為直式即時掛機卡牌。舊稿的 25 小關、8 境、任務鎖圖與長期只限隊長推圖，均不再作為正式版驗收依據。
- #1–9 奠定裝備實例、仙鑄、同行結算與試戰。#5 名稱中的 v2.1.0 指當時原型，不是正式版升級目標。
- #10–21 從舊同行轉向雲端試戰和正式角色結算。舊文件仍可協助修復舊存檔，建新房請走 W- 流程。
- #22–27 加入靈獸進化、欄位強化、傳承、器靈、好友及功法殘頁。#22 的入門常駐被動後來改成主輔修和圓滿傳承。#25 的強化費用已包含十倍調整。
- #28–31 回復手動推圖和戰場細節，處理裝備明細、雲端格擋及嘲諷。#30 的裝備保護頁仍可能讓舊裝無法操作，#31 進一步修正資料還原。
- #32–33 先把戰鬥調至原速 85%，再改為原速 75%，非連續相乘。#33 增加每勝獎勵，更新比對腳本。

## 最新版交付紀錄

**2.0.39 / Build 179**。最初的關卡比對缺少新版收益依賴。補入 replay73 與 tempoReward39，分開檢查基本經驗及補償後金額。最後分支提交 [4bfd3b3](https://github.com/daalt77/wangu-xiantu/commit/4bfd3b3aee90b6ff521f21ad468755435396f0ef) 建置成功才合併。完整測試範圍見 [交接手冊](HANDOFF.md)。沒有對歷史收益補發或清檔。

## 合併清單

| 日期 | PR | 原始標題 | 合併提交 |
|---|---|---|---|
| 2026-12-30 | [#33](https://github.com/daalt77/wangu-xiantu/pull/33) | 萬古仙途 2.0.39｜戰鬥速度 75%、勝利經驗與靈石補償 | [e5199f9](https://github.com/daalt77/wangu-xiantu/commit/e5199f938ddce395fa68d174fbffb814ffa25171) |
| 2026-12-30 | [#32](https://github.com/daalt77/wangu-xiantu/pull/32) | 萬古仙途 2.0.38｜冒險區域更新、戰鬥速度調為 85% | [48ebf68](https://github.com/daalt77/wangu-xiantu/commit/48ebf682ea420d11ad361a8bf6ccdce2dc8abcec) |
| 2026-12-30 | [#31](https://github.com/daalt77/wangu-xiantu/pull/31) | 萬古仙途 2.0.37｜裝備明細、雲端格擋反擊與嘲諷提示 | [c0e8844](https://github.com/daalt77/wangu-xiantu/commit/c0e8844a479b1f2588a9d5da4d8337ce45bf73d5) |
| 2026-12-30 | [#30](https://github.com/daalt77/wangu-xiantu/pull/30) | 萬古仙途 2.0.36｜王關排版、雙人難度與裝備明細 | [bdd5ebb](https://github.com/daalt77/wangu-xiantu/commit/bdd5ebbd13e3733d154a643e8287222c92745c58) |
| 2026-12-30 | [#29](https://github.com/daalt77/wangu-xiantu/pull/29) | 萬古仙途 2.0.35｜縮短戰場同步間隔、切頁暫停輪詢、恢復靈獸血條 | [38e1aea](https://github.com/daalt77/wangu-xiantu/commit/38e1aea84e59c6c2eb1777ed47d0af48c03d923c) |
| 2026-12-30 | [#28](https://github.com/daalt77/wangu-xiantu/pull/28) | 萬古仙途 2.0.34｜手動推圖、雙方撤退、怪物靈力與裝備確認 | [bd7e7ea](https://github.com/daalt77/wangu-xiantu/commit/bd7e7ea8a382a1f1dee516ae91f55f9e168d0fc9) |
| 2026-12-30 | [#27](https://github.com/daalt77/wangu-xiantu/pull/27) | 萬古仙途 2.0.33｜雲端同行、好友、功法殘頁與冒險介面 | [fc077b6](https://github.com/daalt77/wangu-xiantu/commit/fc077b6be5a85efbd0e3a846c7ddb10418138f1d) |
| 2026-12-30 | [#26](https://github.com/daalt77/wangu-xiantu/pull/26) | 萬古仙途 2.0.32｜統一雲端戰場、同行經驗同步與分段載入 | [0ef91f9](https://github.com/daalt77/wangu-xiantu/commit/0ef91f9f1a1eeceedd67446e8d71dfe5301dd74b) |
| 2026-12-30 | [#25](https://github.com/daalt77/wangu-xiantu/pull/25) | 萬古仙途 2.0.31｜傳說圖鑑、器靈修習與追擊、仙鑄鎖定 | [d4669a0](https://github.com/daalt77/wangu-xiantu/commit/d4669a0cb250ef86b98bdd48c50a693f60af9238) |
| 2026-12-29 | [#24](https://github.com/daalt77/wangu-xiantu/pull/24) | 萬古仙途 2.0.30｜雙方推圖、欄位強化、圓滿傳承與戰鬥介面修正 | [c2f577c](https://github.com/daalt77/wangu-xiantu/commit/c2f577c2534082fdc2bae36bbbe2c03e65dc3e1a) |
| 2026-12-29 | [#23](https://github.com/daalt77/wangu-xiantu/pull/23) | 萬古仙途 2.0.29｜本命靈獸、三階進化與 78 張橫幅 | [42f8885](https://github.com/daalt77/wangu-xiantu/commit/42f8885e3e77d2ae8b36cb88bba6e734264b71be) |
| 2026-12-29 | [#22](https://github.com/daalt77/wangu-xiantu/pull/22) | 萬古仙途 2.0.28｜修正靈獸氣血、功法被動、武器配招與木樁，試調健體節奏 | [0073d86](https://github.com/daalt77/wangu-xiantu/commit/0073d867d075089ef175654ee92c5040de083db2) |
| 2026-12-29 | [#21](https://github.com/daalt77/wangu-xiantu/pull/21) | v2.0.27 恢復靈獸與敵方攻擊軌跡 | [6ebd56f](https://github.com/daalt77/wangu-xiantu/commit/6ebd56f699592eac538def6df9f41d33b342be27) |
| 2026-12-29 | [#20](https://github.com/daalt77/wangu-xiantu/pull/20) | v2.0.26 雲端同行同步、離線結算與登入修正 | [4af9ec0](https://github.com/daalt77/wangu-xiantu/commit/4af9ec0de02d07d38fec6aa748625f15a86f17bd) |
| 2026-12-29 | [#19](https://github.com/daalt77/wangu-xiantu/pull/19) | v2.0.25 雲端同行與正式角色結算 | [365a92a](https://github.com/daalt77/wangu-xiantu/commit/365a92a895bb8e7e7e9a7858d9377a492f409c34) |
| 2026-12-29 | [#18](https://github.com/daalt77/wangu-xiantu/pull/18) | v2.0.24 雲端優先登入與手機自動備份 | [6405172](https://github.com/daalt77/wangu-xiantu/commit/6405172fc79ba2633d24a17bd82f4817c03ef28f) |
| 2026-12-29 | [#17](https://github.com/daalt77/wangu-xiantu/pull/17) | v2.0.23 開放雲端伺服器試戰 | [85ab54d](https://github.com/daalt77/wangu-xiantu/commit/85ab54de81dc18ea1202e547846d35f9a98d3cc4) |
| 2026-12-29 | [#16](https://github.com/daalt77/wangu-xiantu/pull/16) | 伺服器試戰準備與正式存檔唯讀接入 | [5c35e4b](https://github.com/daalt77/wangu-xiantu/commit/5c35e4bc9350994f3af7f961c09465f078a3c78e) |
| 2026-12-29 | [#15](https://github.com/daalt77/wangu-xiantu/pull/15) | v2.0.22 精簡登入核對 | [d02093f](https://github.com/daalt77/wangu-xiantu/commit/d02093fa69e2e05b31bdfbecb696d50b08fb6fc8) |
| 2026-12-29 | [#14](https://github.com/daalt77/wangu-xiantu/pull/14) | v2.0.21 登入版本衝突核對及手機備份 | [ca94575](https://github.com/daalt77/wangu-xiantu/commit/ca945754e3e0ec4e7e9f4f1380264a23215f45a5) |
| 2026-12-29 | [#13](https://github.com/daalt77/wangu-xiantu/pull/13) | v2.0.20 一鍵出售可核對舊裝與查看保留原因 | [8eeec8e](https://github.com/daalt77/wangu-xiantu/commit/8eeec8eff8a216ef2cd6c605820b31ff1c24b1df) |
| 2026-12-29 | [#12](https://github.com/daalt77/wangu-xiantu/pull/12) | v2.0.19 同行戰況、隊友立繪及裝備掉落 | [3a8c74f](https://github.com/daalt77/wangu-xiantu/commit/3a8c74f77df45219a05ecbd2726ea0060e54750d) |
| 2026-12-29 | [#11](https://github.com/daalt77/wangu-xiantu/pull/11) | v2.0.18 背包可售件數與保留原因 | [09fc870](https://github.com/daalt77/wangu-xiantu/commit/09fc870fcd1148456532ca5cf9ef1235ab00ff76) |
| 2026-12-29 | [#10](https://github.com/daalt77/wangu-xiantu/pull/10) | v2.0.17 角色獨立掛機與雲端共用戰場測試 | [58f964f](https://github.com/daalt77/wangu-xiantu/commit/58f964f58ccc6ead2e183c56ff9d5a1849056e2f) |
| 2026-12-29 | [#9](https://github.com/daalt77/wangu-xiantu/pull/9) | 功法彩繪封面、被動摘要與升品缺額 | [793d273](https://github.com/daalt77/wangu-xiantu/commit/793d273f30e85c0485fe4ad57c02a60aa74b6b09) |
| 2026-12-29 | [#8](https://github.com/daalt77/wangu-xiantu/pull/8) | 靈獸獨立攻速、普攻及小型傷害字，修正中途加入補打 | [dd24f49](https://github.com/daalt77/wangu-xiantu/commit/dd24f49116c6de3aecc06560b5f45d6be52daa49) |
| 2026-12-29 | [#7](https://github.com/daalt77/wangu-xiantu/pull/7) | 修正單人建房顯示隊友帶隊及空位覆蓋房主血量 | [6842113](https://github.com/daalt77/wangu-xiantu/commit/68421138e3ba3db10c079f7066a5b8277e7af6ea) |
| 2026-12-29 | [#6](https://github.com/daalt77/wangu-xiantu/pull/6) | 同行內加入新版雙人試戰與結果核對 | [73e49ae](https://github.com/daalt77/wangu-xiantu/commit/73e49ae93e8792481b8fe7f23228fc727f657206) |
| 2026-12-29 | [#5](https://github.com/daalt77/wangu-xiantu/pull/5) | v2.1.0 雙人房間原型｜伺服器分段運算、離線補算與退隊測試 | [341a3c5](https://github.com/daalt77/wangu-xiantu/commit/341a3c57b4a0824ff985e257feb2e3b913909377) |
| 2026-12-29 | [#4](https://github.com/daalt77/wangu-xiantu/pull/4) | 戰鬥顯示修復｜武器起手、三連擊、靈獸傷害與同行回放 | [cac04f7](https://github.com/daalt77/wangu-xiantu/commit/cac04f7155acbed167f0327bece46ed5a01373a9) |
| 2026-12-29 | [#3](https://github.com/daalt77/wangu-xiantu/pull/3) | PR-2｜210 個裝備基底、六種仙鑄材料、批次打造與防誤售 | [6130195](https://github.com/daalt77/wangu-xiantu/commit/61301958773c4b39259db12954abe6e8392c3679) |
| 2026-12-29 | [#2](https://github.com/daalt77/wangu-xiantu/pull/2) | PR-1｜裝備實例、穿戴驗證、舊檔遷移與普攻特效 | [0bc7b56](https://github.com/daalt77/wangu-xiantu/commit/0bc7b56528d8e07a19a6bd8f0343db050b63eed2) |
| 2026-12-29 | [#1](https://github.com/daalt77/wangu-xiantu/pull/1) | 同行修復｜獨立退出隊伍、房主解散與斷線待結算 | [1e6a51b](https://github.com/daalt77/wangu-xiantu/commit/1e6a51b4159dfe297e7812f2a2260eb2ca435777) |
