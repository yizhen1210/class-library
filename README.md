# 🧙‍♂️ 霍格華茲班級魔法書局 (Class Library)

> 專為國小班級設計的沉浸式主題圖書借閱與魔法閱讀修練系統。
>
> *「每翻開一頁，都是一次靈魂的魔法修行。」*

![Class Library Badge](https://img.shields.io/badge/Stack-Vite%20%7C%20React%2018%20%7C%20TailwindCSS-indigo)
![Database](https://img.shields.io/badge/Backend-Firebase%20Firestore-amber)
![License](https://img.shields.io/badge/License-MIT-emerald)

---

## 📖 專案簡介

「霍格華茲班級魔法書局」將日常班級圖書借閱轉化為充滿魔法氛圍的閱讀修練遊戲化系統：
- **魔法學徒**：學生擁有獨立座號、專屬魔法頭像與累積魔力值。
- **魔導書庫**：每本藏書均有專屬魔法書皮配色，支援類別篩選、自然排序與人氣排行榜。
- **課間限定計算與閱讀修行**：系統僅於早自修與 6 個下課時段累計有效借閱時間（排除上課、午休、週末與教師設定之國定假日），單次或同書累計達 30 分鐘以上並歸還時，自動獎勵 +10 點魔力值。
- **中控管理**：教師可批次收錄書籍、分類管理、學生名冊維護、設定排除放假日、強制釋放借出書籍與全域資料重置。
- **全站芫荽體與 PWA 支援**：全站文字與數字統一套用芫荽體（Iansui），並支援加入平板／手機主畫面以全螢幕 PWA 模式開啟。

---

## 🏛️ 軟體工程架構 (Software Architecture)

本專案經過正規軟體工程架構重構，遵循**關注點分離 (Separation of Concerns)** 與**單一職責原則 (Single Responsibility Principle)**：

```
class-library/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions 自動建置並部署至 GitHub Pages
├── .env.example                # 環境變數範本 (Firebase Config)
├── .gitignore                  # Git 忽略檔案規範
├── package.json                # 專案相依套件與指令 (Vite, React, Tailwind, Lucide, Firebase)
├── vite.config.js              # 現代化前端建置工具設定
├── tailwind.config.js          # Tailwind CSS 主題、芫荽體與動畫設定
├── postcss.config.js           # PostCSS 配置
├── index.html                  # 應用程式入口 HTML (含 PWA 與芫荽體載入)
├── manifest.webmanifest        # PWA 主畫面安裝設定檔
├── icon-180.png                # iOS 主畫面圖示 (180x180)
├── icon-192.png                # PWA 圖示 (192x192)
├── icon-512.png                # PWA 圖示 (512x512)
├── preview.html                # 本機免伺服器靜態預覽檔 (使用 localStorage 模擬)
├── README.md                   # 專案說明與工程文件
└── src/
    ├── main.jsx                # React 啟動掛載點
    ├── App.jsx                 # 頂層狀態協調與主畫面排版
    ├── index.css               # 全域樣式、芫荽體設定與自訂動畫
    ├── components/             # 視圖元件層 (UI Components)
    │   ├── layout/             # 頁面佈局元件 (Header, NavTabs, Footer)
    │   ├── library/            # 魔導書庫視圖 (BookCard, BookGrid, PopularRanking, BorrowContractModal)
    │   ├── wizards/            # 魔法學徒視圖 (WizardList, WizardDetail)
    │   ├── admin/              # 中控室管理面板 (AdminDashboard, AddBookModal, EditBookModal, ForbiddenMagicModal)
    │   └── common/             # 通用元件 (BorrowSuccessModal, LoadingScreen, LoginScreen)
    ├── services/               # 業務邏輯與雲端資料存取層 (Service Layer)
    │   ├── firebase.js         # Firebase 初始化設定
    │   └── libraryService.js   # 書籍 CRUD、借還與魔力獎勵、放假日管理、分類與學徒管理
    ├── hooks/                  # 自訂 React Hooks (副作用與狀態抽離)
    │   ├── useAuth.js          # Google 登入驗證狀態監聽
    │   └── useLibraryData.js   # Firestore 即時資料監聽與同步 (含放假日清單)
    ├── constants/              # 專案常數庫
    │   ├── bookCovers.js       # 魔法書皮顏色列表
    │   ├── avatars.js          # 學徒頭像 Emoji 列表
    │   ├── readingSchedule.js  # 早自修與 6 個下課有效閱讀時段定義
    │   └── seedData.js         # 初始種子資料 (預設藏書、學徒、分類、門檻常數)
    └── utils/                  # 純函式工具庫 (Utilities)
        ├── dateUtils.js        # 時間解析、格式化與跨日課間有效時長計算
        └── textUtils.js        # 特殊圈號數字清洗、自然排序與書名號處理
```

---

## 🚀 快速上手 (Quick Start)

### 1. 安裝環境需求
- **Node.js**: >= 18.0.0
- **npm** 或 **pnpm** / **yarn**

### 2. 安裝相依套件
在終端機中進入專案目錄：
```bash
npm install
```

### 3. 配置環境變數
複製 `.env.example` 為 `.env` 並填入您的 Firebase 設定：
```bash
cp .env.example .env
```
檔案內容範例：
```ini
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=class-library-xxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=class-library-xxxx
VITE_FIREBASE_STORAGE_BUCKET=class-library-xxxx.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=1087050073299
VITE_FIREBASE_APP_ID=1:1087050073299:web:...
```

### 4. 啟動本地開發伺服器
```bash
npm run dev
```
瀏覽器開啟 `http://localhost:3000` 即可預覽。

### 5. 建置生產環境代碼
```bash
npm run build
```
編譯後的靜態網頁檔案將產生於 `dist/` 目錄中。

---

## 🛠️ 核心功能模組

| 功能模組 | 說明 |
| :--- | :--- |
| **Google 驗證登入** | 整合 Firebase Authentication，保護班級借閱系統安全性。 |
| **魔導書庫 (Library)** | 支援全文即時搜尋、分類卡片篩選、人氣借閱排行榜。 |
| **借閱契約** | 點擊書籍即可選擇學徒締結契約，借出後即時更新全班狀態。 |
| **魔法學徒名冊 (Wizards)** | 檢視每位學徒的座號、頭像、魔力值、目前研讀書籍與修行日誌。 |
| **早自修與下課限定計算** | 僅累計早自修（`08:00~08:30`）與 6 個下課時段（`09:10~09:20`、`10:00~10:20`、`11:00~11:10`、`13:20~13:30`、`14:10~14:20`、`15:00~15:10`），自動排除上課、午休與週末。 |
| **國定假日排除設定** | 中控室提供年／月／日下拉選單、快捷按鈕與日曆選擇器，可設定放假日期並整天排除計算。 |
| **閱讀修行獎勵** | 單次借閱或同書累計達 30 分鐘以上並歸還，自動獎勵 +10 點魔力值。 |
| **書籍複本與批量匯入** | 支援同本書收錄多本複本，並可以 `書名 / 作者 / 類別 / 複本數` 格式單次匯入多筆書目。 |
| **中控管理室 (Admin)** | 提供結界密碼防護、分類增刪改名、學徒編輯除名、強制釋放卡住的借閱書籍與學期禁忌重置。 |
| **芫荽體與 PWA 支援** | 全站文字與數字統一採用芫荽體（Iansui），並配置 `manifest.webmanifest` 與主畫面圖示，支援行動裝置加入主畫面使用。 |

---

## ☁️ 部署指南 (Deployment)

### GitHub Pages（透過 GitHub Actions 自動部署）
本專案已內建 `.github/workflows/deploy.yml` 與 `base: './'` 設定。只要將更新推送到 `main` 分支，GitHub Actions 便會自動執行 `npm install`、`npm run build`，並將編譯後的 `dist/` 自動部署至 GitHub Pages。

### Vercel / Netlify
1. 將專案推送到 GitHub。
2. 連結至 Vercel 或 Netlify。
3. 建置指令填入：`npm run build`，輸出目錄填入：`dist`。
4. 在平台環境變數設定中填入 `.env` 內的所有 `VITE_FIREBASE_*` 變數。

---

## 👩‍🏫 作者與致謝

- **系統設計與開發**：怡臻老師
- **架構重構**：Antigravity Agentic Assistant
