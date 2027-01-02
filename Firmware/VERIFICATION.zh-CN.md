# Darkroom 9Lite V1.11 · 校验与测试范围

## V1.11 · 日期后背

收窄数字周围的光晕，保留笔画间的背景细节，修复长日期背后可能出现的橙色横条。 原有日期格式和操作方式不变。

**徕卡 M9 实机测试通过**


## V1.11 · Three modes on the power switch

S keeps the Lite SET and INFO screens and film looks. C uses the 1.216 menus and rendering with playback. The timer symbol selects M9D. Auto review stays off and PLAY shows a brief notice.

C and M9D suspend film, grain, WB shift, DR optimisation, crop, date imprint and custom lens EXIF. Return to S to resume your Lite settings.

Choose Single, 2 s, 12 s or Continuous in MENU → Drive. In S, open Shooting first. All modes share this setting. Cold starts select Single. A hold requests up to eight frames. Wait for the card light to go out before switching.

**V1.110 · A narrower glow leaves more detail between the digits. The fix also removes the orange band that could appear behind long dates. The existing date formats and controls are unchanged.**

## V1.11 · 一只拨盘，三种拍摄模式

S 使用 Lite 的 SET、INFO 和胶片功能。C 恢复 1.216 的菜单和成像方式，支持回放。自拍图标进入 M9D，拍后不自动回放，按 PLAY 会短暂提示「M9D 回放关闭」。

C 和 M9D 暂停胶片、颗粒、白平衡偏移、DR 优化、裁切、日期后背和自定义镜头 EXIF。回到 S 即可沿用 Lite 设置。

在 MENU 的「拍摄方式」中选择单拍、2 秒、12 秒或连拍，三档共用。S 档先进入「拍摄设置」。冷启动默认单拍，长按最多请求 8 张。等写卡灯熄灭再切档。

**V1.110 · 收窄数字周围的光晕，保留笔画间的背景细节，修复长日期背后可能出现的橙色横条。 原有日期格式和操作方式不变。**

徕卡 M9 实机测试通过. M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。

适用机型为 Leica M9、M9-P 和 M-E (Typ 220)。请勿用于 M-E (Typ 240)、M Monochrom 或其他机型。刷写可能导致数据丢失或无法开机。校验只能确认文件完整。

解压后，先比对发布页上的 SHA-256 和公钥指纹。使用独立的可信记录核对指纹。Start.html 在本机验证文件大小、SHA-256 和 Ed25519 签名。先选解压文件，通过后只把 M9-1_110.UPD 复制到卡根目录，再选卡上的文件验证。网页不能识别存储设备。请自己核对路径。

M9-1_110.UPD · 9,536,700 B · SHA-256

73b74bb6d0c0f7d74b6fdbfbcac7ec02f4c0b7428d3363a5e3b77c363c8cb393

Ed25519 原始公钥指纹（32 字节公钥的 SHA-256）

6bd1539d2d0498c413c66b0ddb0016330e1a4b94f99263a6bc3e10606d636fbc

命令行备选方法，需 Python 3 及 cryptography。将路径改成存储卡的实际路径。

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_110.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_110.UPD.sig -rawin -in M9-1_110.UPD

任何校验失败、型号不符或目标版本不是 1.110 时，请停止。请勿改名强制安装。

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

写卡灯还亮着时，放大或平移照片仍会显示这张照片的胶片效果。六款胶片都适用，支持 JPG 和 DNG + JPG。预览可能暂时偏软。要检查细节，请等灯熄灭，切到另一张再切回来。单拍 DNG 或关闭胶片模拟时，回放方式不变。

V1.11 已通过徕卡 M9 实机测试。部分示意图来自早期版本。刷机失败可能导致无法启动。
