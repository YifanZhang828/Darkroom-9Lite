# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · **日本語** · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**ライカ M9、M9-P、M-E (Typ 220) 向け軽量ファームウェア**  
Y.Zhang · **Y.Zhang が Leica M9 の実機で動作確認済み**

Darkroom 9Lite は Darkroom 9 v3.31 をベースに機能を絞り込んだ軽量版です。使い慣れた M9 の操作感を保ちながら、日々の撮影をより快適にします。

グレーのメニューと赤い選択枠はそのままに、SET で撮影設定を変更し、INFO でレンズとカード残量を確認できます。JPEG では 6 種類のフィルム調を自由に切り替えられます。

**[プロジェクトサイト](https://yifanzhang828.github.io/Darkroom-9Lite/ja.html)** · [インストールと使い方 · PDF](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Installation-and-Use-ja.pdf) · [機能比較ガイド · PDF](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Feature-Comparison-ja.pdf) · [全言語のマニュアル · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ ダウンロード · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [リリースノート](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [オフライン検証](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/ja/set.png" alt="はじめに" width="256"> <img src="../docs/menu/ja/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/ja/home.png" alt="メニュー" width="256"></p>

シミュレーター画面 · 320 × 240 · 日本語

## V1.11 · 電源レバーで選ぶ3つのモード

S は Lite の SET、INFO とフィルム機能、C は 1.216 のメニューと画像処理を使い、再生もできます。セルフタイマーの位置は M9D です。自動再生はなく、PLAY で短い案内が出ます。

C と M9D ではフィルム、粒状感、WB シフト、DR 補正、クロップ、日付写し込み、レンズ EXIF のカスタム設定を無効にします。S に戻すと設定が復帰します。

MENU のドライブ設定で単写、2 秒、12 秒、連写を選びます。S では撮影設定から開きます。全モード共通で、コールド起動時は単写、長押しは最大8枚です。書き込みが終わってから切り替えてください。

**V1.110 · 暗部の質感を残し、中間調のコントラストを抑えました。ハイライトはより滑らかに、鮮やかな色は少し控えめに仕上げ、各フィルムの個性を残しました。 全6種類を調整し、HDF の演算量を削減しました。DNG の RAW 画素値と V1.10 の日付写し込みはそのままです。**

### 拡大再生でもフィルムの効果を維持

カード書き込み中に拡大したり表示位置を移動したりしても、その写真のフィルム効果が保たれます。JPG と DNG + JPG の全 6 種に対応します。細部がぼやける場合は、ランプが消えてから別の写真を表示し、元の写真に戻ってください。DNG 単独撮影時と効果がオフの場合の再生は従来どおりです。

Y.Zhang が Leica M9 の実機で動作確認済み. M9-P と M-E (Typ 220) は M9 と同じ純正ファームウェア 1.216 を使用します。この 2 機種での V1.11 の実機テストは個別に確認されていません。

## はじめに

### SET

SET で 9 項目を表示。左右で行内を循環し、上下で同じ列を移動します。ダイヤルは 1 マスずつ移動します。SET で確定、MENU で取消。露出補正は ±3 EV、1/3 EV 刻みです。

| ISO | 露出補正 | WB |
| --- | --- | --- |
| 彩度 | 明暗差 | シャープ |
| 記録形式 | 比率 | その他 |

中段の彩度・コントラスト・シャープネスは MENU → 画質・記録 と連動します。仕上がりを確認するには JPG か DNG + JPG を選びます。DNG の RAW 画素にはフィルム調は適用されません。

SET で編集します。彩度とコントラストはフィルム調をオフにしてから調整します。シャープネスはフィルム調の使用中も調整できます。

<p><img src="../docs/menu/ja/more.png" alt="その他" width="312"> <img src="../docs/menu/ja/locked.png" alt="JPEG調整" width="312"></p>

### INFO

INFO でシャッター速度、ISO、露出、焦点距離、残量を表示します。未取得の値は -- です。下を押し、左右で下段を移動します。MENU → 表示・再生 → INFO設定 で 3 枠を割り当てます。カードの警告後は保存ファイルを確認してください。

<p><img src="../docs/menu/ja/layout.png" alt="INFO × 3" width="312"></p>

> **書き込み警告**  
> 書き込みの警告が出たら、赤いランプが消えてからファイルを確認してください。JPG と DNG の一方だけが保存された可能性があります。書き込み中はカードやバッテリーを抜かないでください。

### MENU

MENU で 6 グループを表示し、SET または右で開き、MENU で 1 階層戻ります。「画質設定」で右を押すとフィルムを直接選べます。言語は「カメラ設定」にあります。

MENU → システム → ピクセルマッピング。赤枠はカーソル、白い点は現在の設定です。MENU で取り消して戻れます。カーソルを移動するだけでは検出は始まりません。センサー清掃は別の操作です。

<p><img src="../docs/menu/ja/notice-ready.png" alt="ピクセルマッピング" width="312"> <img src="../docs/menu/ja/version.png" alt="バージョン" width="312"></p>

## フィルム調

`SET → その他 → フィルム調`

SET → その他 → フィルム調 で 6 種類から選択。粒状感はフィルムに連動し、オフにすると追加されません。フィルム調では彩度・コントラスト・ダイナミックレンジ最適化は固定で、シャープネスは調整できます。お気に入りや撮影枚数、再生の制限はありません。

| フィルム調 | 粒状感 | 固定 WB | 撮影のヒント |
| --- | --- | --- | --- |
| Kodak Gold 200 | 中粒子 | D55 | 暖かい黄と赤が夕暮れの街に合います。看板の横にある壁の色を、フィルム調をオフにした写真と比べてください。 |
| Kodak Portra 400 | 中粒子 | D55 | 柔らかな色で、人物や穏やかな光に適しています。明るい文字から暗い壁へ移る階調に注目してください。 |
| CineStill 800T | 中粒子 | 3200 K | タングステン光向けです。夜の明るい看板の周囲に出る赤いハレーションに注目してください。固定 WB は 3200 K です。 |
| Fujifilm Velvia 50 | 微粒子 | D55 | 微粒子で彩度が高く、鮮やかな風景に適しています。赤や青のネオンの色が飽和しないように露出を確認してください。 |
| Kodak Tri-X 400 | 粗粒子 | D55 | 粒状感の強いモノクロです。光と影の境目にある壁や通行人の中間調をご覧ください。 |
| GR Hi-Contrast B&W | 粗粒子 | D55 | 深い黒と強い粒状感がシルエットに合います。デジタルカメラ由来のハイコントラストな表現で、EXIF 名は RICOH GR Moriyama です。 |

### 同じ場面で 6 種類を比較

香港の夜景を写したパブリックドメインのカラー写真を共通の入力とし、Lite のシミュレーターで ISO 640 の JPEG を生成しました。色とコントラストの違いをご覧ください。実機の粒状感やセンサーの反応は異なる場合があります。

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[拡大表示](https://yifanzhang828.github.io/Darkroom-9Lite/ja.html#film) · [オフ · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### ホワイトバランス

<p><img src="../docs/menu/ja/wb.png" alt="フィルム WB" width="312"> <img src="../docs/menu/ja/offset.png" alt="A1 G1" width="312"></p>

機体の WB がオートでフィルム調が有効なとき、SET の右上で 4 種類から選べます。F-AWB はフィルムの色調、AWB はカメラの自動補正、A-AWB は環境光の色を生かします。固定は 800T が 3200 K、残り 5 種類は D55。手動 WB とフラッシュが優先されます。

SET → その他 → WB微調整。左右は青 B とアンバー A、上下は緑 G とマゼンタ M。中央を 0 として各方向 9 段階です。SET で保存、MENU で取消。

中央からアンバー側へ 1 段、次にグリーン側へ 1 段移動します。保存後に「その他」で A1 G1 を確認します。

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### レンズEXIF

<p><img src="../docs/menu/ja/lens.png" alt="レンズEXIF" width="312"> <img src="../docs/menu/ja/paired.png" alt="DNG + JPG" width="312"></p>

SET → その他 → レンズEXIF。記録を有効にし、メーカー、焦点距離、開放 F 値、コードを選び、SET で保存します。カメラのレンズ認識を優先します。手入力は JPG と DNG のメタデータだけを補い、6 ビットコードは変更しません。

コードのないレンズを 1 本登録できます。認識可能なレンズに戻したら INFO で焦点距離を確認します。ソフトによっては Leica 独自の情報が優先されます。Camera Raw と Photoshop の表示は未検証です。

**Check-Photo.html**  
カメラで撮影した JPG または DNG、あるいは同じ撮影の両方を選びます。各ファイルの先頭 2 MiB だけを読みます。ライカ独自のコードを優先するソフトもあるため、標準の項目をカメラの設定と照合してください。

同じ模擬撮影で記録した JPG と DNG の標準レンズ情報です。開放 F 値はレンズの仕様を示します。撮影時の絞り値は判断できません。

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## エディションの選び方

純正に近い操作感で DNG を中心に撮影し、ときどき JPEG にフィルム調を加えるなら Lite がおすすめです。60 種類のフィルム、ロール撮影、HDR JPEG には通常版 v3.31 をお使いください。

| 項目 | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| フィルム調 | なし | 6 | 60 |
| ロール撮影 | なし | なし | 24 / 36 |
| お気に入り | なし | なし | 4 |
| HDR JPEG | なし | なし | あり |
| 粒状感 | なし | フィルム連動 | 手動 |
| フィルム WB | - | 4 | 4 |
| SET | 純正メニュー | グリッド 3 × 3 | グリッド 3 × 3 |
| INFO 下段 | 純正メニュー | カードを選択 × 3 | カードを選択 × 3 |
| レンズEXIF | カメラで検出 | カメラ優先 | 一時変更可 |
| DNG / JPG | あり | あり | あり |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [機能比較ガイド · PDF](../Manuals/%E6%97%A5%E6%9C%AC%E8%AA%9E/Darkroom-9-Lite-V1.11-Feature-Comparison-ja.pdf)

## 更新と復元

対象は Leica M9、M9-P、M-E (Typ 220) です。M-E (Typ 240)、M Monochrom、その他の機種には使用しないでください。更新によりデータが消失したり、起動できなくなる恐れがあります。検証で確認できるのはファイルの整合性のみです。

**バージョンと対象機種**  
純正は 1.216 です。Lite は独自の番号を使い、更新画面には 1.110 と表示されます。別の番号が出た場合や確認画面が出ない場合は中止してください。

通常版で撮影中の仮想フィルムは最後まで撮り、写真と設定をバックアップしてください。USB を外して満充電にし、検証済みの純正 1.216 を別に保管します。信頼できる SDHC カード（推奨 8～32 GB）を用意します。初期化するとデータはすべて消えます。

### オフライン検証

2 つの ZIP とチェックサム一覧を同じフォルダーに保存します。両方の ZIP を検証してから展開します。カメラに必要なのはファームウェア ZIP 内の UPD だけです。

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**公開鍵の指紋 · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

展開後に Start.html を開き、M9-1_110.UPD を選びます。検証に成功したら、名前を変えずにこのファイルだけをカード直下の DCIM と同じ階層にコピーして再検証します。公開鍵の指紋は別経路で確認してください。検証できなければ中止します。

元のファイル名を保持します。カードのルートには ZIP、展開したフォルダー、複数の更新ファイルを置かないでください。

### カメラの更新

カードを安全に取り出し、電源を切ったカメラに入れて底蓋を閉じ、電源を入れます。1.110 を確認し、表示が異なる場合は中止します。右で Yes を選び SET で確定します。更新中に電源を切ったり、底蓋を開けたり、カードを抜いたりしないでください。成功表示の後に電源を切り、赤色ランプが消えたらカードと電池を抜きます。10 秒待ち、電池だけを戻して起動します。MENU → システム → バージョン で Darkroom 9Lite V1.110 を確認します。

### 再起動後の確認

通常版 v3.31 から初めて移行すると、言語と手動登録したレンズは保持され、フィルム調はオフになります。必要に応じてフィルムとホワイトバランスを選び直し、撮影前に記録形式をご確認ください。

DNG + JPG を選び、フィルム調をオフにして撮影します。露出を変えずに Kodak Gold 200 でもう一枚撮ります。JPG 同士を比べ、DNG は現像用に残します。

### 純正に戻す

> **更新が中断すると、カメラがファームウェアを読み込めなくなる場合があります。純正ファイルを用意しても復旧が保証されるわけではありません。**

純正に戻す前にバックアップし、フィルム調を切ります。SET → その他 → レンズEXIF で記録をオフにし、メーカー、開放 F 値、コードの全 4 文字を消し、焦点距離を 50 mm に戻して SET で保存します。言語を English にして通常の手順で電源を切ります。純正では追加したレンズ記録を読めません。

カードを再使用する前に UPD を取り除きます。元に戻す場合は別のカードと検証済みの純正 1.216 を使い、ライカの手順に従います。起動できない場合やファイルが認識されない場合は作業を止め、修理窓口に相談してください。改名して更新を強行しないでください。

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## 全言語のマニュアル · 11

| 言語 | GitHub | プロジェクトサイト | インストールと使い方 · PDF | 機能比較ガイド · PDF |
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

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [目次](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## 検証範囲

Y.Zhang が Leica M9 の実機で動作確認済み. M9-P と M-E (Typ 220) は M9 と同じ純正ファームウェア 1.216 を使用します。この 2 機種での V1.11 の実機テストは個別に確認されていません。

サイトとガイドにはシミュレーター画面を掲載しています。作例は同じ入力に対する処理の違いを示します。実機のセンサーやフィルムの応答は実写での確認が必要です。

[検証範囲](../Firmware/VERIFICATION.md) · [リリースノート](../CHANGELOG.md)

## フィードバック

報告には本体のバージョン、SD カード、ファイル形式、再現に必要な最小限の手順を記入し、作例から個人情報を削除してください。

[問題を報告](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## 謝辞

Darkroom 9 の基礎となった Pro Max v1.3 の開発者 ROIKIMI（LiJianle）氏に感謝します。

## 利用条件

Y.Zhang が個人で開発した非公式ファームウェアです。Leica とは関係ありません。個人の非営利利用に限り無料です。

[利用条件](../LICENSE) · [謝辞](../Legal/CREDITS.md)
