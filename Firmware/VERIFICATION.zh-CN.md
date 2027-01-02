# Darkroom 9Lite V1.10 · 校验与测试范围

## V1.10 · Three modes on the power switch

S keeps the Lite SET and INFO screens and film looks. C uses the 1.216 menus and rendering with playback. The timer symbol selects M9D. Auto review stays off and PLAY shows a brief notice.

C and M9D suspend film, grain, WB shift, DR optimisation, crop, date imprint and custom lens EXIF. Return to S to resume your Lite settings.

Choose Single, 2 s, 12 s or Continuous in MENU → Drive. In S, open Shooting first. All modes share this setting. Cold starts select Single. A hold requests up to eight frames. Wait for the card light to go out before switching.

**For V1.10, the updater shows 1.100. Camera and EXIF show V1.100. This build corrects version labels and renews the signature. V1.04 passed testing on an M9. The corrected file has been tested in simulation only.**

## V1.10 · 一只拨盘，三种拍摄模式

S 使用 Lite 的 SET、INFO 和胶片功能。C 恢复 1.216 的菜单和成像方式，支持回放。自拍图标进入 M9D，拍后不自动回放，按 PLAY 会短暂提示「M9D 回放关闭」。

C 和 M9D 暂停胶片、颗粒、白平衡偏移、DR 优化、裁切、日期后背和自定义镜头 EXIF。回到 S 即可沿用 Lite 设置。

在 MENU 的「拍摄方式」中选择单拍、2 秒、12 秒或连拍，三档共用。S 档先进入「拍摄设置」。冷启动默认单拍，长按最多请求 8 张。等写卡灯熄灭再切档。

**V1.10 的升级提示为 1.100，机内及 EXIF 显示 V1.100。此前的 V1.04 已通过 M9 实机测试。本次仅修正版本标识并重新签名，修正版已做模拟验证，尚未单独实机复测。**

M9 实测版为 V1.04，V1.100 为版本号修正版. M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。

适用机型为 Leica M9、M9-P 和 M-E (Typ 220)。请勿用于 M-E (Typ 240)、M Monochrom 或其他机型。刷写可能导致数据丢失或无法开机。校验只能确认文件完整。

解压后，先比对发布页上的 SHA-256 和公钥指纹。使用独立的可信记录核对指纹。Start.html 在本机验证文件大小、SHA-256 和 Ed25519 签名。先选解压文件，通过后只把 M9-1_100.UPD 复制到卡根目录，再选卡上的文件验证。网页不能识别存储设备。请自己核对路径。

M9-1_100.UPD · 9,536,700 B · SHA-256

e8a4c89637282d6bf75b5a6f4c0048753d1d72feb7cb93cf43a0113ff79130bf

Ed25519 原始公钥指纹（32 字节公钥的 SHA-256）

51699cad8f68d42a6d76aebdda76ff8e98e972a5cee4cd6c17f8db1aa941943c

命令行备选方法，需 Python 3 及 cryptography。将路径改成存储卡的实际路径。

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_100.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_100.UPD.sig -rawin -in M9-1_100.UPD

任何校验失败、型号不符或目标版本不是 1.100 时，请停止。请勿改名强制安装。

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

写卡灯还亮着时，放大或平移照片仍会显示这张照片的胶片效果。六款胶片都适用，支持 JPG 和 DNG + JPG。预览可能暂时偏软。要检查细节，请等灯熄灭，切到另一张再切回来。单拍 DNG 或关闭胶片模拟时，回放方式不变。

模拟器验证了 1.216 和首发版 V1.04 的升级及回退、三档切换、回放限制和白平衡隔离。菜单截图含早期版本的操作示意，版本页来自本次发布文件。模拟结果无法保证写卡速度或断电后的恢复。
