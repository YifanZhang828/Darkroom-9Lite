# Darkroom 9Lite V1.01 · Leica M9 / M9-P / M-E (Typ 220)

**[Firmware ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.01/Darkroom-9-Lite-V1.01-Firmware.zip)** · [Manuals ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.01/Darkroom-9-Lite-V1.01-Manuals.zip) · [Checksums](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.01/Darkroom-9-Lite-V1.01-SHA256SUMS.txt) · [Release](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.01)

Darkroom 9Lite is a streamlined edition of Darkroom 9 v3.31. It keeps the M9’s familiar controls and makes everyday shooting easier. **V1.01 passed testing on a Leica M9**

Darkroom 9Lite 在 Darkroom 9 v3.31 的基础上精简而来。它延续了徕卡 M9 熟悉的操作方式，把改进集中在日常拍摄上。 **V1.01 已通过徕卡 M9 实机测试**

V1.01 passed testing on a Leica M9. The M9-P and M-E (Typ 220) use the same Leica 1.216 firmware. Separate V1.01 camera tests have yet to be reported for those two bodies.

V1.01 已通过徕卡 M9 实机测试。M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。

## Before updating

For Leica M9, M9-P and M-E (Typ 220). Do not install on M-E (Typ 240), M Monochrom or any other model. Updating can cause data loss or prevent startup. Verification confirms file integrity only.

Zooming or panning while the card light is on now keeps the look of that frame. This works with all six looks in JPG and DNG + JPG. The preview may appear soft. For fine detail, wait for the light to go out, switch to another image and return. DNG-only playback and photos taken with film simulation off work as before. Factory firmware is 1.216. Lite uses its own numbering and the updater shows 1.010. Stop if another number appears or the confirmation screen is missing.

If you are moving from the full edition, finish any active roll first. Back up photos and settings, disconnect USB and fully charge the battery. Keep a verified factory 1.216 file separately. Use a reliable SDHC card, preferably 8-32 GB. Formatting erases the card.

Extract the package. In Start.html select the extracted M9-1_010.UPD. After it passes, copy only that firmware file to the root of the card alongside DCIM. Keep its name. Check the copy on the card and compare the public key fingerprint with an independent source. Stop if verification fails.

Read [Installation and use](../Manuals/English/Darkroom-9-Lite-V1.01-Installation-and-Use-en.pdf) before switching the camera on. After an interrupted update the camera may no longer read firmware. A copy of the factory file cannot guarantee recovery.

## 核对文件

适用机型为 Leica M9、M9-P 和 M-E (Typ 220)。请勿用于 M-E (Typ 240)、M Monochrom 或其他机型。刷写可能导致数据丢失或无法开机。校验只能确认文件完整。

写卡灯还亮着时，放大或平移照片仍会显示这张照片的胶片效果。六款胶片都适用，支持 JPG 和 DNG + JPG。预览可能暂时偏软。要检查细节，请等灯熄灭，切到另一张再切回来。单拍 DNG 或关闭胶片模拟时，回放方式不变。 原厂版本号为 1.216，Lite 的更新提示为 1.010。两者独立编号。看到其他版本号或没有出现更新确认页时，请停止操作。

从完整版切换前，请先拍完当前胶卷。备份照片和设置，断开 USB，充满电池。另存已核验的原厂 1.216 固件。准备可靠的 SDHC 卡，建议 8-32 GB。格式化会清空照片。

解压后打开 Start.html，先选解压出的 M9-1_010.UPD。通过后只复制这一份固件到卡根目录，与 DCIM 并列。保持原名，再选卡上的文件复核。核对独立来源的公钥指纹。无法验证时请停止。

开机前请阅读[安装与使用手册](../Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.01-Installation-and-Use-zh-CN.pdf)。更新中断后，机身可能无法再次读取固件。准备原厂固件也不能保证可以恢复。

## SHA-256

| File | SHA-256 |
| --- | --- |
| [Darkroom-9-Lite-V1.01-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.01/Darkroom-9-Lite-V1.01-Firmware.zip) | `f2babc09bde091940bd13c3f25803c732261d90a13fe939826cf0d287749b93b` |
| [Darkroom-9-Lite-V1.01-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.01/Darkroom-9-Lite-V1.01-Manuals.zip) | `35afc0023c49e5f63f82819de409d2452c18df225fe1f66002cdf256beafeee4` |

**M9-1_010.UPD · 9,530,244 B · SHA-256**

`2781c02fb28039270ad388a1e025149c1e281d962524c83d8aad6cc733078ee2`

**Public key fingerprint · Ed25519 · SHA-256**

`fab1eaba1aa2e9af4c5570c056071a8d32e750122736c4c30c8e5f76e25bd5c5`

[Pro Max v1.3 · ROIKIMI (LiJianle)](../Legal/CREDITS.md) · [English verification note](VERIFICATION.md) · [校验与测试说明](VERIFICATION.zh-CN.md) · [WB and grain](WB-6.csv) · [11 languages](../Manuals/README.md)

## Tools inside the ZIP

- **Start.html** verifies the firmware and a second copy chosen from the card. The browser cannot tell what drive you selected.
- **Guide.html** contains a guide to controls and simulator screens in 11 languages.
- **Check-Photo.html** compares the standard lens fields of an original JPG and DNG locally. Display in Photoshop and Camera Raw remains untested.
- **verify_firmware.py** requires Python 3 and cryptography. It never writes to the card.
- **Stage-Card.command** is optional for macOS. It requires confirmation of the removable FAT32 volume. It has not been tested on a physical card in this release.

## 使用工具

- **Start.html** 分别核验解压文件与存储卡副本。请自行核对第二次选中的路径。
- **Guide.html** 提供 11 种语言的离线说明和模拟器操作画面。
- **Check-Photo.html** 可离线对照同一次曝光的 JPG、DNG 镜头字段。尚未用 Photoshop 和 Camera Raw 实测。
- **verify_firmware.py** 需要 Python 3 和 cryptography，仅执行读取和核验。
- **Stage-Card.command** 是 macOS 可选工具，需要确认可移除的 FAT32 卷。本版尚未在实体卡上验证此工具。

[Changes](../CHANGELOG.md) · [Credits](../Legal/CREDITS.md) · [Terms](../LICENSE)
