# Google 登入驗證

遊戲使用 signInWithPopup。彈出頁仍可顯示 Firebase 的 authDomain。程式不啟動 signInWithRedirect，也不呼叫 getRedirectResult。初始化時先明確執行 setPersistence(auth, browserLocalPersistence)，再等待 authStateReady。只有玩家點擊才會開窗。

初次啟動與玩家手動登入各有 10 秒期限。每次嘗試共用一個期限，包含進入角色前的遠端讀取。逾時後不處理該次尚未完成的結果。瀏覽器切到背景時可能暫停計時器，回到前景才有機會顯示錯誤。網頁不能代替玩家關閉 Safari 切換出去的第三方視窗。若選帳號超過 10 秒，回到遊戲頁按「重試登入」。SDK 初始化失敗時按鈕會由玩家手動重新載入。已取得登入狀態但存檔讀取失敗時先重試讀取，不會另開多個視窗。

## 故障定位

| 顯示階段或代碼 | 優先核對 |
|---|---|
| 載入 Firebase SDK、保存或還原登入狀態 | 確認裝置能連到 www.gstatic.com，瀏覽器可使用網站資料 |
| Google 登入視窗、auth/popup-blocked | 使用一般 Safari 分頁，確認本站有開窗權限 |
| auth/timeout、auth/network-request-failed | 記錄顯示階段、網路與時間，對照同一裝置的 Wi-Fi 與行動網路 |
| Firestore 讀取永久存檔、permission-denied | 核對專案、預設資料庫及 players/{uid} 本人讀取規則，勿開放其他集合 |
| RTDB 核對房間、PERMISSION_DENIED | 核對房間與成員權限，登入修補沒有改變領獎和寫入條件 |

不需要回報 Google 憑證、Token、完整跳轉網址或包含個人資訊的存檔。

## 離線測試

安裝 Python Playwright、Chromium 及 WebKit，從專案目錄執行 `python tests/auth-safari.py`。如有自訂 WebKit 路徑，設定 WEBKIT_BIN 指向啟動器。程式抽出實際 Party246 登入程式，攔截所有網路，注入模擬 SDK。兩個引擎各覆蓋 11 個情境，包括 SDK 載入停滯、持久化停滯、還原停滯、開窗逾時、存檔讀取逾時、彈窗遭拒、取消、網路失敗、讀取權限不足、儲存遭拒及登入還原。逾時測試使用實際的 10 秒期限，並模擬遲到的成功回應。

測試不代表已取得正式 Firebase 的規則、實際 Google 授權或實機 Safari 的網路紀錄。
