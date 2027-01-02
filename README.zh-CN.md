# Darkroom 9Lite V1.11

[English](README.md) · **简体中文** · [繁體中文](Languages/README.zh-TW.md) · [日本語](Languages/README.ja.md) · [Deutsch](Languages/README.de.md) · [Français](Languages/README.fr.md) · [Italiano](Languages/README.it.md) · [Español](Languages/README.es.md) · [Русский](Languages/README.ru.md) · [한국어](Languages/README.ko.md) · [Português (Brasil)](Languages/README.pt-BR.md)

**适用于徕卡 M9、M9-P 和 M-E (Typ 220) 的轻量固件**  
Y.Zhang · **Y.Zhang 已在徕卡 M9 上实机测试通过**

Darkroom 9Lite 在 Darkroom 9 v3.31 的基础上精简而来。它延续了徕卡 M9 熟悉的操作方式，把改进集中在日常拍摄上。

保留原厂灰阶菜单和红色选框。用 SET 快调拍摄参数，按 INFO 查看余量与镜头。想要胶片直出时，六款风格随时可换。

**[项目网站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-CN.html)** · [安装与使用手册 · PDF](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-CN.pdf) · [功能对照手册 · PDF](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-CN.pdf) · [全套手册 · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ 下载固件 · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [发布说明](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [离线校验](Firmware/VERIFICATION.zh-CN.md)

<p><img src="docs/menu/zh-CN/set.png" alt="快速上手" width="256"> <img src="docs/menu/zh-CN/info.png" alt="Kodak Gold 200" width="256"> <img src="docs/menu/zh-CN/home.png" alt="主菜单" width="256"></p>

模拟器截图 · 320 × 240 · 简体中文

## V1.11 · 一只拨盘，三种拍摄模式

S 使用 Lite 的 SET、INFO 和胶片功能。C 恢复 1.216 的菜单和成像方式，支持回放。自拍图标进入 M9D，拍后不自动回放，按 PLAY 会短暂提示「M9D 回放关闭」。

C 和 M9D 暂停胶片、颗粒、白平衡偏移、DR 优化、裁切、日期后背和自定义镜头 EXIF。回到 S 即可沿用 Lite 设置。

在 MENU 的「拍摄方式」中选择单拍、2 秒、12 秒或连拍，三档共用。S 档先进入「拍摄设置」。冷启动默认单拍，长按最多请求 8 张。等写卡灯熄灭再切档。

**V1.110 · 暗部保留更多纹理，中间调反差降低，亮部过渡更自然。鲜艳颜色适当收敛，保留每款胶片的色彩特点。 六款胶片全部重调。HDF 高光柔化减少了计算量，DNG 原始像素不变。保留 V1.10 的日期后背效果。**

### 放大回看时保留胶片效果

写卡灯还亮着时，放大或平移照片仍会显示这张照片的胶片效果。六款胶片都适用，支持 JPG 和 DNG + JPG。预览可能暂时偏软。要检查细节，请等灯熄灭，切到另一张再切回来。单拍 DNG 或关闭胶片模拟时，回放方式不变。

Y.Zhang 已在徕卡 M9 上实机测试通过. M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。

## 快速上手

### SET

按 SET 打开九宫格。左右键只在本行循环，上下键保持列，拨轮逐格移动。按 SET 确认，按 MENU 取消。曝光补偿从 −3 到 +3 EV，每步 1/3 EV。

| ISO | 曝光补偿 | 白平衡 |
| --- | --- | --- |
| 饱和度 | 对比度 | 锐度 |
| 文件格式 | 画面比例 | 更多 |

中排依次是饱和度、对比度、锐度，与 MENU → 文件与画质 同步。想看到直出效果，请选 JPG 或 DNG + JPG。仅存 DNG 时，胶片效果不会写进 RAW 像素。

按 SET 进入编辑。先关闭胶片模拟再调饱和度和对比度。开启胶片后可继续调锐度。

<p><img src="docs/menu/zh-CN/more.png" alt="更多" width="312"> <img src="docs/menu/zh-CN/locked.png" alt="影像调节" width="312"></p>

### INFO

按 INFO 查看快门、ISO、曝光、焦距和余量。无有效读数时显示 --。按下方向键进入底部卡片区，左右选卡片。可在 MENU → 显示与回放 → INFO 页布局 给三个位置选择内容。出现写卡警告时，请核实哪些文件已保存。

<p><img src="docs/menu/zh-CN/layout.png" alt="INFO × 3" width="312"></p>

> **写卡提示**  
> 出现写卡警告时，先等红灯熄灭再检查文件。DNG 与 JPG 可能只保存了一份。不要在写卡时取出电池或存储卡。

### MENU

MENU 打开六个分组。按 SET 或右键进入，按 MENU 逐级返回。焦点在「影像风格」时按右键，可直接选片。语言在「机身设置」中。

MENU → 系统维护 → 像素映射。红框表示光标位置，白点标出当前设置。按 MENU 取消并返回。只移动光标不会启动检测。像素映射和清洁传感器是两项独立功能。

<p><img src="docs/menu/zh-CN/notice-ready.png" alt="像素映射" width="312"> <img src="docs/menu/zh-CN/version.png" alt="固件" width="312"></p>

## 胶片模拟

`SET → 更多 → 胶片模拟`

从 SET → 更多 → 胶片模拟 直接选片。颗粒自动匹配，关闭胶片时不添加颗粒。使用胶片时，饱和度、对比度和动态范围优化由胶片接管，锐度仍可调。没有收藏、装卷或强制禁回看。

| 胶片模拟 | 颗粒 | 固定白平衡 | 拍摄建议 |
| --- | --- | --- | --- |
| Kodak Gold 200 | 中颗粒 | D55 | 暖黄和红色醒目，适合街头日光和傍晚。看招牌旁的暖色墙面，与关闭模拟的照片比较。 |
| Kodak Portra 400 | 中颗粒 | D55 | 色彩更柔和，适合人像和过渡细腻的光线。观察亮招牌和暗墙交界处的层次。 |
| CineStill 800T | 中颗粒 | 3200 K | 为钨丝灯场景设计。试拍夜间灯牌，观察亮部周围的红色光晕。固定白平衡为 3200 K。 |
| Fujifilm Velvia 50 | 细颗粒 | D55 | 细颗粒、高饱和，适合鲜艳风景。留意霓虹灯里的红蓝层次，避免亮色过曝。 |
| Kodak Tri-X 400 | 粗颗粒 | D55 | 黑白影调配明显颗粒。观察暗部墙面和行人的中间调，适合有光影交错的街道。 |
| GR Hi-Contrast B&W | 粗颗粒 | D55 | 高反差黑白，暗部更深，颗粒更明显。试拍逆光剪影。它取材于数码相机风格，EXIF 中写作 RICOH GR Moriyama。 |

### 同场景对照

同一幅香港夜景，ISO 640，使用 Lite 模拟器逐一输出 JPEG。输入为公开的彩色照片，适合比较相对色调和反差，不能代表实机颗粒或传感器表现。

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="docs/sample/m9-37.jpg"> |

[查看大图](https://yifanzhang828.github.io/Darkroom-9Lite/zh-CN.html#film) · [关闭 · JPEG](docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### 白平衡

<p><img src="docs/menu/zh-CN/wb.png" alt="胶片白平衡" width="312"> <img src="docs/menu/zh-CN/offset.png" alt="A1 G1" width="312"></p>

机身白平衡设为自动并启用胶片后，SET 右上角可选四种策略。F-AWB 保留胶片色调，AWB 使用机身算法，A-AWB 保留环境色，固定白平衡在 800T 上为 3200 K，其余五款为 D55。手动白平衡或闪光灯优先。

SET → 更多 → 白平衡偏移。左右为蓝 B 和琥珀 A，上下为绿 G 和品红 M。各方向最多 9 档。按 SET 保存，按 MENU 放弃。中心为零。

示例中，先从中心向琥珀色移动一格，再向绿色移动一格。保存后在「更多」核对 A1 G1。

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](Firmware/WB-6.csv)

### 镜头 EXIF

<p><img src="docs/menu/zh-CN/lens.png" alt="镜头 EXIF" width="312"> <img src="docs/menu/zh-CN/paired.png" alt="DNG + JPG" width="312"></p>

SET → 更多 → 镜头 EXIF。开启写入，选择品牌、焦距、最大光圈和代号，按 SET 保存。机身识别到的镜头优先。手动资料只补充 JPG 与 DNG 的元数据，不改写六位编码。

无编码镜头可手动补录一组资料。回到自动识别的镜头时，核对 INFO 中的焦距。不同软件可能优先读取徕卡私有字段，Camera Raw 与 Photoshop 的显示仍需实测。

**Check-Photo.html**  
选一份机内直出的 JPG 或 DNG，或同时选同一张照片的两份文件。只读取各自开头的 2 MiB。部分软件会优先显示徕卡私有编码，标准字段一致也请与机内登记值核对。

同一次模拟曝光，JPG 和 DNG 的标准镜头字段如下。最大光圈指镜头规格，不能据此判断拍摄光圈。

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## 选择版本

喜欢原厂操作、常拍 DNG，偶尔要胶片直出，可以选 Lite。需要 60 款胶片、整卷拍摄或 HDR JPEG，请用完整版 v3.31。

| 项目 | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| 胶片风格 | 无 | 6 | 60 |
| 整卷拍摄 | 无 | 无 | 24 / 36 |
| 胶片收藏 | 无 | 无 | 4 |
| HDR JPEG | 无 | 无 | 有 |
| 颗粒 | 无 | 跟随胶片 | 手动调整 |
| 胶片白平衡 | - | 4 | 4 |
| SET | 原厂菜单 | 九宫格 3 × 3 | 九宫格 3 × 3 |
| INFO 底栏 | 原厂菜单 | 自定卡片 × 3 | 自定卡片 × 3 |
| 镜头 EXIF | 机身识别 | 机身优先 | 可临时覆盖 |
| DNG / JPG | 有 | 有 | 有 |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [功能对照手册 · PDF](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-CN.pdf)

## 安装与回退

适用机型为 Leica M9、M9-P 和 M-E (Typ 220)。请勿用于 M-E (Typ 240)、M Monochrom 或其他机型。刷写可能导致数据丢失或无法开机。校验只能确认文件完整。

**版本与机型**  
原厂版本号为 1.216，Lite 的更新提示为 1.110。两者独立编号。看到其他版本号或没有出现更新确认页时，请停止操作。

从完整版切换前，请先拍完当前胶卷。备份照片和设置，断开 USB，充满电池。另存已核验的原厂 1.216 固件。准备可靠的 SDHC 卡，建议 8-32 GB。格式化会清空照片。

### 离线校验

将两个 ZIP 和校验清单下载到同一目录。校验通过后再解压。机身只需要固件包里的 UPD。

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**公钥指纹 · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

解压后打开 Start.html，先选解压出的 M9-1_110.UPD。通过后只复制这一份固件到卡根目录，与 DCIM 并列。保持原名，再选卡上的文件复核。核对独立来源的公钥指纹。无法验证时请停止。

保留文件原名。不要把 ZIP、文件夹或多份升级文件放到卡根目录。

### 机身更新

安全弹出卡，关机装卡并盖好底盖，开机核对目标 1.110。提示异常时取消。确认无误后按右键选 Yes，再按 SET。更新中切勿断电、开底盖或取卡。明确提示成功后按提示关机，等红灯熄灭，取下卡和电池。等 10 秒，只装回电池再开机，在 MENU → 系统维护 → 固件 核对 Darkroom 9Lite V1.110。

### 重启后检查

从完整版 v3.31 首次切换时，Lite 会保留机身语言和手动登记的镜头，关闭胶片模拟。请重新选择需要的胶片和白平衡，试拍前核对文件格式。

先选 DNG + JPG，关闭胶片拍一张，再保持曝光不变选 Kodak Gold 200 拍第二张。比较两张 JPG，保留 DNG 便于后期处理。

### 恢复原厂

> **更新中断后，机身可能无法再次读取固件。准备原厂固件也不能保证可以恢复。**

回退原厂前，先备份并关闭胶片模拟。在 SET → 更多 → 镜头 EXIF 关闭写入，清空品牌、最大光圈和四位代号，焦距恢复 50 mm，按 SET 保存。将语言切到 English，正常关机。原厂固件无法读取新增镜头记录。

再次使用这张卡前，请先移走 UPD。需要恢复时，使用单独的卡和已核验的原厂 1.216，遵循徕卡说明。无法启动或无法识别文件时停止操作，联系维修服务。请勿改名强刷。

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## 全套手册 · 11

| 语言 | GitHub | 项目网站 | 安装与使用手册 · PDF | 功能对照手册 · PDF |
| --- | --- | --- | --- | --- |
| English | [README](README.md) | [Project site](https://yifanzhang828.github.io/Darkroom-9Lite/) | [Installation and use](Manuals/English/Darkroom-9-Lite-V1.11-Installation-and-Use-en.pdf) | [Feature comparison](Manuals/English/Darkroom-9-Lite-V1.11-Feature-Comparison-en.pdf) |
| 简体中文 | [README](README.zh-CN.md) | [项目网站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-CN.html) | [安装与使用手册](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-CN.pdf) | [功能对照手册](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-CN.pdf) |
| 繁體中文 | [README](Languages/README.zh-TW.md) | [專案網站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-TW.html) | [安裝與使用手冊](Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-TW.pdf) | [功能對照手冊](Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-TW.pdf) |
| 日本語 | [README](Languages/README.ja.md) | [プロジェクトサイト](https://yifanzhang828.github.io/Darkroom-9Lite/ja.html) | [インストールと使い方](Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Installation-and-Use-ja.pdf) | [機能比較ガイド](Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Feature-Comparison-ja.pdf) |
| Deutsch | [README](Languages/README.de.md) | [Projektseite](https://yifanzhang828.github.io/Darkroom-9Lite/de.html) | [Installation und Bedienung](Manuals/Deutsch/Darkroom-9-Lite-V1.11-Installation-and-Use-de.pdf) | [Funktionsvergleich](Manuals/Deutsch/Darkroom-9-Lite-V1.11-Feature-Comparison-de.pdf) |
| Français | [README](Languages/README.fr.md) | [Site du projet](https://yifanzhang828.github.io/Darkroom-9Lite/fr.html) | [Installation et utilisation](Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Installation-and-Use-fr.pdf) | [Comparatif des fonctions](Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Feature-Comparison-fr.pdf) |
| Italiano | [README](Languages/README.it.md) | [Sito del progetto](https://yifanzhang828.github.io/Darkroom-9Lite/it.html) | [Installazione e uso](Manuals/Italiano/Darkroom-9-Lite-V1.11-Installation-and-Use-it.pdf) | [Confronto delle funzioni](Manuals/Italiano/Darkroom-9-Lite-V1.11-Feature-Comparison-it.pdf) |
| Español | [README](Languages/README.es.md) | [Sitio del proyecto](https://yifanzhang828.github.io/Darkroom-9Lite/es.html) | [Instalación y uso](Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Installation-and-Use-es.pdf) | [Comparativa de funciones](Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Feature-Comparison-es.pdf) |
| Русский | [README](Languages/README.ru.md) | [Сайт проекта](https://yifanzhang828.github.io/Darkroom-9Lite/ru.html) | [Установка и работа](Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Installation-and-Use-ru.pdf) | [Сравнение функций](Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Feature-Comparison-ru.pdf) |
| 한국어 | [README](Languages/README.ko.md) | [프로젝트 사이트](https://yifanzhang828.github.io/Darkroom-9Lite/ko.html) | [설치 및 사용 설명서](Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Installation-and-Use-ko.pdf) | [기능 비교 안내서](Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Feature-Comparison-ko.pdf) |
| Português (Brasil) | [README](Languages/README.pt-BR.md) | [Site do projeto](https://yifanzhang828.github.io/Darkroom-9Lite/pt-BR.html) | [Instalação e uso](Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Installation-and-Use-pt-BR.pdf) | [Comparação de recursos](Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Feature-Comparison-pt-BR.pdf) |

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [目录](Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## 验证范围

Y.Zhang 已在徕卡 M9 上实机测试通过. M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。

网站和手册采用模拟器画面。样张展示同一输入经过不同处理后的差异。实机传感器和真实胶片的成像还需要实拍对比。

[验证范围](Firmware/VERIFICATION.zh-CN.md) · [发布说明](CHANGELOG.md)

## 反馈

反馈问题时，请附上机身版本、SD 卡型号、文件格式和最短复现步骤。分享样片前请移除个人信息。

[报告问题](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## 致谢

感谢 ROIKIMI（LiJianle）开发的 Pro Max v1.3，为 Darkroom 9 奠定了基础。

## 使用条款

Y.Zhang 制作的独立第三方固件，与 Leica 无隶属关系。仅供个人免费、非商业使用。

[使用条款](LICENSE) · [致谢](Legal/CREDITS.md)
