# Drink Roulette｜今天喝什麼？

手機優先的純前端飲料店轉盤，無第三方依賴。開啟 `index.html` 或以本機 HTTP 靜態伺服器瀏覽。支援店家編輯、等機率抽選、歷史紀錄、本機儲存、減少動畫與地圖搜尋。

## 開發

`python3 -m http.server 8000`，瀏覽 http://localhost:8000 。Node.js 20+ 執行 `node --test tests/wheel.test.cjs`。

## 部署

靜態網站，不需要後端。Cloudflare Pages Git 整合：main 分支、無建置指令、輸出目錄 `/`。也可使用 Workers Static Assets，僅上傳 index.html。

[Figma 設計](https://www.figma.com/design/W0yiZsY6G8lqvIEMcqUYwS)
