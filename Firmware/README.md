# Darkroom 9Lite V1.000 · Leica M9

**[Firmware ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.000/Darkroom-9-Lite-V1.000-Firmware.zip)** · [Manuals ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.000/Darkroom-9-Lite-V1.000-Manuals.zip) · [Checksums](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.000/Darkroom-9-Lite-V1.000-SHA256SUMS.txt) · [Release](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.000)

Darkroom 9Lite is a streamlined edition of Darkroom 9 v3.31. It keeps the M9’s familiar controls and makes everyday shooting easier. **Tested on a Leica M9**

Darkroom 9Lite 在 Darkroom 9 v3.31 的基础上精简而来。它延续了徕卡 M9 熟悉的操作方式，把改进集中在日常拍摄上。 **已在徕卡 M9 上实机测试**

## Before updating

For the original colour Leica M9 only. Installation can cause data loss or leave the camera unable to start. Do not use on a Monochrom, M-E or any other model. Verification establishes file integrity only.

This is the first independent Lite release. It has its own version number. Keep the full edition’s files and the Lite files on separate cards. Factory firmware is 1.216. Lite uses its own numbering and the updater shows 1.000. Stop if another number appears or the confirmation screen is missing.

If you are moving from the full edition, finish any active roll first. Back up photos and settings, disconnect USB and fully charge the battery. Keep a verified factory 1.216 file separately. Use a reliable SDHC card, preferably 8-32 GB. Formatting erases the card.

Extract the package. In Start.html select the extracted M9-1_000.UPD. After it passes, copy only that firmware file to the root of the card alongside DCIM. Keep its name. Check the copy on the card and compare the public key fingerprint with an independent source. Stop if verification fails.

Read [Installation and use](../Manuals/English/Darkroom-9-Lite-V1.000-Installation-and-Use-en.pdf) before switching the camera on. After an interrupted update the camera may no longer read firmware. A copy of the factory file cannot guarantee recovery.

## 核对文件

仅适用于初代彩色 Leica M9。更新可能造成数据丢失或机身无法启动。勿用于 M9 Monochrom、M-E 或其他机型。校验通过只能证明文件一致。

这是 Lite 首个独立版本，采用单独的版本号。完整版与 Lite 的升级文件请分卡存放。 原厂版本号为 1.216，Lite 的更新提示为 1.000。两者独立编号。看到其他版本号或没有出现更新确认页时，请停止操作。

从完整版切换前，请先拍完当前胶卷。备份照片和设置，断开 USB，充满电池。另存已核验的原厂 1.216 固件。准备可靠的 SDHC 卡，建议 8-32 GB。格式化会清空照片。

解压后打开 Start.html，先选解压出的 M9-1_000.UPD。通过后只复制这一份固件到卡根目录，与 DCIM 并列。保持原名，再选卡上的文件复核。核对独立来源的公钥指纹。无法验证时请停止。

开机前请阅读[安装与使用手册](../Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.000-Installation-and-Use-zh-CN.pdf)。更新中断后，机身可能无法再次读取固件。准备原厂固件也不能保证可以恢复。

## SHA-256

| File | SHA-256 |
| --- | --- |
| [Darkroom-9-Lite-V1.000-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.000/Darkroom-9-Lite-V1.000-Firmware.zip) | `80becb1622f7324753ce4264f2e18f1a8f67d83ca615259dc2a48a6cc1e6eca5` |
| [Darkroom-9-Lite-V1.000-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.000/Darkroom-9-Lite-V1.000-Manuals.zip) | `75c78a2fb464b29de5876903ef24982bd3fa61636ddd9b49afb9bd97806ea5b4` |

**M9-1_000.UPD · 9,530,244 B · SHA-256**

`de1e47ae0750e67693057a4f614ba614389fc8fe12b10c37708c8353bb308e32`

**Public key fingerprint · Ed25519 · SHA-256**

`7f06dc345f6ac320f53f2bb024dab853333c6c900382e54bf5a64b57c8a32160`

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
