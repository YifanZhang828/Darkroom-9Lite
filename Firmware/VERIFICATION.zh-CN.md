# Darkroom 9Lite V1.000 · 校验与测试范围

V1.000 已在初代彩色 Leica M9 上实机测试，仅适用于这一机型。文件完整不能保证刷写安全。

解压后，先比对发布页上的 SHA-256 和公钥指纹。使用独立的可信记录核对指纹。Start.html 在本机验证文件大小、SHA-256 和 Ed25519 签名。先选解压文件，通过后只把 M9-1_000.UPD 复制到卡根目录，再选卡上的文件验证。网页不能识别存储设备。请自己核对路径。

M9-1_000.UPD · 9,530,244 B · SHA-256

de1e47ae0750e67693057a4f614ba614389fc8fe12b10c37708c8353bb308e32

Ed25519 原始公钥指纹（32 字节公钥的 SHA-256）

7f06dc345f6ac320f53f2bb024dab853333c6c900382e54bf5a64b57c8a32160

命令行备选方法，需 Python 3 及 cryptography。将路径改成存储卡的实际路径。

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_000.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_000.UPD.sig -rawin -in M9-1_000.UPD

任何校验失败、型号不符或目标版本不是 1.000 时，请停止。请勿改名强制安装。

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

模拟器核对了 11 种语言的按键及菜单、六款胶片和四种白平衡、双轴偏移、JPG 与 DNG 镜头字段、压缩 DNG 的两个写入点，以及虚拟 SD 卡上的更新和存储行为。菜单截图属于虚拟机身。像素映射测试仅检查入口和取消，没有写入传感器坏点表。这些检查无法保证不同 SD 卡的写入速度或断电后能恢复。尚未核对 Photoshop 和 Camera Raw 中的显示。
