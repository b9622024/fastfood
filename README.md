# 速食營養速算

台灣常見五大速食品牌與早餐情境的靜態營養計算網頁。速食版本包含完整的一般品項、麥當勞沾醬份數，以及 SUBWAY 潛艇堡、火焰烤餅與精選沙拉客製計算；早餐版本涵蓋中式早餐、西式早餐、便利商店與自己準備。

## 開啟方式

直接開啟 `index.html` 使用速食版本；開啟 `breakfast.html` 使用早餐版本。也可以在資料夾內啟動任一靜態網頁伺服器。早餐版本支援一般份數、飲品小中大容量與 ml 微調，以及鍋貼、小籠包、雞塊、自備早餐和乳清蛋白的顆數、公克數或毫升數換算。早餐搜尋欄會依中式、西式、便利商店、自備早餐顯示不同範例。

## 部署建議

這是一個純靜態網站，不需要打包指令。若部署到 Vercel，專案根目錄維持目前這層即可，入口檔是 `index.html`，早餐版則透過 `/breakfast.html` 開啟。

建議目錄：

```text
/
  index.html
  app.js
  sources.html
  breakfast.html
  breakfast.js
  breakfast-sources.html
  styles.css
  README.md
```

如果未來想讓網址更漂亮，也可以改成：

```text
/
  index.html
  styles.css
  fastfood/
    index.html
    app.js
    sources.html
  breakfast/
    index.html
    breakfast.js
    sources.html
```

目前最省事的做法是先維持同一層檔案，確認 Vercel 重新部署後可用，再視需要整理成資料夾版本。

## 資料原則

- `台灣官方`：品牌台灣官網可直接核對的每份營養資料。
- `品牌參考`：品牌其他市場公開的營養資料，可能與台灣配方或份量不同。
- `資料庫估算`：官方未完整公開時，採可信營養資料庫或同配方品項估算。
- 頁面不將參考值包裝為台灣官方精準值，詳細方法與連結請見 `sources.html`。
