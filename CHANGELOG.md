# Darkroom 9Lite · Leica M9 / M9-P / M-E (Typ 220)

Y.Zhang

## [V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · Softer film tones · V1.10 → V1.11

Shadows retain more texture, midtone contrast is gentler and highlights roll off more gradually. Strong colours are more restrained. Each film keeps its own palette. All six looks have been retuned. HDF uses fewer calculations. DNG raw pixels and the V1.10 date imprint are unchanged.

**Tested on a Leica M9 by Y.Zhang**

M9-1_110.UPD

Both builds show 1.110 on the camera. Use the [current V1.11 package](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) and check the UPD SHA-256.

新旧两版机内都显示 1.110。请下载本页顶部的新版，核对 UPD 文件的 SHA-256。

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

V1.11 · 胶片影调更柔和

暗部保留更多纹理，中间调反差降低，亮部过渡更自然。鲜艳颜色适当收敛，保留每款胶片的色彩特点。 六款胶片全部重调。HDF 高光柔化减少了计算量，DNG 原始像素不变。保留 V1.10 的日期后背效果。

**Y.Zhang 已在徕卡 M9 上实机测试通过**

## [V1.10 · Previous stable release](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.100)

This release returned to build 1.100 for its original date imprint. This is the same signed file previously distributed as V1.1. 

当时恢复为 V1.10（机内显示 1.100），保留原版日期印字效果。沿用原 V1.1 的版本号修正版，固件文件未改动。

## [V1.11 · Archived date imprint build](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.110) · Date imprint

A narrower glow leaves more detail between the digits. The fix also removes the orange band that could appear behind long dates. The existing date formats and controls are unchanged.

**Tested on a Leica M9**

M9-1_110.UPD

V1.11 · 日期后背

收窄数字周围的光晕，保留笔画间的背景细节，修复长日期背后可能出现的橙色横条。 原有日期格式和操作方式不变。

**徕卡 M9 实机测试通过**

## V1.100 · Version correction / 版本号修正

M9-1_100.UPD · 1.100 · Darkroom 9Lite V1.100

## V1.1 · Three modes on the power switch

S keeps the Lite SET and INFO screens and film looks. C uses the 1.216 menus and rendering with playback. The timer symbol selects M9D. Auto review stays off and PLAY shows a brief notice.

C and M9D suspend film, grain, WB shift, DR optimisation, crop, date imprint and custom lens EXIF. Return to S to resume your Lite settings.

Choose Single, 2 s, 12 s or Continuous in MENU → Drive. In S, open Shooting first. All modes share this setting. Cold starts select Single. A hold requests up to eight frames. Wait for the card light to go out before switching.

**For V1.1, the updater shows 1.100. Camera and EXIF show V1.100. This build corrects version labels and renews the signature. V1.04 passed testing on an M9. The corrected file has been tested in simulation only.**

## V1.1 · 一只拨盘，三种拍摄模式

S 使用 Lite 的 SET、INFO 和胶片功能。C 恢复 1.216 的菜单和成像方式，支持回放。自拍图标进入 M9D，拍后不自动回放，按 PLAY 会短暂提示「M9D 回放关闭」。

C 和 M9D 暂停胶片、颗粒、白平衡偏移、DR 优化、裁切、日期后背和自定义镜头 EXIF。回到 S 即可沿用 Lite 设置。

在 MENU 的「拍摄方式」中选择单拍、2 秒、12 秒或连拍，三档共用。S 档先进入「拍摄设置」。冷启动默认单拍，长按最多请求 8 张。等写卡灯熄灭再切档。

**V1.1 的升级提示为 1.100，机内及 EXIF 显示 V1.100。此前的 V1.04 已通过 M9 实机测试。本次仅修正版本标识并重新签名，修正版已做模拟验证，尚未单独实机复测。**

## V1.01

Darkroom 9Lite is a streamlined edition of Darkroom 9 v3.31. It keeps the M9’s familiar controls and makes everyday shooting easier.

- Zooming or panning while the card light is on now keeps the look of that frame. This works with all six looks in JPG and DNG + JPG. The preview may appear soft. For fine detail, wait for the light to go out, switch to another image and return. DNG-only playback and photos taken with film simulation off work as before.
- This playback fix comes from Darkroom 9 v3.32. No changes to the six film recipes, grain, saved JPEG rendering or DNG data.
- V1.01 passed testing on a Leica M9. The M9-P and M-E (Typ 220) use the same Leica 1.216 firmware. Separate V1.01 camera tests have yet to be reported for those two bodies. For Leica M9, M9-P and M-E (Typ 220). Do not install on M-E (Typ 240), M Monochrom or any other model. Updating can cause data loss or prevent startup. Verification confirms file integrity only.
- The updater shows 1.010 for M9-1_010.UPD. The camera displays Darkroom 9Lite V1.01. The tested UPD is unchanged.

### 中文说明

Darkroom 9Lite 在 Darkroom 9 v3.31 的基础上精简而来。它延续了徕卡 M9 熟悉的操作方式，把改进集中在日常拍摄上。

- 写卡灯还亮着时，放大或平移照片仍会显示这张照片的胶片效果。六款胶片都适用，支持 JPG 和 DNG + JPG。预览可能暂时偏软。要检查细节，请等灯熄灭，切到另一张再切回来。单拍 DNG 或关闭胶片模拟时，回放方式不变。
- 这项回放修复移植自 Darkroom 9 v3.32。六款胶片的配方、颗粒、JPG 成片渲染和 DNG 数据保持不变。
- V1.01 已通过徕卡 M9 实机测试。M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。 适用机型为 Leica M9、M9-P 和 M-E (Typ 220)。请勿用于 M-E (Typ 240)、M Monochrom 或其他机型。刷写可能导致数据丢失或无法开机。校验只能确认文件完整。
- 升级文件为 M9-1_010.UPD，升级提示为 1.010，机内显示 Darkroom 9Lite V1.01。固件与通过实测的 UPD 完全相同。

## V1.000

[Previous release · 历史版本](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.000)

- First Lite release with the original grey menu palette, SET, INFO, six optional film looks, lens EXIF and 11 languages.
- 首版 Lite 保留原厂灰阶菜单、SET、INFO、六款可选胶片、镜头 EXIF 和 11 种语言。

Thanks to ROIKIMI (LiJianle) for Pro Max v1.3, the foundation of Darkroom 9.

感谢 ROIKIMI（LiJianle）开发的 Pro Max v1.3，为 Darkroom 9 奠定了基础。
