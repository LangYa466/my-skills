# 互動與資產處理範例

## 將注意力移到正在操作的列

讓細線從起點展開，離開時從當前位置收回。下例的列本身是可聚焦的連結；保留原本的焦點框。用專案現有的動態設定替換示例數值。

```css
.row {
  position: relative;
}
.row::before {
  content: "";
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
}
.row:focus-visible::before {
  transform: scaleX(1);
}
@media (prefers-reduced-motion: no-preference) {
  .row::before {
    transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
  }
}
@media (hover: hover) {
  .row:hover::before {
    transform: scaleX(1);
  }
}
```

若用 `:has()` 淡化鄰項，限制在可懸停裝置，不要連帶淡化鍵盤焦點或讓其他文字低於對比要求。

## 用連線呈現起點與目的地

- 把兩端中心換算到同一個 SVG 座標系。水平路徑可用以下三次貝茲曲線，讓線在抵達目標時趨於水平：

```js
function route(ox, oy, tx, ty) {
  const dx = tx - ox;
  const dy = ty - oy;
  return `M ${ox} ${oy} C ${ox + dx * 0.42} ${oy + dy * 0.08}, ${ox + dx * 0.66} ${ty}, ${tx} ${ty}`;
}
```

- 快取幾何資料，在容器改變大小、字型載入、語言切換與版面重排後更新。路徑只做提示，不攔截點擊。快速移到下一站時取消上一段繪製，避免過期的提示覆蓋目前焦點。
- 若另以 Canvas 表現游標筆觸，只在精細滑鼠操作且允許動態時取樣。離開後清除舊座標，最後一點淡出後停止排程，卸載時移除監聽器。觸控與減少動態模式直接呈現目的地。

## 呈現狀態而不擠動版面

- 連結說明可放在固定讀數區，鍵盤聚焦時也要更新。觸控介面直接顯示必要說明，不能要求先懸停。
- 複製操作在 `navigator.clipboard.writeText()` 成功後再顯示「已複製」，用 `aria-live="polite"` 通知。權限被拒時保留可選取的原文與手動複製提示。快速重複操作時取消舊的清除計時器。

## 標誌與主題

確認原檔的透明通道與各尺寸圖層。單色剪影可用去背後的遮罩搭配 `currentColor`；多色標誌保留品牌原色或使用正式的深色版。不要把整張圖反相。

```css
.brand-mark {
  --mark-mask: url("./assets/mark.png");
  display: inline-block;
  width: 34px;
  height: 34px;
  background-color: currentColor;
  -webkit-mask: var(--mark-mask) no-repeat center / contain;
  mask: var(--mark-mask) no-repeat center / contain;
}
```

初次繪製優先沿用專案的主題初始化機制。使用者未指定時跟隨系統，指定後不要被系統事件覆蓋。測試首次載入和重新整理時有無閃白、白框或背景色錯置。

處理外連時保留 `mailto:`、`tel:` 和原生應用程式深層連結。公開資料變動時，確認畫面、結構化資料與分享預覽一致。
