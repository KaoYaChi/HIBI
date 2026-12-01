# RC3 測試報告

## 已執行且通過
- Node --check：index.html 內嵌 JS、rc3.js、sw.js。
- Node WebCrypto：AES-GCM 中文往返、不同 IV、變更 AAD 拒絕解密。
- 復原金鑰：32 bytes 編碼為 52 字元；大小寫及分隔符正規化。
- commitSnapshot 使用模擬 atomic：首次寫入、單篇修改僅寫一筆、無變更不寫、刪除只移除對應記錄。此測試不等同真實 IndexedDB 交易測試。
- PDF 封裝：測試 JPEG 產生有效 PDF 1.4；pdfinfo 確認 A5 419.528 × 595.276 pt。未驗證 Canvas 實際中文排版。
- Manifest、SW 相對路徑與 ZIP 靜態檢查。

## 受阻／未通過驗收
Chromium + Playwright 已嘗試啟動本機 HTTP 站點，導覽遭 ERR_BLOCKED_BY_ADMINISTRATOR 阻擋。沒有完成瀏覽器端到端測試，不應視為通過。沒有 iPhone 真機或獨立安全審計。

## 必須實測（不得以實作替代驗收）
- [ ] RC2 未加密與加密資料遷移，含錯誤密碼及中途失敗回滾。
- [ ] 3 秒、10 秒、切換及鎖定保存；強制關閉後重新開啟、故障重連。
- [ ] PIN、密碼短語、復原金鑰複製／分享／確認、錯誤密碼及修改。
- [ ] 背景遮罩、鎖定、iOS 鍵盤與深色模式。
- [ ] 加密／明文備份，分享至檔案，重新選取 .hibi，確認取消不誤標備份。
- [ ] 三種還原方式、衝突、損毀檔案、有效未來日期；還原失敗不改原資料。
- [ ] PDF 兩種版型、三種紙張、繁體中文、長文、全年度空白輸出記憶體。
- [ ] GitHub Pages 子路徑部署、安裝、離線、更新、持久性授權、Safari 與主畫面儲存差異。

## 已知限制
短 PIN 離線攻擊、背景寫入及截圖時機不可保證；點陣 PDF 不能搜尋文字、依賴系統字型，可能耗用較多記憶體；多分頁同時編輯未支援；備份保存由使用者確認；未實際部署。候選版僅使用測試資料。

## RC4 增量測試
- Node 語法檢查：index.html 內嵌腳本、rc3.js、sw.js 通過。
- 模擬測試：專屬儲存鍵清除且保留無關鍵、資料庫刪除 blocked / success / error 回呼通過。
- 尚未執行真實 IndexedDB 刪除、多分頁競態、Safari / iPhone 主畫面 App 及離線更新的端到端測試。請以測試資料驗收。

## RC4（修訂 2）本次實測
- Node --check：index.html 內嵌 JavaScript、rc3.js、sw.js 通過。
- Node WebCrypto + 模擬原子交易與對話框回呼：錯誤 PIN 拒絕停用、停用無備份提示、模擬轉換失敗保留加密資料、儲存失敗阻擋停用、正確密碼轉換明文並保留中文內容及外觀設定、密碼短語重新加密（資料層）、錯誤密碼或文字拒絕清除、安全設定不同拒絕清除、正確密碼及文字才授權、未啟用時跳過密碼。上述九組檢查通過。模擬清除只驗證授權，未真實刪除 IndexedDB。
- Playwright + Chromium 測試路由 https://hibi.test/hibi/ 導覽遭 ERR_BLOCKED_BY_ADMINISTRATOR，未進入 UI 測試。
- 待驗收：真實 IndexedDB 原子轉換及回滾、密碼開關與復原金鑰 UI、備份入口、實際刪除及 reload、同版／舊版多分頁競態、Service Worker 更新與離線、iPhone Safari / 主畫面 App。不得視為已通過。
- 安全提醒：多分頁同時編輯不支援，舊版分頁不具新版安全設定比對；操作前關閉其他 HIBI 分頁。未執行獨立安全審計。
