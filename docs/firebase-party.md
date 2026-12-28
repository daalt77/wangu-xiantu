# 同行修復的 Firebase 規則核對單

此分支未取得正式規則，也未部署任何規則。先在測試專案比對既有規則，再以兩名成員、第三個非成員和舊版客戶端做允許及拒絕測試。保留其他集合的原則。以下是路徑需求，不應將整個資料庫設為可讀寫。

## Firestore

僅允許本人 get 自己的 players/{uid}、建立首版、交易更新下一版。禁止 list 和 delete。若有舊版格式或其他後端寫入，先確認相容性。以下為該路徑的規則片段，需併入現有 rules_version 2 的 documents 區塊，檢查父層與萬用 match 沒有更寬的 allow。

```
match /players/{uid} {
  function self() {
    return request.auth != null && request.auth.uid == uid;
  }
  function valid() {
    let p = request.resource.data;
    return self() && p.schema == 248 && p.state is string &&
      p.state.size() < 900000 && p.revision is int &&
      p.updatedAt == request.time && p.roomId is string &&
      (p.roomId == '' || p.roomId.matches('^[0-9]{6}$'));
  }
  allow get: if self();
  allow create: if valid() && request.resource.data.revision == 1;
  allow update: if valid() && request.resource.data.revision == resource.data.revision + 1 &&
    request.resource.data.diff(resource.data).affectedKeys().hasOnly(['schema','state','revision','roomId','updatedAt']);
}
```

## Realtime Database

- rooms/$id 限六位數。建立交易需要對空節點的讀取權，僅允許已登入者在不存在時建立 owner 為本人的房間。已存在的房間只供 owner 或 guest 讀取。禁止覆蓋、清空或更改 key、owner。加入使用 guest 和 joined 一次性原子更新，須在兩欄皆不存在、房間有效未關閉、加入者不是 owner 時才可寫入本人 UID 及伺服器時間。不得允許 guest 被替換或重寫加入時間。
- presence/$uid/$session 只允許本人上線或移除自己的連線。builds/$uid、acks/$uid 交易限制本人，acks 必須為非遞減整數且不大於自己的 bank.seq。closed 只允許成員從未關閉轉為 true。
- live 使用父節點交易。除了原本的 p、at、paused、leaderId、session、rate、samples、bank，需允許 clients/$uid、sent/$uid、receipts/$uid、advance、p/pilot 和 p/fight/foes/$i/pass74。保留既有資料，這些欄位在第一次交易前可能不存在。領隊切換要驗證舊租約已過期或已暫停，或同帳號更新登入版次。驗證交易時間與伺服器 now 偏差，拒絕時間倒退。
- 非領隊也須能在不更動領隊及戰況下登記自己的 clients、提交已保存的送出序號、更新本人 receipts、清理已確認的本人 items、提出 advance。限制會員只能更新自己的收據與會話，不可降低累計值或移除未確認項目。RTDB 父層授權會涵蓋子層，須在父層限制刪除並配合 validate，不能只靠子層 write。
- Firestore state 和 builds 是 JSON 字串，RTDB 無法跨庫驗證 Firestore 已提交。若要對不受信任或仍在使用舊版的客戶端強制執行所有結算規則，應以受信任後端處理領隊和獎勵交易，或在維護時段阻擋舊版寫入。切勿為了消除權限錯誤放寬為所有已登入者可寫整間房。
