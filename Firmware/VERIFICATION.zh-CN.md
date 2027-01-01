# Darkroom 9Lite V1.01 · 校验与测试范围

V1.01 已通过徕卡 M9 实机测试。M9-P 和 M-E (Typ 220) 与 M9 共用徕卡 1.216 固件，本版尚无这两款机身的单独实测记录。

适用机型为 Leica M9、M9-P 和 M-E (Typ 220)。请勿用于 M-E (Typ 240)、M Monochrom 或其他机型。刷写可能导致数据丢失或无法开机。校验只能确认文件完整。

解压后，先比对发布页上的 SHA-256 和公钥指纹。使用独立的可信记录核对指纹。Start.html 在本机验证文件大小、SHA-256 和 Ed25519 签名。先选解压文件，通过后只把 M9-1_010.UPD 复制到卡根目录，再选卡上的文件验证。网页不能识别存储设备。请自己核对路径。

M9-1_010.UPD · 9,530,244 B · SHA-256

2781c02fb28039270ad388a1e025149c1e281d962524c83d8aad6cc733078ee2

Ed25519 原始公钥指纹（32 字节公钥的 SHA-256）

fab1eaba1aa2e9af4c5570c056071a8d32e750122736c4c30c8e5f76e25bd5c5

命令行备选方法，需 Python 3 及 cryptography。将路径改成存储卡的实际路径。

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_010.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_010.UPD.sig -rawin -in M9-1_010.UPD

任何校验失败、型号不符或目标版本不是 1.010 时，请停止。请勿改名强制安装。

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

写卡灯还亮着时，放大或平移照片仍会显示这张照片的胶片效果。六款胶片都适用，支持 JPG 和 DNG + JPG。预览可能暂时偏软。要检查细节，请等灯熄灭，切到另一张再切回来。单拍 DNG 或关闭胶片模拟时，回放方式不变。

模拟器复核了 11 种语言的版本界面、六款胶片的放大和平移，以及 V1.000、原厂 1.216 与 V1.01 之间的虚拟更新和回退。放大测试使用诊断图和模拟写卡状态。教程中的版本和更新画面来自 V1.01 模拟器，未改动的菜单与示例图沿用 V1.000 模拟器结果。上述检查无法保证所有卡的表现或断电后可恢复。尚未单独验证 Photoshop 或 Camera Raw 的显示。
