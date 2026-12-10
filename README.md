# muse-sample — 淺淺丘 · Muse 能力展示

Muse 個人 AI 助理的能力展示示範網站，靜態頁面，部署於 GitHub Pages。

設計取自動態雕塑展覽的美感：大字排版、展覽式分區、捲動驅動的動態裝置——但內容是 Muse 的功能介紹，主角是淺淺丘（頭像以內嵌圖片呈現）。

## 內容

- 論述：動，是為了做完——平衡、重複、節奏
- 六件作品：整理 Gmail、看懂 GitHub、建網站部署、記住提醒、退訂電子報、記住你
- 動態裝置：往下捲，齒輪轉、淺淺丘浮動、收件匣 9,537 → 1,203
- 現場示範：2026-12-10 真實的 Gmail 整理過程（9,537 → 1,203 封）

## 檔案

- `index.html` — 主頁（淺淺丘頭像以 data URI 內嵌，因 GitHub 整合推送不支援二進位檔）
- `styles.css` — 樣式
- `script.js` — 互動（收件匣計數、捲動動態裝置）
- `.nojekyll` — GitHub Pages 直接 serve 靜態檔

## 部署

GitHub Pages，來源：`main` 分支，根目錄。

上線網址：https://www.bloss0m.com/muse-sample/
