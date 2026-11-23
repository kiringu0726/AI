# Anime Art Portfolio｜個人 2D 創作作品集網站

> **Aoyama Yuki (青山 雪) - Concept Art & 2D Illustration Portfolio**  
> 基於 React、Vite、Tailwind CSS 與 Google Stitch 設計規範打造之高質感個人動漫插畫與概念美術作品集網站。

---

## 📖 專案概述 (Project Overview)

本專案依據 `docs/` 規格書以及 `references/stitch/` 原始設計檔（Neo-Arcana Cyber-Arcane Aesthetic），建立具備強烈動漫美學與賽博奇幻氛圍的個人創作者作品集網站。

### 核心設計理念 (Design Philosophy)
- **Cyber-Arcane 沉浸式視覺**：以深夜藍（`#0f131d` / `#111827`）為底色，搭配薰衣草紫（`#d0bcff` / `#A78BFA`）與櫻花粉（`#ffb0cd` / `#F9A8D4`）的高對比度光暈與漸層粒子，營造頂級二次元遊戲（如《崩壞：星穹鐵道》、《絕區零》、《女神異聞錄》）之 HUD 終端介面質感。
- **畫作中心化呈現 (Display-Grade Framing)**：半透明磨砂玻璃卡片與細緻高光邊框，凸顯高品質 2D 角色立繪與概念美術作品。
- **模組化元件架構 (Modular Architecture)**：將導覽列、主視覺區、精選作品網格、作品案例檢視彈窗、個人歷程、技能矩陣、委託表單與頁尾拆分為獨立元件，資料層統一由 `src/data/portfolioData.js` 驅動。

---

## 🛠 技術架構與套件版本 (Tech Stack & Installed Versions)

| 套件 / 工具 | 實際安裝版本 | 用途說明 |
| :--- | :--- | :--- |
| **Node.js** | `v20.18.0` | JavaScript 執行階段環境 |
| **npm** | `10.8.2` | 套件管理工具 |
| **React** | `18.3.1` | 前端核心元件框架 |
| **React DOM** | `18.3.1` | React DOM 渲染核心 |
| **Vite** | `6.4.6` | 次世代前端建置與開發伺服器工具 |
| **Tailwind CSS** | `3.4.17` | 原子化樣式設計與自定義主題擴充 |
| **PostCSS** | `8.4.49` | CSS 處理工具 |
| **Autoprefixer** | `10.4.20` | CSS 前綴自動補齊 |
| **Lucide React** | `1.16.0` | 現代輕量圖示庫 |
| **Google Fonts** | `Noto Sans TC`, `Sora`, `Space Grotesk` | 多語系標題、內文與 HUD 字體 |
| **Material Symbols** | `Outlined` | 向量視覺符號與介面圖示 |

---

## 📂 專案結構 (Project Structure)

```text
c:\Users\user\Downloads\ai\
├── docs/                           # 網站開發規格書與原始需求說明
├── references/stitch/              # Stitch 匯出設計檔 (DESIGN.md, code.html, screen.png)
├── public/                         # 靜態資源目錄
├── src/
│   ├── components/                 # 模組化前端元件
│   │   ├── Navbar.jsx              # 響應式毛玻璃導覽列 (支援行動版收合選單、滾動高亮)
│   │   ├── Hero.jsx                # 首頁主視覺區 (創作者身份、標語、數據 Bento、頭像 HUD)
│   │   ├── FeaturedWorks.jsx       # 精選作品區 (分類篩選、動態卡片網格)
│   │   ├── WorkCard.jsx            # 單一作品卡片元件 (Hover 放大、標籤、解析按鈕)
│   │   ├── ProjectModal.jsx        # 作品詳細資訊彈窗 (LightBox、製程四階段、規格分析)
│   │   ├── AboutMe.jsx             # 關於繪師 (個人肖像、經歷時間軸、技能量表、軟硬體設備)
│   │   ├── Contact.jsx             # 委託與聯絡 (排程狀態燈號、信箱一鍵複製、委託需求表單)
│   │   └── Footer.jsx              # 頁尾資訊 (版權宣告、社群平台連結、平滑返回頂端按鈕)
│   ├── data/
│   │   └── portfolioData.js        # 作品、技能、工具、社群等資料集中設定檔
│   ├── App.jsx                     # 根元件與頁面區塊滾動監聽邏輯
│   ├── main.jsx                    # React 應用程式掛載入口
│   └── index.css                   # 全域樣式與 Tailwind 指令
├── index.html                      # 網頁入口檔與字型載入
├── package.json                    # 專案依賴與腳本定義
├── postcss.config.js               # PostCSS 設定檔
├── tailwind.config.js              # Tailwind 自定義配色、字體與發光動畫設定
├── vite.config.js                  # Vite 本機伺服器與 React 插件設定
└── ReadMe.md                       # 專案說明文件
```

---

## 🚀 啟動方式與本機網址 (Getting Started)

### 1. 安裝相依套件 (若未安裝)
```bash
npm install
```

### 2. 啟動開發伺服器
```bash
npm run dev
```

伺服器啟動成功後，預設本機網址為：
- **本機網址 (Local URL)**: `http://localhost:5173/`
- **網路網址 (Network URL)**: `http://0.0.0.0:5173/`

### 3. 建置生產版本 (Production Build)
```bash
npm run build
```
輸出檔案位於 `dist/` 目錄，可直接部署至 Render、Vercel 或 GitHub Pages。

---

## ✨ 核心功能與互動特點 (Core Features)

1. **Sticky Glassmorphism Navigation（毛玻璃固定導覽列）**：
   - 頁面滾動時自動套用深色磨砂背景與陰影，提供平滑錨點跳轉。
   - 具備即時區塊偵測（Scrollspy）指示當前所在區域。
   - 手機與平板尺寸支援折疊式漢堡選單動畫。

2. **Hero Section（主視覺與創作者專區）**：
   - 多層次夜光漸層背景（Radial Arcane Glow Orbs）。
   - 雙語創作者名號與職稱標籤（`2D Illustrator`、`Character Designer`、`Digital Concept Artist`）。
   - 商業插畫數據 Bento 條（150+ 商業插畫專案、8+ 年繪圖資歷、50k+ 社群追蹤）。
   - 科技繪圖板運作中動態指示燈（Digital Stylus Active）。

3. **Featured Works & Lightbox Modal（作品集展示與解析彈窗）**：
   - **分類即時篩選**：支援「全部 All」、「角色設定 Character」、「概念美術 Concept」、「數位插畫 Illustration」無刷新篩選，並即時統計數量。
   - **深度設計解析彈窗**：點擊卡片或「查看設計解析」按鈕開啟全螢幕視窗，包含作品大圖、解析度、製作軟體、色彩空間、創作發想說明，以及完整的四階段製程（01 構思企劃 ➔ 02 線稿構圖 ➔ 03 底色光影 ➔ 04 特效完稿）。
   - 支援 `Esc` 鍵或點擊遮罩迅速關閉，並自動鎖定背景滾動條。

4. **About Me & Skills Matrix（繪師簡介與專業技能矩陣）**：
   - 職涯歷程時間軸節點標示（自由接案、手遊主美、原畫實習）。
   - 專業技能動態進度條（2D 數位繪畫 95%、角色設定與造型 92%、色彩配置與光影表現 90%、概念發想與世界觀構圖 88%）。
   - 常用軟體與硬體裝備晶片徽章（Clip Studio Paint EX、Photoshop、Procreate、Blender 3D、Wacom Cintiq Pro 27、iPad Pro M2）。

5. **Contact & Commission Inquiries（委託合作與表單系統）**：
   - 委託狀態雷達呼吸燈號（Open for Comms - 2026 Q1/Q2 Slot）。
   - 一鍵複製信箱地址（`contact@aoyamabyuki.art`），並附帶即時複製成功狀態反饋。
   - 互動式委託需求表單（姓名、信箱、委託類型選單、預算範圍選單、詳細專案需求），送出後彈出華麗確認確認視窗。

6. **Footer（頁尾與導航回頂）**：
   - 品牌識別、社群連結（Pixiv、Twitter/X、ArtStation、Instagram）。
   - 平滑滾動返回頂部（Back to Top）按鈕。

---

## 🔍 驗證結果與未完成項目 (Verification & Future Roadmap)

### 驗證結果 (Verification Status)
- ✅ **語法與相容性檢查**：Vite 生產模式打包測試 (`npm run build`) 通過，36 個模組轉換無誤，生成產物大小符合最佳化標準。
- ✅ **響應式佈局測試**：支援 Desktop (>= 1200px)、Laptop (992px~1199px)、Tablet (768px~991px) 與 Mobile (< 768px)。
- ✅ **色彩規範核對**：完全符合 `docs/` 規格與 Stitch `DESIGN.md` 定義之色碼體系（`#A78BFA`, `#F9A8D4`, `#111827`, `#1F2937` 等）。
- ✅ **模組化標準**：所有元件採獨立模組設計，無單一大檔案肥大化，資料層分離至獨立設定檔。

### 尚未完成 / 未來可擴充部分 (Future Enhancements)
- [ ] **後端表單 API 串接**：目前聯絡表單為前端互動模擬（含驗證與成功反饋彈窗），後續可整合 Formspree、Resend 或自建 Node/Express/Cloudflare Workers 後端進行即時郵件轉發。
- [ ] **多語系切換 (i18n)**：可增加繁體中文、日文、英文三語系切換功能（搭配 `react-i18next`）。
- [ ] **多圖輪播 / 縮放檢視器**：彈窗目前展示單張高解析主圖與製程階段說明，未來可增加製程圖片切換輪播器（Draft ➔ Lineart ➔ Coloring ➔ Final）與滑鼠滾輪局部放大檢視器。
- [ ] **深淺色主題切換**：目前預設為動漫賽博氛圍之深夜模式（Dark Mode），未來可選配日系淺色極簡模式。
