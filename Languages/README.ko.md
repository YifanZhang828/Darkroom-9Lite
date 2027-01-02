# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · **한국어** · [Português (Brasil)](../Languages/README.pt-BR.md)

**라이카 M9, M9-P 및 M-E (Typ 220)용 경량 펌웨어**  
Y.Zhang · **Y.Zhang이 Leica M9 실기 테스트 완료**

Darkroom 9Lite는 Darkroom 9 v3.31의 기능을 간추린 경량 버전입니다. M9의 익숙한 조작감을 유지하면서 일상 촬영을 더 편하게 다듬었습니다.

기존의 회색 메뉴와 빨간 선택 테두리를 유지했습니다. SET으로 촬영 설정을 바꾸고 INFO로 렌즈와 남은 용량을 확인하세요. JPEG 촬영 시 여섯 가지 필름 효과를 자유롭게 선택할 수 있습니다.

**[프로젝트 사이트](https://yifanzhang828.github.io/Darkroom-9Lite/ko.html)** · [설치 및 사용 설명서 · PDF](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Installation-and-Use-ko.pdf) · [기능 비교 안내서 · PDF](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Feature-Comparison-ko.pdf) · [전체 설명서 · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ 펌웨어 다운로드 · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [출시 정보](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [오프라인 검증](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/ko/set.png" alt="시작하기" width="256"> <img src="../docs/menu/ko/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/ko/home.png" alt="메뉴" width="256"></p>

시뮬레이터 화면 · 320 × 240 · 한국어

## V1.11 · 전원 스위치로 고르는 세 가지 모드

S는 Lite의 SET, INFO와 필름 기능을 유지합니다. C는 1.216 메뉴와 화상 처리 및 재생을 사용합니다. 셀프타이머 위치는 M9D입니다. 자동 재생이 꺼지고 PLAY를 누르면 안내가 잠시 표시됩니다.

C와 M9D에서는 필름, 입자, WB 미세 조정, DR, 자르기, 날짜 인쇄와 사용자 렌즈 EXIF가 꺼집니다. S로 돌아가면 Lite 설정이 복원됩니다.

MENU에서 단사, 2초, 12초 또는 연사를 선택합니다. S에서는 촬영 설정을 먼저 엽니다. 세 모드가 설정을 공유합니다. 완전히 다시 켜면 단사로 시작합니다. 길게 누르면 최대 8장을 요청합니다. 기록을 마친 뒤 전환하세요.

**V1.110 · 어두운 부분의 질감을 살리고 중간 톤의 대비를 낮췄습니다. 밝은 부분이 부드럽게 이어지며 각 필름의 개성을 살리면서 강한 색을 조금 줄였습니다. 필름 6종을 모두 조정하고 HDF 연산량을 줄였습니다. DNG 원시 픽셀과 V1.10 날짜 인쇄 효과는 그대로입니다.**

### 확대 재생 중에도 필름 효과 유지

카드에 기록하는 동안 사진을 확대하거나 화면을 이동해도 해당 사진의 필름 효과가 유지됩니다. JPG와 DNG + JPG에서 여섯 가지 필름 모두 지원합니다. 미리보기가 흐리게 보이면 표시등이 꺼진 후 다른 사진으로 이동했다가 돌아와 세부를 확인하세요. DNG 단독 촬영과 필름 효과를 끈 사진의 재생 방식은 그대로입니다.

Y.Zhang이 Leica M9 실기 테스트 완료. M9-P와 M-E (Typ 220)는 M9와 같은 라이카 펌웨어 1.216을 사용합니다. 두 기종의 V1.11 실기 테스트 결과는 아직 별도로 보고되지 않았습니다.

## 시작하기

### SET

SET은 9개 항목을 표시합니다. 좌우는 같은 행에서 순환하며 상하는 같은 열로 이동합니다. 다이얼은 한 칸씩 움직입니다. SET으로 확인하고 MENU로 취소합니다. 노출 보정은 −3~+3 EV에서 1/3 EV 단위입니다.

| ISO | 노출 보정 | WB |
| --- | --- | --- |
| 채도 | 대비 | 선명도 |
| 파일 형식 | 비율 | 더보기 |

가운데 행의 채도, 대비, 선명도는 MENU → 화질 및 파일과 값을 공유합니다. 효과를 보려면 JPG 또는 DNG + JPG를 고르세요. DNG의 RAW 픽셀에 필름 효과가 적용되지 않습니다.

SET을 눌러 편집하세요. 채도와 대비를 조절하려면 필름 효과를 끄세요. 선명도는 필름 효과를 켜도 조절할 수 있습니다.

<p><img src="../docs/menu/ko/more.png" alt="더보기" width="312"> <img src="../docs/menu/ko/locked.png" alt="JPEG 조정" width="312"></p>

### INFO

INFO는 셔터 속도, ISO, 노출, 초점 거리, 남은 용량을 보여 줍니다. 값이 없으면 --로 표시합니다. 아래 키로 하단을 선택한 뒤 좌우로 이동합니다. MENU → 화면 및 재생 → INFO 배치에서 세 칸을 지정하세요. 카드 경고가 뜨면 저장된 파일을 확인하세요.

<p><img src="../docs/menu/ko/layout.png" alt="INFO × 3" width="312"></p>

> **카드 기록 경고**  
> 기록 경고가 나타나면 빨간 표시등이 꺼진 뒤 파일을 확인하세요. JPG와 DNG 중 하나만 저장되었을 수 있습니다. 기록 중에는 카드나 배터리를 빼지 마세요.

### MENU

MENU는 6개 그룹을 엽니다. SET 또는 오른쪽 키로 들어가고 MENU로 돌아갑니다. 이미지 스타일에서 오른쪽 키를 누르면 필름을 바로 고릅니다. 언어는 카메라에서 바꿉니다.

MENU → 시스템 → 픽셀 매핑. 빨간 테두리는 커서 위치를, 흰 점은 현재 설정을 나타냅니다. MENU를 누르면 취소하고 돌아갑니다. 커서를 이동하기만 하면 검사가 시작되지 않습니다. 센서 청소는 별도 기능입니다.

<p><img src="../docs/menu/ko/notice-ready.png" alt="픽셀 매핑" width="312"> <img src="../docs/menu/ko/version.png" alt="펌웨어" width="312"></p>

## 필름 시뮬레이션

`SET → 더보기 → 필름 시뮬레이션`

SET → 더보기 → 필름 시뮬레이션에서 6개 중 하나를 고릅니다. 입자는 필름에 맞춰 설정되며 필름을 끄면 사라집니다. 채도, 대비, 다이내믹 레인지 최적화는 필름이 결정합니다. 선명도는 조절할 수 있습니다. 즐겨찾기, 필름 장전, 재생 잠금이 없습니다.

| 필름 시뮬레이션 | 입자 | 고정 화이트 밸런스 | 촬영 팁 |
| --- | --- | --- | --- |
| Kodak Gold 200 | 중간 입자 | D55 | 따뜻한 노란색과 빨간색이 늦은 오후의 거리에 어울립니다. 간판 옆 벽의 색을 필름 효과를 끈 사진과 비교해 보세요. |
| Kodak Portra 400 | 중간 입자 | D55 | 부드러운 색감이 인물과 은은한 빛에 어울립니다. 밝은 글자에서 어두운 벽으로 이어지는 계조를 살펴보세요. |
| CineStill 800T | 중간 입자 | 3200 K | 텅스텐 조명에 맞춘 효과입니다. 밤에 밝은 간판 주변의 붉은 빛 번짐을 확인해 보세요. 고정 화이트 밸런스는 3200 K입니다. |
| Fujifilm Velvia 50 | 고운 입자 | D55 | 고운 입자와 높은 채도가 선명한 풍경에 어울립니다. 빨간색과 파란색 네온의 밝은 부분에서 색이 날아가지 않도록 주의하세요. |
| Kodak Tri-X 400 | 거친 입자 | D55 | 뚜렷한 입자의 흑백 효과입니다. 빛과 그림자가 만나는 벽과 행인의 중간톤을 살펴보세요. |
| GR Hi-Contrast B&W | 거친 입자 | D55 | 깊은 검은색과 강한 입자가 실루엣에 어울립니다. 디지털카메라에서 영감을 받은 고대비 효과로 EXIF에는 RICOH GR Moriyama로 기록됩니다. |

### 같은 장면에서 필름 6종 비교

공개된 홍콩 야경 사진 한 장을 사용해 Lite 시뮬레이터에서 ISO 640으로 JPEG를 만들었습니다. 상대적인 색조와 대비를 비교하세요. 실제 카메라의 입자와 센서 반응은 다를 수 있습니다.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[크게 보기](https://yifanzhang828.github.io/Darkroom-9Lite/ko.html#film) · [끔 · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### 화이트 밸런스

<p><img src="../docs/menu/ko/wb.png" alt="필름 WB" width="312"> <img src="../docs/menu/ko/offset.png" alt="A1 G1" width="312"></p>

필름을 선택하고 화이트 밸런스를 자동으로 두면 오른쪽 위에 4개 옵션이 나타납니다. F-AWB는 필름 색조를, AWB는 카메라 자동 보정을, A-AWB는 주변광 색을 살립니다. 고정값은 800T에서 3200 K이고 나머지 5개는 D55입니다. 수동 WB와 플래시가 우선합니다.

SET → 더보기 → WB 미세 조정. 좌우는 파랑 B와 호박색 A, 상하는 초록 G와 자홍 M입니다. 중앙 0에서 각 방향으로 9단계입니다. SET은 저장, MENU는 취소입니다.

중앙에서 주황색 A 쪽으로 한 칸, 녹색 G 쪽으로 한 칸 움직입니다. 저장 후 더보기에서 A1 G1을 확인합니다.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### 렌즈 EXIF

<p><img src="../docs/menu/ko/lens.png" alt="렌즈 EXIF" width="312"> <img src="../docs/menu/ko/paired.png" alt="DNG + JPG" width="312"></p>

SET → 더보기 → 렌즈 EXIF. 기록을 켜고 제조사, 초점 거리, 최대 조리개와 코드를 선택한 뒤 SET을 누릅니다. 카메라가 인식한 렌즈가 우선입니다. 수동 입력은 JPG와 DNG의 메타데이터만 보완하며 6비트 코딩을 바꾸지 않습니다.

코드가 없는 렌즈 한 개를 등록할 수 있습니다. 다시 인식되는 렌즈로 바꾸면 INFO에서 초점 거리를 확인하세요. 일부 프로그램은 Leica 전용 정보를 우선합니다. Camera Raw와 Photoshop 표시는 검증하지 않았습니다.

**Check-Photo.html**  
카메라의 원본 JPG, DNG 또는 같은 사진의 두 파일을 선택하세요. 파일마다 처음 2 MiB만 읽습니다. 일부 프로그램은 라이카 코드를 우선합니다. 표준 항목을 카메라 설정과 대조하세요.

한 번의 모의 촬영에서 나온 JPG 및 DNG의 표준 렌즈 정보입니다. 최대 개방 조리개는 렌즈 사양이며 실제 촬영 조리개를 알려 주지 않습니다.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## 버전 선택

익숙한 조작을 원하고 DNG를 주로 찍으면서 가끔 필름 느낌의 JPEG를 쓴다면 Lite가 적합합니다. 필름 60종, 롤 촬영이나 HDR JPEG가 필요하다면 일반판 v3.31을 선택하세요.

| 항목 | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| 필름 효과 | 없음 | 6 | 60 |
| 롤 촬영 | 없음 | 없음 | 24 / 36 |
| 즐겨찾기 | 없음 | 없음 | 4 |
| HDR JPEG | 없음 | 없음 | 있음 |
| 입자 | 없음 | 필름 연동 | 수동 |
| 필름 WB | - | 4 | 4 |
| SET | 기본 메뉴 | 격자 3 × 3 | 격자 3 × 3 |
| INFO 하단 | 기본 메뉴 | 카드 지정 × 3 | 카드 지정 × 3 |
| 렌즈 EXIF | 본체 인식 | 본체 우선 | 임시 변경 가능 |
| DNG / JPG | 있음 | 있음 | 있음 |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [기능 비교 안내서 · PDF](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Feature-Comparison-ko.pdf)

## 설치 및 복원

Leica M9, M9-P, M-E (Typ 220)용입니다. M-E (Typ 240), M Monochrom 및 다른 기종에는 설치하지 마세요. 업데이트 중 데이터 손실이나 부팅 오류가 발생할 수 있습니다. 검증은 파일 무결성만 확인합니다.

**버전과 카메라**  
기본 펌웨어는 1.216입니다. Lite는 자체 버전 번호를 사용하며 업데이트 화면에 1.110이 표시됩니다. 다른 번호가 보이거나 확인 화면이 나오지 않으면 중단하세요.

일반판에서 사용 중인 가상 필름을 끝까지 촬영하세요. 사진과 설정을 백업하고 USB를 분리한 뒤 배터리를 완전히 충전하세요. 검증한 정품 1.216 펌웨어를 별도로 보관하세요. 신뢰할 수 있는 SDHC 카드(권장 8~32 GB)를 준비하세요. 포맷하면 모든 데이터가 삭제됩니다.

### 오프라인 검증

두 ZIP과 체크섬 파일을 같은 폴더에 저장합니다. 압축을 풀기 전에 두 ZIP을 모두 검증합니다. 카메라에는 펌웨어 ZIP에 들어 있는 UPD만 필요합니다.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**공개 키 지문 · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

압축을 풀고 Start.html에서 M9-1_110.UPD를 선택하세요. 검증에 성공하면 이름을 바꾸지 말고 이 파일만 카드의 최상위 폴더에 DCIM과 나란히 복사하세요. 카드의 파일도 검증하고 공개 키 지문은 별도 경로로 대조하세요. 검증에 실패하면 중단하세요.

원래 파일 이름을 유지하세요. 카드 최상위 폴더에는 ZIP, 압축을 푼 폴더나 여러 업데이트 파일을 두지 마세요.

### 카메라 업데이트

카드를 안전하게 꺼내 전원을 끈 카메라에 넣고 밑판을 닫은 후 켜세요. 1.110을 확인하고 이상하면 취소하세요. 오른쪽 키로 Yes를 선택하고 SET을 누르세요. 업데이트 중 전원을 끄거나 밑판을 열거나 카드를 빼지 마세요. 성공 안내가 뜨면 전원을 끄고 빨간 불이 꺼진 뒤 카드와 배터리를 빼세요. 10초 후 배터리만 넣고 켜세요. MENU → 시스템 → 펌웨어에서 Darkroom 9Lite V1.110를 확인하세요.

### 재시작 후 확인

일반판 v3.31에서 처음 전환하면 카메라 언어와 수동 등록 렌즈는 유지되고 필름 효과는 꺼집니다. 필요하면 필름과 화이트 밸런스를 다시 선택하세요. 촬영 전에 파일 형식을 확인하세요.

DNG + JPG를 선택하세요. 필름 효과를 끄고 한 장 찍은 다음 같은 노출로 Kodak Gold 200을 선택해 한 장 더 찍으세요. JPG 두 장을 비교하고 DNG는 보정용으로 보관하세요.

### 기본 펌웨어로 복원

> **업데이트가 중단되면 카메라가 펌웨어를 읽지 못할 수 있습니다. 기본 파일이 있어도 복구를 보장할 수 없습니다.**

정품으로 복원하기 전 백업하고 필름 효과를 끄세요. SET → 더보기 → 렌즈 EXIF에서 기록을 끄고 제조사, 최대 조리개, 코드 네 자리를 비운 후 50 mm로 설정하고 SET을 누르세요. 언어를 English로 바꾸고 정상적으로 끄세요. 정품은 추가 렌즈 기록을 읽지 못합니다.

카드를 다시 쓰기 전에 UPD 파일을 옮기세요. 복원할 때는 다른 카드에 검증한 정품 1.216을 넣고 라이카의 절차를 따르세요. 부팅되지 않거나 파일을 인식하지 못하면 중단하고 서비스 센터에 문의하세요. 이름을 바꿔 강제로 설치하지 마세요.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## 전체 설명서 · 11

| 언어 | GitHub | 프로젝트 사이트 | 설치 및 사용 설명서 · PDF | 기능 비교 안내서 · PDF |
| --- | --- | --- | --- | --- |
| English | [README](../README.md) | [Project site](https://yifanzhang828.github.io/Darkroom-9Lite/) | [Installation and use](../Manuals/English/Darkroom-9-Lite-V1.11-Installation-and-Use-en.pdf) | [Feature comparison](../Manuals/English/Darkroom-9-Lite-V1.11-Feature-Comparison-en.pdf) |
| 简体中文 | [README](../README.zh-CN.md) | [项目网站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-CN.html) | [安装与使用手册](../Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-CN.pdf) | [功能对照手册](../Manuals/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-CN.pdf) |
| 繁體中文 | [README](../Languages/README.zh-TW.md) | [專案網站](https://yifanzhang828.github.io/Darkroom-9Lite/zh-TW.html) | [安裝與使用手冊](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Installation-and-Use-zh-TW.pdf) | [功能對照手冊](../Manuals/%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87/Darkroom-9-Lite-V1.11-Feature-Comparison-zh-TW.pdf) |
| 日本語 | [README](../Languages/README.ja.md) | [プロジェクトサイト](https://yifanzhang828.github.io/Darkroom-9Lite/ja.html) | [インストールと使い方](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Installation-and-Use-ja.pdf) | [機能比較ガイド](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Feature-Comparison-ja.pdf) |
| Deutsch | [README](../Languages/README.de.md) | [Projektseite](https://yifanzhang828.github.io/Darkroom-9Lite/de.html) | [Installation und Bedienung](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Installation-and-Use-de.pdf) | [Funktionsvergleich](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Feature-Comparison-de.pdf) |
| Français | [README](../Languages/README.fr.md) | [Site du projet](https://yifanzhang828.github.io/Darkroom-9Lite/fr.html) | [Installation et utilisation](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Installation-and-Use-fr.pdf) | [Comparatif des fonctions](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Feature-Comparison-fr.pdf) |
| Italiano | [README](../Languages/README.it.md) | [Sito del progetto](https://yifanzhang828.github.io/Darkroom-9Lite/it.html) | [Installazione e uso](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Installation-and-Use-it.pdf) | [Confronto delle funzioni](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Feature-Comparison-it.pdf) |
| Español | [README](../Languages/README.es.md) | [Sitio del proyecto](https://yifanzhang828.github.io/Darkroom-9Lite/es.html) | [Instalación y uso](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Installation-and-Use-es.pdf) | [Comparativa de funciones](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Feature-Comparison-es.pdf) |
| Русский | [README](../Languages/README.ru.md) | [Сайт проекта](https://yifanzhang828.github.io/Darkroom-9Lite/ru.html) | [Установка и работа](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Installation-and-Use-ru.pdf) | [Сравнение функций](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Feature-Comparison-ru.pdf) |
| 한국어 | [README](../Languages/README.ko.md) | [프로젝트 사이트](https://yifanzhang828.github.io/Darkroom-9Lite/ko.html) | [설치 및 사용 설명서](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Installation-and-Use-ko.pdf) | [기능 비교 안내서](../Manuals/%ED%95%9C%EA%B5%AD%EC%96%B4/Darkroom-9-Lite-V1.11-Feature-Comparison-ko.pdf) |
| Português (Brasil) | [README](../Languages/README.pt-BR.md) | [Site do projeto](https://yifanzhang828.github.io/Darkroom-9Lite/pt-BR.html) | [Instalação e uso](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Installation-and-Use-pt-BR.pdf) | [Comparação de recursos](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Feature-Comparison-pt-BR.pdf) |

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [목차](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## 검증 범위

Y.Zhang이 Leica M9 실기 테스트 완료. M9-P와 M-E (Typ 220)는 M9와 같은 라이카 펌웨어 1.216을 사용합니다. 두 기종의 V1.11 실기 테스트 결과는 아직 별도로 보고되지 않았습니다.

웹사이트와 설명서에는 시뮬레이터 화면이 실려 있습니다. 예시는 같은 입력의 처리 차이를 보여 줍니다. 센서와 필름의 반응은 실제 촬영으로 확인해야 합니다.

[검증 범위](../Firmware/VERIFICATION.md) · [출시 정보](../CHANGELOG.md)

## 의견 보내기

문제를 신고할 때는 본체 버전, SD 카드 종류, 파일 형식 및 문제를 재현하는 최소 단계를 적어 주세요. 예제에 포함된 개인 정보는 지워 주세요.

[문제 신고](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## 감사의 글

Darkroom 9의 기반인 Pro Max v1.3을 개발한 ROIKIMI(LiJianle) 님께 감사드립니다.

## 이용 약관

Y.Zhang이 개발한 독립 펌웨어로 Leica와 관련이 없습니다. 개인의 비상업적 용도로만 무료입니다.

[이용 약관](../LICENSE) · [감사의 글](../Legal/CREDITS.md)
