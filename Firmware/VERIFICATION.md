# Darkroom 9Lite V1.000 · Verification and test coverage

V1.000 was tested on an original colour Leica M9. It is intended only for this model. File integrity alone cannot establish a safe installation.

Extract the ZIP and compare the SHA-256 and key fingerprint with the release notes. Check the fingerprint against a separately trusted record. Start.html verifies size, SHA-256 and the Ed25519 signature locally. Select the extracted file first. After a pass, copy only M9-1_000.UPD to the card root, then select the copy on the card. Check the path yourself. The browser cannot identify the storage device.

M9-1_000.UPD · 9,530,244 B · SHA-256

de1e47ae0750e67693057a4f614ba614389fc8fe12b10c37708c8353bb308e32

Ed25519 fingerprint (SHA-256 of the raw 32-byte public key)

7f06dc345f6ac320f53f2bb024dab853333c6c900382e54bf5a64b57c8a32160

Command-line alternative with Python 3 and cryptography. Replace the example card path with the real path.

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_000.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_000.UPD.sig -rawin -in M9-1_000.UPD

Stop on any verification failure, if the model differs or if the target is not 1.000. Never rename an update to force installation.

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

Simulator checks covered controls and menus in 11 languages, six film looks, four WB modes, two-axis shift, JPG and DNG lens fields, both compressed DNG paths, updates and storage on virtual cards. Menu captures come from the simulator. Pixel mapping tests opened and cancelled the dialog without writing a pixel map. These checks do not establish SD card performance or recovery after a power failure. Display in Photoshop and Camera Raw has not been verified.
