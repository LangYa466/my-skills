# 構圖與材質範例

這些是設計草圖，並非元件規格。先確認主要內容的關係，再挑一種適合的做法。程式片段只示範寬螢幕構圖；欄寬容不下內容時，依 DOM 閱讀順序改為單欄、取消錯落縮排，焦點順序要和畫面一致。

例如，某個網路工程師的個人站以「留下的痕跡」串起識別標誌和五個目的地。桌面用標誌作為原點，聚焦連結時顯示路徑；手機收成可直接點擊的清單。可移植的是「讓身分與行為彼此呼應」，不是每個首頁都要畫弧線。

## 空間配置

### 1：黃金偏心開放座標場（Open Cartographic Field）
- **空間特徵**：無頂欄、無底欄條、無外框。整個視口是一個 3×3 開放座標場，核心視覺標誌（Origin）落在偏左黃金交點（約 X: 35–38%, Y: 45–50%），四週依視覺重力安排標題、控制、目標與落款。
- **適用**：資訊極精簡、重視詩意與個人氣場的網站。
- **寬螢幕 CSS Grid 起點**：
```css
.field {
  position: relative;
  width: 100%;
  max-width: 102rem;
  min-height: 100svh;
  margin: 0 auto;
  padding: clamp(1.75rem, 4.5vh, 3.5rem) clamp(1.5rem, 4.8vw, 4.75rem);
  display: grid;
  grid-template-columns: minmax(14rem, 1.08fr) minmax(12rem, 0.92fr) minmax(17rem, 1.15fr);
  grid-template-rows: auto 1fr auto;
  column-gap: clamp(1rem, 2.8vw, 3rem);
  row-gap: clamp(1.25rem, 3vh, 2.25rem);
}
```

### 2：拋物弧線／重力星群排布（Orbital & Parabolic Constellation）
- **空間特徵**：打破「所有項目左邊界死板對齊成垂直表單」的單調，讓 4–7 個入口依對稱拋物線或溫和對角階梯錯落（例如用自訂屬性 `--arc: 2, 1, 0, 1, 2` 計算水平縮排），視覺上自然環抱對側焦點。
- **關鍵紀律**：讓錯落沿著可辨識的節奏排列，並搭配精細的圓點／航點錨記，讓大腦一眼辨識為「刻意設計的軌道」而非「忘記對齊」。
```css
.constellation-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-left: calc(var(--arc, 0) * 1.45rem);
}
```

### 3：全視口雙軸張力海報（Diagonal Exhibition Poster）
- **空間特徵**：靈感源自 Tokyo TDC 展覽海報。不把標題與內文疊在一起，而是將超大尺度展示字壓在**左上或左下**，將簡介、行動入口或動態元素錨定在**正對角（右下或右上）**，中間保留巨大的純淨空場，製造極強的空間張力。
```css
.poster {
  min-height: 100svh;
  padding: clamp(1.5rem, 4vw, 4rem);
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-rows: auto 1fr auto;
}
.poster-giant  { grid-column: 1 / 8; grid-row: 1 / 3; align-self: end; }
.poster-action { grid-column: 9 / 13; grid-row: 2 / 4; align-self: start; }
```

### 4：破格 12 欄呼吸走廊流（Broken 12-Column with *Ma* Corridors）
- **空間特徵**：用於有多個樂章的長滾動頁面。全頁統一使用寬廣的 12 欄網格（`max-width: 84rem`），但**可在段落間改變比例與留白**（例如第 1 屏 `1–7` 配 `9–12`、第 8 欄空白；第 2 屏 `1–12` 全寬橫掃；第 3 屏 `1–6` 配 `8–12`、第 7 欄空白）。
```css
.band-12 {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(1rem, 2.5vw, 2.5rem);
}
.hero-left  { grid-column: 1 / 8; }
.hero-right { grid-column: 9 / 13; }
```

### 5：瑞士垂直鉛垂線邊注（Swiss Marginalia Monograph）
- **空間特徵**：所有區塊共享完全相同的兩欄定義（`9.5rem minmax(0, 1fr)`），在整個頁面形成一條貫穿首尾的無形垂直鉛垂線。左欄只放極克制的元資料、時間或章節名；右欄承載所有核心敘事、目錄與連結，搭配負邊距光學出血懸停。
- **適用**：個人檔案、長文專欄、更新日誌（Changelog）、極簡履歷。
```css
.marginalia-band {
  display: grid;
  grid-template-columns: 9.5rem minmax(0, 1fr);
  column-gap: 2.25rem;
  padding: 2rem 0;
  border-top: 1px solid var(--hairline);
}
```

### 6：無陰影微色階建築平面（Tonal Plane Architecture）
- **空間特徵**：徹底棄用圓角浮動卡片與 `box-shadow`，整個視口由 2–4 塊緊密咬合的建築平面組成（主空間 `--bg` 與鄰接功能室 `--bg-pane` 僅差 2%–4% 亮度，交界僅以 `1px` 極細線分隔）。懸停某個區塊或列表帶時，該區塊提亮為 `--bg-lift` 並在軸線滑出 `2px` 強調色邊條。
- **適用**：高質感開發工具、監控面板、非對稱雙窗空間。
```css
.tonal-stage {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(24rem, 1fr);
}
.tonal-left  { background: var(--bg); }
.tonal-right { background: var(--bg-pane); border-left: 1px solid var(--hairline); }
```

### 7：邊緣脊柱與角落印章（Edge-Spine & Corner-Stamp Canvas）
- **空間特徵**：放棄水平頂欄，改在視口最左側立一條極細（`3rem–3.75rem`）的垂直建築脊柱（放置標誌、極小直排等寬識別與主題開關），右側 95% 成為純粹不受干擾的開闊展場，語言切換與版權如版畫落款般靜置於右上與右下角落。
- **注意**：中文直排只適合用於極克制的邊緣座標或印章感元素，正文仍保持水平易讀。

### 8：全寬印刷大報層次流（Typographic Broadsheet）
- **空間特徵**：借鏡瑞士與日本高級印刷大報。以「全寬超大標題帶 → 多欄不等寬文字與目錄索引 → 細線分隔的精簡附註欄」構成，完全以文字密度與線條粗細建立視覺秩序，零圖示噪音、零裝飾插圖。
- **適用**：出版平台、設計評論、開源宣言、研究實驗室網站。

### 9：雙欄對照手稿（Parallel Ledger & Footnote Stream）
- **空間特徵**：左側是流暢的敘事或文檔正文，右側是緊隨對應段落的實時範例、註腳、程式碼或網路拓撲圖（透過 `position: sticky` 溫和停駐），讓「解釋」與「實證」永遠並肩呈現。
- **適用**：API 文件、技術深潛文章、工具展示頁。

### 10：無框精密儀表台（Zero-Chrome Instrument Deck）
- **空間特徵**：面向工程師的即時數據或操控介面。拿掉多餘標題橫幅、裝飾圖示與厚重卡片內距，所有數據嚴格採 `tabular-nums` 對齊，關鍵指標大字突顯、次要參數小字微灰、控制項直接嵌入邊角細線中，把空間留給資料。

## 明暗配色起點

以下是色樣，不是通過對比檢查的 token。尤其不要直接拿淡色階當小字。依實際背景、透明度和狀態驗算，再映射到專案的語意色彩。

### 色盤 A｜暖棉紙 × 墨色 × 焙銅黃銅（人文、詩意、獨立個人站）
- **淺色**：`--bg: #f2efe9`｜`--fg: #1d1b18`｜`--fg-2: #5a544c`｜`--fg-3: #8c857b`｜`--accent: #9e532b`
- **深色**：`--bg: #10100e`｜`--fg: #eae5dc`｜`--fg-2: #9e978c`｜`--fg-3: #6c665c`｜`--accent: #d4945c`

### 色盤 B｜冷礦石 × 石墨 × 瑞士技術藍（網路基建、系統工程、精準工具）
- **淺色**：`--bg: #f6f7f9`｜`--fg: #15181e`｜`--fg-2: #4e5563`｜`--fg-3: #808896`｜`--accent: #1d4ed8`
- **深色**：`--bg: #0b0d11`｜`--fg: #ecf0f5`｜`--fg-2: #949ca8`｜`--fg-3: #616875`｜`--accent: #7ca6ff`

### 色盤 C｜霧面陽極氧化鋁 × 消光炭 × 工業安全橙（硬體、CLI、Dieter Rams 工業美學）
- **淺色**：`--bg: #eceee9`｜`--fg: #181a18`｜`--fg-2: #525651`｜`--fg-3: #828781`｜`--accent: #d94e1f`
- **深色**：`--bg: #121312`｜`--fg: #e7e9e5`｜`--fg-2: #949992`｜`--fg-3: #636861`｜`--accent: #f07446`

### 色盤 D｜美術館石膏白 × 松煙墨 × 深林松綠（數位花園、研究筆記、安靜閱讀場）
- **淺色**：`--bg: #f4f5f2`｜`--fg: #1a1f1c`｜`--fg-2: #4f5953`｜`--fg-3: #818b85`｜`--accent: #275d45`
- **深色**：`--bg: #0e1210`｜`--fg: #e6ece8`｜`--fg-2: #919e96`｜`--fg-3: #5f6c64`｜`--accent: #68b590`

### 色盤 E｜銀鹽暗房單色系（純粹攝影、建築作品集、讓外部作品色彩獨占焦點）
- **淺色**：`--bg: #f5f5f4`｜`--fg: #141413`｜`--fg-2: #575754`｜`--fg-3: #8b8b87`｜`--accent: #141413`（純粹高對比反白強調）
- **深色**：`--bg: #0d0d0c`｜`--fg: #f0f0ee`｜`--fg-2: #9a9a95`｜`--fg-3: #666662`｜`--accent: #f0f0ee`

## 中西文字型搭配

| 氣質定位 | 中文主字體 | 拉丁搭配 | 等寬座標字體 | 視覺印象 |
| :--- | :--- | :--- | :--- | :--- |
| **人文詩意 × 現代克制** | `Noto Serif TC/SC`（400/600 正體）＋`Noto Sans TC/SC` | `Geist`（300/400/500） | `Geist Mono` | 溫暖、從容、展覽畫冊與工程品味的完美交會 |
| **瑞士精密 × 硬核工程** | `Noto Sans TC/SC`（400/500/600） | `Geist` 或 `IBM Plex Sans` | `IBM Plex Mono` | 冷靜、銳利、高度建築化、零懷舊感 |
| **溫潤出版 × 數位花園** | `Noto Serif TC/SC` / `LXGW WenKai` | `Newsreader`（僅限純英文正體／斜體）＋`IBM Plex Sans` | `IBM Plex Mono` | 書卷氣、長文極舒適、有手稿感 |
| **極速系統原生流** | 系統原生黑體（`PingFang TC/SC`, `Microsoft JhengHei`） | `-apple-system, BlinkMacSystemFont` | `ui-monospace, SFMono-Regular` | 零額外字體下載、零閃爍、瞬開質感 |

依頁面語言和字型涵蓋範圍選擇適合的字形，僅載入實際使用的字重。中文強調可用字重、字距或正體宋體，西文斜體限有對應字形的段落。
