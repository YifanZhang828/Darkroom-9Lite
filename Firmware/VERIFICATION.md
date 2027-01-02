# Darkroom 9Lite V1.10 · Verification and test coverage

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

M9 hardware test on V1.04 · V1.100 verified in simulation. The M9-P and M-E (Typ 220) use the same Leica 1.216 firmware. Separate V1.10 camera tests have yet to be reported for those two bodies.

For Leica M9, M9-P and M-E (Typ 220). Do not install on M-E (Typ 240), M Monochrom or any other model. Updating can cause data loss or prevent startup. Verification confirms file integrity only.

Extract the ZIP and compare the SHA-256 and key fingerprint with the release notes. Check the fingerprint against a separately trusted record. Start.html verifies size, SHA-256 and the Ed25519 signature locally. Select the extracted file first. After a pass, copy only M9-1_100.UPD to the card root, then select the copy on the card. Check the path yourself. The browser cannot identify the storage device.

M9-1_100.UPD · 9,536,700 B · SHA-256

e8a4c89637282d6bf75b5a6f4c0048753d1d72feb7cb93cf43a0113ff79130bf

Ed25519 fingerprint (SHA-256 of the raw 32-byte public key)

51699cad8f68d42a6d76aebdda76ff8e98e972a5cee4cd6c17f8db1aa941943c

Command-line alternative with Python 3 and cryptography. Replace the example card path with the real path.

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_100.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_100.UPD.sig -rawin -in M9-1_100.UPD

Stop on any verification failure, if the model differs or if the target is not 1.100. Never rename an update to force installation.

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

Zooming or panning while the card light is on now keeps the look of that frame. This works with all six looks in JPG and DNG + JPG. The preview may appear soft. For fine detail, wait for the light to go out, switch to another image and return. DNG-only playback and photos taken with film simulation off work as before.

Simulator coverage includes upgrade and rollback with 1.216 and the initial V1.10 build (V1.04), switch changes, playback and WB isolation. The firmware screen is from this build. Other illustrations may show earlier versions. SD performance and recovery after power loss cannot be guaranteed.
