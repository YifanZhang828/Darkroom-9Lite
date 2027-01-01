# Darkroom 9Lite V1.01 · Verification and test coverage

V1.01 passed testing on a Leica M9. The M9-P and M-E (Typ 220) use the same Leica 1.216 firmware. Separate V1.01 camera tests have yet to be reported for those two bodies.

For Leica M9, M9-P and M-E (Typ 220). Do not install on M-E (Typ 240), M Monochrom or any other model. Updating can cause data loss or prevent startup. Verification confirms file integrity only.

Extract the ZIP and compare the SHA-256 and key fingerprint with the release notes. Check the fingerprint against a separately trusted record. Start.html verifies size, SHA-256 and the Ed25519 signature locally. Select the extracted file first. After a pass, copy only M9-1_010.UPD to the card root, then select the copy on the card. Check the path yourself. The browser cannot identify the storage device.

M9-1_010.UPD · 9,530,244 B · SHA-256

2781c02fb28039270ad388a1e025149c1e281d962524c83d8aad6cc733078ee2

Ed25519 fingerprint (SHA-256 of the raw 32-byte public key)

fab1eaba1aa2e9af4c5570c056071a8d32e750122736c4c30c8e5f76e25bd5c5

Command-line alternative with Python 3 and cryptography. Replace the example card path with the real path.

    python3 verify_firmware.py
    python3 verify_firmware.py "/Volumes/LEICA/M9-1_010.UPD"

OpenSSL 3 · Ed25519

    openssl pkeyutl -verify -pubin -inkey Signatures/PublicKey.pem -sigfile Signatures/M9-1_010.UPD.sig -rawin -in M9-1_010.UPD

Stop on any verification failure, if the model differs or if the target is not 1.010. Never rename an update to force installation.

Leica 1.216 · M9-1_216.UPD · SHA-256

c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4

https://leica-camera.com/sites/default/files/m9-1_216.upd

Zooming or panning while the card light is on now keeps the look of that frame. This works with all six looks in JPG and DNG + JPG. The preview may appear soft. For fine detail, wait for the light to go out, switch to another image and return. DNG-only playback and photos taken with film simulation off work as before.

Simulator checks covered the version screens in 11 languages, zoom and pan with all six looks, and virtual upgrades and rollbacks between V1.01, V1.000 and Leica 1.216. The zoom tests used a diagnostic chart and simulated pending writes. Version and update screens are from V1.01. Unchanged screens and sample images are from the V1.000 simulator. These tests cannot guarantee SD card performance or recovery after a power failure. Display in Photoshop or Camera Raw has not been independently checked.
