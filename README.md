# Darkroom 9Lite V1.10

**English** · [简体中文](README.zh-CN.md) · [繁體中文](Languages/README.zh-TW.md) · [日本語](Languages/README.ja.md) · [Deutsch](Languages/README.de.md) · [Français](Languages/README.fr.md) · [Italiano](Languages/README.it.md) · [Español](Languages/README.es.md) · [Русский](Languages/README.ru.md) · [한국어](Languages/README.ko.md) · [Português (Brasil)](Languages/README.pt-BR.md)

**Lightweight firmware for Leica M9, M9-P and M-E (Typ 220)**  
Y.Zhang · **M9 hardware test on V1.04 · V1.100 verified in simulation**

Darkroom 9Lite is a streamlined edition of Darkroom 9 v3.31. It keeps the M9’s familiar controls and makes everyday shooting easier.

Keep the familiar grey menus and red selection frame. Press SET to change shooting settings, INFO to check the lens and card. Choose from six film looks whenever you want a different JPEG.

**[Project site](https://yifanzhang828.github.io/Darkroom-9Lite/)** · [Installation and use · PDF](Manuals/English/Darkroom-9-Lite-V1.1-Installation-and-Use-en.pdf) · [Feature comparison · PDF](Manuals/English/Darkroom-9-Lite-V1.1-Feature-Comparison-en.pdf) · [All manuals · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-Manuals.zip)

**[↓ Download firmware · V1.10](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-Firmware.zip)** · [Release notes](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.100) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-SHA256SUMS.txt) · [Offline check](Firmware/VERIFICATION.md)

<p><img src="docs/menu/en/set.png" alt="Quick start" width="256"> <img src="docs/menu/en/info.png" alt="Kodak Gold 200" width="256"> <img src="docs/menu/en/home.png" alt="Menu" width="256"></p>

Simulator screens · 320 × 240 · English

## V1.10 · Three modes on the power switch

S keeps the Lite SET and INFO screens and film looks. C uses the 1.216 menus and rendering with playback. The timer symbol selects M9D. Auto review stays off and PLAY shows a brief notice.

C and M9D suspend film, grain, WB shift, DR optimisation, crop, date imprint and custom lens EXIF. Return to S to resume your Lite settings.

Choose Single, 2 s, 12 s or Continuous in MENU → Drive. In S, open Shooting first. All modes share this setting. Cold starts select Single. A hold requests up to eight frames. Wait for the card light to go out before switching.

**For V1.10, the updater shows 1.100. Camera and EXIF show V1.100. This build corrects version labels and renews the signature. V1.04 passed testing on an M9. The corrected file has been tested in simulation only.**

### Film looks stay visible when you zoom in

Zooming or panning while the card light is on now keeps the look of that frame. This works with all six looks in JPG and DNG + JPG. The preview may appear soft. For fine detail, wait for the light to go out, switch to another image and return. DNG-only playback and photos taken with film simulation off work as before.

M9 hardware test on V1.04 · V1.100 verified in simulation. The M9-P and M-E (Typ 220) use the same Leica 1.216 firmware. Separate V1.10 camera tests have yet to be reported for those two bodies.

## Quick start

### SET

Press SET for the nine controls. Left and Right wrap within a row, Up and Down stay in the column, and the wheel moves one tile at a time. SET confirms and MENU cancels. Exposure compensation runs from −3 to +3 EV in thirds.

| ISO | Exposure | WB |
| --- | --- | --- |
| Saturation | Contrast | Sharpness |
| File type | Aspect | More |

The middle row adjusts saturation, contrast and sharpness. It shares its values with MENU → Image & file. Choose JPG or DNG + JPG to see the effect. A DNG alone stores the raw pixels without the JPEG look.

Press SET to edit. Turn film simulation off before adjusting saturation and contrast. Sharpness stays available with film enabled.

<p><img src="docs/menu/en/more.png" alt="More" width="312"> <img src="docs/menu/en/locked.png" alt="JPEG controls" width="312"></p>

### INFO

INFO shows shutter, ISO, exposure, focal length and remaining capacity. An unavailable reading appears as --. Press Down to focus the bottom cards and Left or Right to select one. Assign the three cards under MENU → Display & review → INFO layout. Check saved files after any card warning.

<p><img src="docs/menu/en/layout.png" alt="INFO × 3" width="312"></p>

> **Card warnings**  
> If a write warning appears, wait for the red light to go out before checking files. Only one of a JPG and DNG pair may have been saved. Leave the battery and card in place during writing.

### MENU

MENU opens six groups. SET or Right enters a group. MENU goes back one level. Press Right on Image style to go straight to film selection. Language is under Camera.

MENU → System → Pixel mapping. The red frame shows the cursor. The white dot marks the active setting. Press MENU to cancel. Moving the cursor alone does not start detection. Sensor cleaning is a separate operation.

<p><img src="docs/menu/en/notice-ready.png" alt="Pixel mapping" width="312"> <img src="docs/menu/en/version.png" alt="Firmware" width="312"></p>

## Film simulation

`SET → More → Film simulation`

Choose one of six looks in SET → More → Film simulation. Grain follows the film and turns off with it. Film controls saturation, contrast and DR optimisation. Sharpness remains adjustable. No favourites, roll loading or review lock.

| Film simulation | Grain | Fixed WB | Shooting tips |
| --- | --- | --- | --- |
| Kodak Gold 200 | Medium grain | D55 | Warm yellows and reds suit late afternoon streets. Compare the colour of the walls beside the signs with the frame taken with simulation off. |
| Kodak Portra 400 | Medium grain | D55 | Softer colour for portraits and gentle light. Look at the transition from the bright lettering to the darker wall. |
| CineStill 800T | Medium grain | 3200 K | Balanced for tungsten light. Look for red halation around bright signs at night. The fixed white balance is 3200 K. |
| Fujifilm Velvia 50 | Fine grain | D55 | Fine grain and saturated colours for vivid landscapes. Watch the red and blue neon and protect bright colours from clipping. |
| Kodak Tri-X 400 | Coarse grain | D55 | Monochrome with prominent grain. Look for midtones on the walls and figures where light and shadow meet. |
| GR Hi-Contrast B&W | Coarse grain | D55 | Deep blacks and strong grain suit silhouettes. This high-contrast digital look is listed as RICOH GR Moriyama in EXIF. |

### One scene, six films

The Lite simulator encoded this Hong Kong street scene at ISO 640. The input is a public colour photograph. Compare relative colour and contrast here. Sensor response and grain on a physical camera may differ.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="docs/sample/m9-37.jpg"> |

[View full size](https://yifanzhang828.github.io/Darkroom-9Lite/#film) · [Off · JPEG](docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### White balance

<p><img src="docs/menu/en/wb.png" alt="Film WB" width="312"> <img src="docs/menu/en/offset.png" alt="A1 G1" width="312"></p>

With a look selected and camera WB set to Auto, the upper right tile offers four modes. F-AWB keeps the film tone, AWB uses the camera algorithm, A-AWB preserves ambient light, and fixed WB uses 3200 K for 800T or D55 for the other five looks. Manual WB and flash take priority.

SET → More → WB shift. Left and Right move between blue B and amber A. Up and Down move between green G and magenta M. Each axis has nine steps either side of zero. SET saves and MENU discards.

From the centre, move one step towards amber, then one towards green. Save and check for A1 G1 under More.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](Firmware/WB-6.csv)

### Lens EXIF

<p><img src="docs/menu/en/lens.png" alt="Lens EXIF" width="312"> <img src="docs/menu/en/paired.png" alt="DNG + JPG" width="312"></p>

In SET → More → Lens EXIF, enable writing and choose a brand, focal length, maximum aperture and code. SET saves. The camera’s own lens identification has priority. The manual entry adds JPG and DNG metadata without changing the six-bit coding.

You can register one uncoded lens. Check the focal length in INFO when switching back to a recognised lens. Some software prefers Leica maker notes. Display in Camera Raw and Photoshop has not been verified.

**Check-Photo.html**  
Select an original JPG or DNG, or both from one exposure. Only the first 2 MiB of each file are read. Some software prefers Leica’s private codes. Compare the standard fields with the camera settings too.

These are the standard lens fields from a JPG and a DNG made in one simulated exposure. Maximum aperture describes the lens. It does not tell you the aperture used for the shot.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Choose an edition

Choose Lite for familiar controls, frequent DNG shooting and occasional film JPEGs. Choose the full v3.31 for 60 films, roll shooting or HDR JPEG.

| Feature | Leica 1.216 | Lite V1.10 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Film looks | No | 6 | 60 |
| Film rolls | No | No | 24 / 36 |
| Favourites | No | No | 4 |
| HDR JPEG | No | No | Yes |
| Grain | No | Film preset | Manual |
| Film WB | - | 4 | 4 |
| SET | Original menu | Grid 3 × 3 | Grid 3 × 3 |
| INFO bottom row | Original menu | Custom cards × 3 | Custom cards × 3 |
| Lens EXIF | Body detection | Body first | Temporary override |
| DNG / JPG | Yes | Yes | Yes |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Feature comparison · PDF](Manuals/English/Darkroom-9-Lite-V1.1-Feature-Comparison-en.pdf)

## Install and restore

For Leica M9, M9-P and M-E (Typ 220). Do not install on M-E (Typ 240), M Monochrom or any other model. Updating can cause data loss or prevent startup. Verification confirms file integrity only.

**Version and camera**  
Factory firmware is 1.216. Lite uses its own numbering and the updater shows 1.100. Stop if another number appears or the confirmation screen is missing.

If you are moving from the full edition, finish any active roll first. Back up photos and settings, disconnect USB and fully charge the battery. Keep a verified factory 1.216 file separately. Use a reliable SDHC card, preferably 8-32 GB. Formatting erases the card.

### Offline check

Download both ZIPs and the checksum file to one folder. Verify both archives before extracting. The installer uses the UPD in the firmware ZIP.

[Darkroom-9-Lite-V1.100-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-Firmware.zip) · [Darkroom-9-Lite-V1.100-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-Manuals.zip) · [Darkroom-9-Lite-V1.100-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.100-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.100-SHA256SUMS.txt
```

**M9-1_100.UPD · 9,536,700 B · SHA-256**

`e8a4c89637282d6bf75b5a6f4c0048753d1d72feb7cb93cf43a0113ff79130bf`

**Public key fingerprint · Ed25519 · SHA-256**

`51699cad8f68d42a6d76aebdda76ff8e98e972a5cee4cd6c17f8db1aa941943c`

Extract the package. In Start.html select the extracted M9-1_100.UPD. After it passes, copy only that firmware file to the root of the card alongside DCIM. Keep its name. Check the copy on the card and compare the public key fingerprint with an independent source. Stop if verification fails.

Keep the original filename. Keep ZIP files, extracted folders and additional updates off the card root.

### Update the camera

Eject safely. With the camera off, insert the card, secure the baseplate and switch on. Check for 1.100 and cancel any unexpected prompt. To confirm, press Right to select Yes and press SET. Never interrupt power, open the baseplate or remove the card during the update. Wait for explicit success, switch off as prompted and wait for the red light to go out. Remove the card and battery, wait 10 seconds, then refit only the battery. Restart and check Darkroom 9Lite V1.100 in MENU → System → Firmware.

### After restart

On the first switch from the full v3.31, Lite keeps the camera language and the manual lens entry and turns film simulation off. Select a film and white balance again if needed. Check the file format before shooting.

Set DNG + JPG. Take one frame with simulation off, then another at the same exposure with Kodak Gold 200. Compare the two JPGs and keep the DNGs for editing.

### Restore factory firmware

> **After an interrupted update the camera may no longer read firmware. A copy of the factory file cannot guarantee recovery.**

Before restoring the factory version, back up and turn film simulation off. In SET → More → Lens EXIF, disable writing, clear the brand, maximum aperture and all four code positions, set 50 mm and press SET. Switch to English and shut down normally. The original firmware cannot read the added lens record.

Remove the UPD before reusing the card. To restore, follow Leica’s instructions using a separate card with verified factory firmware 1.216. If the camera cannot start or recognise the file, stop and contact a service centre. Never rename a file to force installation.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## All manuals · 11

| Language | GitHub | Project site | Installation and use · PDF | Feature comparison · PDF |
| --- | --- | --- | --- | --- |
| English | [README](README.md) | [Project site](https://yifanzhang828.github.io/Darkroom-9Lite/) | [Installation and use](Manuals/English/Darkroom-9-Lite-V1.1-Installation-and-Use-en.pdf) | [Feature comparison](Manuals/English/Darkroom-9-Lite-V1.1-Feature-Comparison-en.pdf) |
| 简体中文 | [README](README.zh-CN.md) | [项目网站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-CN.html) | [安装与使用手册](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.1-Installation-and-Use-zh-CN.pdf) | [功能对照手册](Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.1-Feature-Comparison-zh-CN.pdf) |
| 繁體中文 | [README](Languages/README.zh-TW.md) | [專案網站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-TW.html) | [安裝與使用手冊](Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.1-Installation-and-Use-zh-TW.pdf) | [功能對照手冊](Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.1-Feature-Comparison-zh-TW.pdf) |
| 日本語 | [README](Languages/README.ja.md) | [プロジェクトサイト](https://yifanzhang828.github.io/Darkroom-9Lite/ja.html) | [インストールと使い方](Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.1-Installation-and-Use-ja.pdf) | [機能比較ガイド](Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.1-Feature-Comparison-ja.pdf) |
| Deutsch | [README](Languages/README.de.md) | [Projektseite](https://yifanzhang828.github.io/Darkroom-9Lite/de.html) | [Installation und Bedienung](Manuals/Deutsch/Darkroom-9-Lite-V1.1-Installation-and-Use-de.pdf) | [Funktionsvergleich](Manuals/Deutsch/Darkroom-9-Lite-V1.1-Feature-Comparison-de.pdf) |
| Français | [README](Languages/README.fr.md) | [Site du projet](https://yifanzhang828.github.io/Darkroom-9Lite/fr.html) | [Installation et utilisation](Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.1-Installation-and-Use-fr.pdf) | [Comparatif des fonctions](Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.1-Feature-Comparison-fr.pdf) |
| Italiano | [README](Languages/README.it.md) | [Sito del progetto](https://yifanzhang828.github.io/Darkroom-9Lite/it.html) | [Installazione e uso](Manuals/Italiano/Darkroom-9-Lite-V1.1-Installation-and-Use-it.pdf) | [Confronto delle funzioni](Manuals/Italiano/Darkroom-9-Lite-V1.1-Feature-Comparison-it.pdf) |
| Español | [README](Languages/README.es.md) | [Sitio del proyecto](https://yifanzhang828.github.io/Darkroom-9Lite/es.html) | [Instalación y uso](Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.1-Installation-and-Use-es.pdf) | [Comparativa de funciones](Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.1-Feature-Comparison-es.pdf) |
| Русский | [README](Languages/README.ru.md) | [Сайт проекта](https://yifanzhang828.github.io/Darkroom-9Lite/ru.html) | [Установка и работа](Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.1-Installation-and-Use-ru.pdf) | [Сравнение функций](Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.1-Feature-Comparison-ru.pdf) |
| 한국어 | [README](Languages/README.ko.md) | [프로젝트 사이트](https://yifanzhang828.github.io/Darkroom-9Lite/ko.html) | [설치 및 사용 설명서](Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.1-Installation-and-Use-ko.pdf) | [기능 비교 안내서](Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.1-Feature-Comparison-ko.pdf) |
| Português (Brasil) | [README](Languages/README.pt-BR.md) | [Site do projeto](https://yifanzhang828.github.io/Darkroom-9Lite/pt-BR.html) | [Instalação e uso](Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.1-Installation-and-Use-pt-BR.pdf) | [Comparação de recursos](Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.1-Feature-Comparison-pt-BR.pdf) |

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-Manuals.zip) · [Contents](Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.100/Darkroom-9-Lite-V1.100-SHA256SUMS.txt)

## Test coverage

M9 hardware test on V1.04 · V1.100 verified in simulation. The M9-P and M-E (Typ 220) use the same Leica 1.216 firmware. Separate V1.10 camera tests have yet to be reported for those two bodies.

The site and guide use simulator screens. The photo examples show processing on the same input. They do not establish how a sensor or a film stock will respond in the field.

[Test coverage](Firmware/VERIFICATION.md) · [Release notes](CHANGELOG.md)

## Feedback

For a camera report, include the body version, SD card, file format and the shortest sequence that reproduces the problem. Remove personal data from examples.

[Report a problem](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Acknowledgements

Thanks to ROIKIMI (LiJianle) for Pro Max v1.3, the foundation of Darkroom 9.

## Terms of use

Independent firmware by Y.Zhang, unaffiliated with Leica. Free for personal, non-commercial use.

[Terms of use](LICENSE) · [Acknowledgements](Legal/CREDITS.md)
