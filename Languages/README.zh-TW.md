# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · **繁體中文** · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**適用於徠卡 M9、M9-P 與 M-E (Typ 220) 的輕量韌體**  
Y.Zhang · **Y.Zhang 已在 Leica M9 實機測試通過**

Darkroom 9Lite 以 Darkroom 9 v3.31 為基礎精簡而成。保留徠卡 M9 熟悉的操作方式，讓日常拍攝更順手。

保留原廠灰階選單和紅色選框。用 SET 快速調整拍攝參數，按 INFO 查看剩餘容量與鏡頭。需要底片風格時，六款效果隨時可換。

**[專案網站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-TW.html)** · [安裝與使用手冊 · PDF](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-TW.pdf) · [功能對照手冊 · PDF](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-TW.pdf) · [全套手冊 · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ 下載韌體 · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [版本說明](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [離線驗證](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/zh-TW/set.png" alt="快速上手" width="256"> <img src="../docs/menu/zh-TW/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/zh-TW/home.png" alt="主菜單" width="256"></p>

模擬器截圖 · 320 × 240 · 繁體中文

## V1.11 · 一個轉盤，三種拍攝模式

S 使用 Lite 的 SET、INFO 與底片功能。C 恢復 1.216 的選單與成像方式，可播放照片。自拍圖示進入 M9D，拍後不自動播放，按 PLAY 會短暫提示。

C 和 M9D 暫停底片、顆粒、白平衡偏移、DR 最佳化、裁切、日期打印及自訂鏡頭 EXIF。切回 S 即可沿用 Lite 設定。

在 MENU 的「拍攝方式」選擇單拍、2 秒、12 秒或連拍，三檔共用。S 先進入拍攝設定。冷啟動預設單拍，長按最多請求 8 張。寫入結束後再切換。

**V1.110 · 暗部保留更多紋理，中間調反差降低，亮部過渡更自然。鮮豔色彩略為收斂，保留各款底片的特色。 六款底片全面調整。HDF 減少運算量，DNG 原始像素不變。保留 V1.10 的日期列印效果。**

### 放大檢視時保留底片效果

記憶卡寫入燈亮起時，放大或平移影像仍會保留該張照片的底片效果。六款底片均適用，支援 JPG 和 DNG + JPG。預覽可能暫時較模糊。要檢查細節，請等燈熄滅，切換至另一張後再切回來。僅拍 DNG 或關閉底片模擬時，播放方式不變。

Y.Zhang 已在 Leica M9 實機測試通過. M9-P 與 M-E (Typ 220) 和 M9 共用徠卡 1.216 韌體，尚無本版在這兩款機身的個別實測紀錄。

## 快速上手

### SET

按 SET 開啟九宮格。左右鍵在同一列循環，上下鍵保持同一欄，轉動撥輪逐格移動。SET 確認，MENU 取消。曝光補償範圍為 −3 至 +3 EV，每格 1/3 EV。

| ISO | 曝光補償 | 白平衡 |
| --- | --- | --- |
| 飽和度 | 對比度 | 銳度 |
| 文件格式 | 畫面比例 | 更多 |

中間一列依序為飽和度、對比度、銳度，與 MENU → 文件與畫質 同步。請選 JPG 或 DNG + JPG 查看直出效果。單獨儲存 DNG 時，膠片效果不會寫入 RAW 像素。

按 SET 進入編輯。先關閉膠片模擬再調整飽和度和對比度。啟用膠片後仍可調整銳度。

<p><img src="../docs/menu/zh-TW/more.png" alt="更多" width="312"> <img src="../docs/menu/zh-TW/locked.png" alt="影像調整" width="312"></p>

### INFO

按 INFO 查看快門、ISO、曝光、焦距和剩餘張數。無有效讀值時顯示 --。按下方向鍵進入底部欄位，左右選取。可在 MENU → 顯示與回放 → INFO 頁佈局 選擇三個欄位。若出現寫卡警告，請確認實際儲存的檔案。

<p><img src="../docs/menu/zh-TW/layout.png" alt="INFO × 3" width="312"></p>

> **寫卡提示**  
> 出現寫卡警告時，請等紅燈熄滅再檢查檔案。DNG 和 JPG 可能只儲存了一份。寫卡時請勿取出電池或記憶卡。

### MENU

MENU 開啟六個群組。按 SET 或右鍵進入，按 MENU 逐層返回。停在「影像風格」時按右鍵可直接選擇膠片。「機身設置」內可切換語言。

MENU → 系統維護 → 像素映射。紅框表示游標位置，白點標示目前設定。按 MENU 取消並返回。只移動游標不會開始檢測。像素映射與清潔感光元件是兩項獨立功能。

<p><img src="../docs/menu/zh-TW/notice-ready.png" alt="像素映射" width="312"> <img src="../docs/menu/zh-TW/version.png" alt="韌體" width="312"></p>

## 膠片模擬

`SET → 更多 → 膠片模擬`

從 SET → 更多 → 膠片模擬 直接選擇。顆粒自動配對，關閉膠片時不加顆粒。膠片會控制飽和度、對比度與動態範圍優化，銳度仍可調整。無收藏、裝卷或回看限制。

| 膠片模擬 | 顆粒 | 固定白平衡 | 拍攝建議 |
| --- | --- | --- | --- |
| Kodak Gold 200 | 中顆粒 | D55 | 暖黃和紅色醒目，適合街頭日光與傍晚。觀察招牌旁的暖色牆面，與關閉模擬的照片比較。 |
| Kodak Portra 400 | 中顆粒 | D55 | 色彩較柔和，適合人像和細膩光線。觀察明亮招牌和暗牆交界處的層次。 |
| CineStill 800T | 中顆粒 | 3200 K | 為鎢絲燈場景設計。試拍夜間燈牌，觀察亮部周圍的紅色光暈。固定白平衡為 3200 K。 |
| Fujifilm Velvia 50 | 細顆粒 | D55 | 細顆粒、高飽和，適合鮮豔風景。留意霓虹燈的紅藍層次，避免亮色過曝。 |
| Kodak Tri-X 400 | 粗顆粒 | D55 | 黑白影調搭配明顯顆粒。觀察暗牆和行人的中間調，適合光影交錯的街道。 |
| GR Hi-Contrast B&W | 粗顆粒 | D55 | 高反差黑白，暗部更深，顆粒更明顯。試拍逆光剪影。這款源於數位相機風格，EXIF 中寫作 RICOH GR Moriyama。 |

### 同場景對照

同一張香港夜景，ISO 640，由 Lite 模擬器逐一輸出 JPEG。輸入為公開的彩色照片，適合比較相對色調與反差，無法代表實機顆粒或感光元件表現。

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[查看大圖](https://yifanzhang828.github.io/Darkroom-9Lite/zh-TW.html#film) · [關閉 · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### 白平衡

<p><img src="../docs/menu/zh-TW/wb.png" alt="膠片白平衡" width="312"> <img src="../docs/menu/zh-TW/offset.png" alt="A1 G1" width="312"></p>

將機身白平衡設為自動並啟用膠片後，從 SET 右上角選擇四種策略。F-AWB 保留膠片色調，AWB 使用機身演算法，A-AWB 保留環境色。固定白平衡在 800T 上為 3200 K，其餘五款為 D55。手動白平衡與閃光燈優先。

SET → 更多 → 白平衡偏移。左右對應藍 B 和琥珀 A，上下對應綠 G 和洋紅 M，每個方向最多 9 格。SET 儲存，MENU 取消，中央為零。

由中心往琥珀色移動一格，再往綠色移動一格。儲存後到「更多」確認 A1 G1。

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### 鏡頭 EXIF

<p><img src="../docs/menu/zh-TW/lens.png" alt="鏡頭 EXIF" width="312"> <img src="../docs/menu/zh-TW/paired.png" alt="DNG + JPG" width="312"></p>

SET → 更多 → 鏡頭 EXIF。開啟寫入，選擇品牌、焦距、最大光圈與代號，按 SET 儲存。機身辨識到的鏡頭優先。手動資料僅補充 JPG 與 DNG 的中繼資料，不會更改六位元編碼。

無編碼鏡頭可手動登錄一組資料。換回自動辨識的鏡頭時，請核對 INFO 中的焦距。軟體可能優先讀取徠卡專屬欄位，Camera Raw 與 Photoshop 的顯示仍須實測。

**Check-Photo.html**  
選取機內直出的 JPG 或 DNG，也可以同時選取同一張照片的兩份檔案。只讀取各自開頭的 2 MiB。部分軟體會優先顯示徠卡私有編碼，即使標準欄位一致也請與機內設定核對。

以下是同一次模擬曝光所得 JPG 和 DNG 的標準鏡頭欄位。最大光圈是鏡頭規格，無法據此判斷拍攝光圈。

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## 選擇版本

偏好原廠操作、常拍 DNG，偶爾想要膠片直出，可以選 Lite。若需要 60 款膠片、整卷拍攝或 HDR JPEG，請選完整版 v3.31。

| 項目 | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| 膠片風格 | 無 | 6 | 60 |
| 整卷拍攝 | 無 | 無 | 24 / 36 |
| 膠片收藏 | 無 | 無 | 4 |
| HDR JPEG | 無 | 無 | 有 |
| 顆粒 | 無 | 隨膠片 | 手動調整 |
| 膠片白平衡 | - | 4 | 4 |
| SET | 原廠選單 | 九宮格 3 × 3 | 九宮格 3 × 3 |
| INFO 底列 | 原廠選單 | 自訂卡片 × 3 | 自訂卡片 × 3 |
| 鏡頭 EXIF | 機身辨識 | 機身優先 | 可暫時覆蓋 |
| DNG / JPG | 有 | 有 | 有 |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [功能對照手冊 · PDF](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-TW.pdf)

## 安裝與回復

適用機型為 Leica M9、M9-P 與 M-E (Typ 220)。請勿用於 M-E (Typ 240)、M Monochrom 或其他機型。更新可能造成資料遺失或無法開機。驗證僅確認檔案完整。

**版本與機型**  
原廠版本號為 1.216，Lite 更新提示為 1.110。兩者獨立編號。若顯示其他版本號或沒有出現更新確認頁，請停止操作。

先結束完整版中尚未拍完的虛擬底片，備份照片與設定，拔除 USB 並將電池充飽。另存已核對過的原廠 1.216 韌體。備妥可靠的 SDHC 卡，建議 8-32 GB。格式化會清空照片。

### 離線驗證

將兩個 ZIP 和校驗清單下載至同一資料夾。驗證兩個壓縮檔後再解壓縮。機身只需韌體包內的 UPD。

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**公鑰指紋 · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

解壓縮後開啟 Start.html，先選擇解壓後的 M9-1_110.UPD。通過後只複製這個韌體檔到記憶卡根目錄，與 DCIM 同層。保留原檔名，再驗證卡上的檔案。請比對獨立來源的公鑰指紋。無法驗證時請停止。

請保留原始檔名。勿將 ZIP、資料夾或多個更新檔放在卡片根目錄。

### 機身更新

安全退出卡，在關機狀態裝入卡並蓋好底蓋，開機核對目標 1.110。提示異常時取消。確認無誤後按右鍵選 Yes，再按 SET。更新時請勿斷電、開底蓋或取卡。明確提示成功後依提示關機，等紅燈熄滅，取出卡和電池。等 10 秒，只裝回電池再開機，在 MENU → 系統維護 → 韌體 核對 Darkroom 9Lite V1.110。

### 重新開機後檢查

從完整版 v3.31 首次切換時，Lite 會保留機身語言和手動登錄的鏡頭，關閉膠片模擬。請重新選擇所需的膠片與白平衡，試拍前確認檔案格式。

先選 DNG + JPG，關閉膠片拍一張，再維持曝光不變選 Kodak Gold 200 拍第二張。比較兩張 JPG，保留 DNG 方便後製。

### 恢復原廠

> **更新中斷後，機身可能無法再讀取韌體。即使備妥原廠韌體，也無法保證能恢復。**

回復原廠前，先備份並關閉膠片模擬。在 SET → 更多 → 鏡頭 EXIF 關閉寫入，清空品牌、最大光圈和四位代號，焦距恢復 50 mm，按 SET 儲存。切換至 English，正常關機。原廠韌體無法讀取新增的鏡頭記錄。

再次使用這張卡之前，請移除 UPD。需回復時，使用另一張卡及已驗證的原廠 1.216，依照徠卡說明操作。如機身無法啟動或找不到檔案，請停止並聯絡維修服務。請勿重新命名強制更新。

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## 全套手冊 · 11

| 語言 | GitHub | 專案網站 | 安裝與使用手冊 · PDF | 功能對照手冊 · PDF |
| --- | --- | --- | --- | --- |
| English | [README](../README.md) | [Project site](https://yifanzhang828.github.io/Darkroom-9Lite/) | [Installation and use](../Manuals/English/Darkroom-9-Lite-V1.11-Installation-and-Use-en.pdf) | [Feature comparison](../Manuals/English/Darkroom-9-Lite-V1.11-Feature-Comparison-en.pdf) |
| 简体中文 | [README](../README.zh-CN.md) | [项目网站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-CN.html) | [安装与使用手册](../Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-CN.pdf) | [功能对照手册](../Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-CN.pdf) |
| 繁體中文 | [README](../Languages/README.zh-TW.md) | [專案網站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-TW.html) | [安裝與使用手冊](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-TW.pdf) | [功能對照手冊](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-TW.pdf) |
| 日本語 | [README](../Languages/README.ja.md) | [プロジェクトサイト](https://yifanzhang828.github.io/Darkroom-9Lite/ja.html) | [インストールと使い方](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Installation-and-Use-ja.pdf) | [機能比較ガイド](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Feature-Comparison-ja.pdf) |
| Deutsch | [README](../Languages/README.de.md) | [Projektseite](https://yifanzhang828.github.io/Darkroom-9Lite/de.html) | [Installation und Bedienung](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Installation-and-Use-de.pdf) | [Funktionsvergleich](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Feature-Comparison-de.pdf) |
| Français | [README](../Languages/README.fr.md) | [Site du projet](https://yifanzhang828.github.io/Darkroom-9Lite/fr.html) | [Installation et utilisation](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Installation-and-Use-fr.pdf) | [Comparatif des fonctions](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Feature-Comparison-fr.pdf) |
| Italiano | [README](../Languages/README.it.md) | [Sito del progetto](https://yifanzhang828.github.io/Darkroom-9Lite/it.html) | [Installazione e uso](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Installation-and-Use-it.pdf) | [Confronto delle funzioni](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Feature-Comparison-it.pdf) |
| Español | [README](../Languages/README.es.md) | [Sitio del proyecto](https://yifanzhang828.github.io/Darkroom-9Lite/es.html) | [Instalación y uso](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Installation-and-Use-es.pdf) | [Comparativa de funciones](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Feature-Comparison-es.pdf) |
| Русский | [README](../Languages/README.ru.md) | [Сайт проекта](https://yifanzhang828.github.io/Darkroom-9Lite/ru.html) | [Установка и работа](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Installation-and-Use-ru.pdf) | [Сравнение функций](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Feature-Comparison-ru.pdf) |
| 한국어 | [README](../Languages/README.ko.md) | [프로젝트 사이트](https://yifanzhang828.github.io/Darkroom-9Lite/ko.html) | [설치 및 사용 설명서](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Installation-and-Use-ko.pdf) | [기능 비교 안내서](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Feature-Comparison-ko.pdf) |
| Português (Brasil) | [README](../Languages/README.pt-BR.md) | [Site do projeto](https://yifanzhang828.github.io/Darkroom-9Lite/pt-BR.html) | [Instalação e uso](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Installation-and-Use-pt-BR.pdf) | [Comparação de recursos](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Feature-Comparison-pt-BR.pdf) |

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [目錄](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## 驗證範圍

Y.Zhang 已在 Leica M9 實機測試通過. M9-P 與 M-E (Typ 220) 和 M9 共用徠卡 1.216 韌體，尚無本版在這兩款機身的個別實測紀錄。

網站與手冊使用模擬器畫面。範例照片呈現相同輸入經過不同處理的差異。感光元件與實體軟片的表現仍須實拍比較。

[驗證範圍](../Firmware/VERIFICATION.md) · [版本說明](../CHANGELOG.md)

## 意見回饋

回報問題時，請附上機身版本、SD 卡型號、檔案格式及最短重現步驟。分享範例前請移除個人資料。

[回報問題](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## 致謝

感謝 ROIKIMI（LiJianle）開發的 Pro Max v1.3，為 Darkroom 9 奠定了基礎。

## 使用條款

Y.Zhang 製作的獨立第三方韌體，與 Leica 無隸屬關係。僅供個人免費、非商業使用。

[使用條款](../LICENSE) · [致謝](../Legal/CREDITS.md)
