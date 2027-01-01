# Credits

**Darkroom 9Lite V1.01 by Y.Zhang** · Leica M9 / M9-P / M-E (Typ 220) · [Terms of use](../LICENSE)

Darkroom 9Lite is a streamlined edition of Darkroom 9 v3.31. It keeps the M9’s familiar controls and makes everyday shooting easier.

Darkroom 9Lite 在 Darkroom 9 v3.31 的基础上精简而来。它延续了徕卡 M9 熟悉的操作方式，把改进集中在日常拍摄上。

Thanks to ROIKIMI (LiJianle) for **Pro Max v1.3**, the foundation of Darkroom 9.

感谢 ROIKIMI（LiJianle）开发的 **Pro Max v1.3**，为 Darkroom 9 奠定了基础。

Parts of the build tools, simulator and camera modifications are © 2026 ROIKIMI and retain their [MIT license](Third-Party-Licenses/LICENSE-M9.txt). This applies to the original files and the corresponding parts of mixed files. The reference revision is 4c8c9981db8438f02c850ddb28286f6564b707b6.

The lens identification table was cross-checked with the camera and adapted from the MIT-licensed leica-m9 lens work (RyanYuFish and ROIKIMI). The two image writers use a shared Darkroom 9 directory extension.

The playback fix for pending JPEGs was adapted from Darkroom 9 v3.32. The Lite branch remains based on Darkroom 9 v3.31.

## Film references

- [Jan Lohse’s spectral_film_lut](https://github.com/JanLohse/spectral_film_lut) 0.20.1 informed the spectral and density models. [MIT notice](Third-Party-Licenses/LICENSE-spectral_film_lut.txt).
- [RapidRAW Monochrome Film Simulations Contributors](https://github.com/kskvarci/rapidraw-mono-film-sims) provided monochrome curve data. A subset is recorded in `silver.json`. [MIT notice](Third-Party-Licenses/LICENSE-RapidRAW-data.txt).
- [The Big Film Database](https://github.com/dxdatabase/Open-source-film-database), © 2018 Dxdatabase, supplied DX specifications. The full edition’s selected and aggregated frame counts in `box-check.json` remain under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode).
- [spektrafilm](https://github.com/andreavolpato/spektrafilm), © 2026 Andrea Volpato, supplied an independent comparison. The derived statistics in `profile-audit.json` remain under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode). Its source curves were used for comparison only.
- Kodak, Fujifilm, HARMAN / ILFORD, Agfa and CineStill published reference sheets and specifications.
- [Colour](https://www.colour-science.org/), RAW to ACES reflectance spectra, CIE colors and measurements from Munsell and IES TM-30 in [LuxPy](https://github.com/ksmet1977/luxpy) helped with modeling and checks. These libraries and source datasets must be obtained separately.

## Camera and illustrations

Leica Camera AG retains its rights in the original firmware, fonts and other camera resources. Product and film names identify the equipment and references. This is an independent project. The menu images show the 320 × 240 LCD of the simulated camera. No private photographs are included.

The two manual covers and the seven scene comparisons use the same photograph, [Hong Kong night street 2](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg) by Wilfredo Rodríguez (Wilfredor), made available under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The Lite simulator encodes a prepared colour input from that scene as JPEG. These are comparisons of processing on a common input. They are not camera exposures made with this firmware. The charts and single-lamp scenes in the regression tests are generated fixtures.

The guides use Liberation Sans, DejaVu Sans Mono and Noto Sans CJK. Korean camera glyphs derive from Noto Sans CJK KR. See the [font licences](Third-Party-Licenses/LICENSE-Guide-Fonts.txt).

Darkroom 9Lite is free for personal, non-commercial use. See the [terms](TERMS.md) and [third-party licences](Third-Party-Licenses/). Third-party permissions apply to the parts they cover.
