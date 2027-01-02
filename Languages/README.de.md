# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · **Deutsch** · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**Schlanke Firmware für Leica M9, M9-P und M-E (Typ 220)**  
Y.Zhang · **Von Y.Zhang an einer Leica M9 getestet**

Darkroom 9Lite ist eine schlankere Fassung von Darkroom 9 v3.31. Sie erleichtert den fotografischen Alltag und bewahrt die vertraute Bedienung der M9.

Die grauen Menüs und der rote Auswahlrahmen bleiben vertraut. Mit SET ändern Sie Aufnahmeparameter, mit INFO prüfen Sie Objektiv und Speicherplatz. Für JPEG stehen sechs Filmsimulationen zur Auswahl.

**[Projektseite](https://yifanzhang828.github.io/Darkroom-9Lite/de.html)** · [Installation und Bedienung · PDF](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Installation-and-Use-de.pdf) · [Funktionsvergleich · PDF](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Feature-Comparison-de.pdf) · [Alle Handbücher · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ Firmware laden · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [Versionshinweise](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [Offline-Prüfung](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/de/set.png" alt="Schnelleinstieg" width="256"> <img src="../docs/menu/de/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/de/home.png" alt="Menü" width="256"></p>

Simulatorbilder · 320 × 240 · Deutsch

## V1.11 · Drei Modi am Hauptschalter

S bietet SET, INFO und Filmsimulationen von Lite. C nutzt Menüs und Bildverarbeitung von 1.216 mit Wiedergabe. Das Selbstauslösersymbol wählt M9D ohne automatische Wiedergabe. PLAY zeigt kurz einen Hinweis.

C und M9D deaktivieren Film, Korn, Weißabgleichsverschiebung, DR, Beschnitt, Datumsaufdruck und eigene Objektivdaten. S stellt die Lite-Einstellungen wieder her.

Unter MENU die Aufnahmeart wählen, bei S zuerst die Aufnahmeeinstellungen öffnen. Einzelbild, 2 s, 12 s oder Serie gelten für alle Modi. Nach Kaltstart gilt Einzelbild. Gedrückt halten fordert bis zu acht Bilder an. Vor dem Wechsel Schreibende abwarten.

**V1.110 · Mehr Zeichnung in den Schatten, weniger Kontrast in den Mitteltönen und weichere Übergänge in den Lichtern. Kräftige Farben sind etwas dezenter. Jeder Film behält seinen Charakter. Alle sechs Filme wurden neu abgestimmt. HDF benötigt weniger Rechenschritte. DNG-Rohdaten und Datumsaufdruck aus V1.10 bleiben unverändert.**

### Filmlook auch bei vergrößerter Wiedergabe

Beim Zoomen und Verschieben bleibt der Filmlook des Bildes auch während des Speicherns erhalten. Das gilt für alle sechs Looks in JPG und DNG + JPG. Die Vorschau kann unscharf wirken. Für feine Details warten Sie, bis die Kartenleuchte erlischt, wechseln Sie dann zum nächsten Bild und wieder zurück. Bei reinem DNG oder deaktivierter Simulation bleibt die Wiedergabe unverändert.

Von Y.Zhang an einer Leica M9 getestet. M9-P und M-E (Typ 220) verwenden dieselbe Leica-Firmware 1.216. Für diese beiden Modelle liegen keine separaten Praxistests mit V1.11 vor.

## Schnelleinstieg

### SET

SET öffnet neun Felder. Links und Rechts wechseln zyklisch in der Zeile, Oben und Unten bleiben in der Spalte. Das Rad springt zum nächsten Feld. SET bestätigt, MENU verwirft. Belichtungskorrektur von −3 bis +3 EV in Drittelstufen.

| ISO | Belichtung | WB |
| --- | --- | --- |
| Sättigung | Kontrast | Schärfe |
| Dateityp | Format | Mehr |

Die mittlere Zeile enthält Sättigung, Kontrast und Schärfe. Die Werte entsprechen MENU → Bild und Datei. Für sichtbare Effekte JPG oder DNG + JPG wählen. Die Rohpixel im DNG bleiben ohne Filmlook.

Mit SET bearbeiten. Für Sättigung und Kontrast zuerst die Filmsimulation ausschalten. Die Schärfe bleibt auch mit Film einstellbar.

<p><img src="../docs/menu/de/more.png" alt="Mehr" width="312"> <img src="../docs/menu/de/locked.png" alt="JPEG-Einstellungen" width="312"></p>

### INFO

INFO zeigt Verschlusszeit, ISO, Belichtung, Brennweite und Kapazität. -- bedeutet kein Messwert. Mit Unten die untere Zeile aktivieren, mit Links und Rechts wechseln. Die drei Felder unter MENU → Anzeige und Wiedergabe → INFO-Anzeige belegen. Nach einer Kartenwarnung die gespeicherten Dateien prüfen.

<p><img src="../docs/menu/de/layout.png" alt="INFO × 3" width="312"></p>

> **Kartenwarnung**  
> Bei einer Schreibwarnung warten, bis die rote Leuchte erlischt. Dann beide Dateien prüfen. Eventuell wurde nur das DNG oder das JPG gespeichert. Beim Schreiben Akku und Karte nicht entfernen.

### MENU

MENU zeigt sechs Gruppen. SET oder Rechts öffnet eine Gruppe, MENU führt zurück. Rechts auf Bildstil öffnet direkt die Filmauswahl. Die Sprache steht unter Kamera.

MENU → System → Pixelkorrektur. Der rote Rahmen markiert den Cursor, der weiße Punkt die aktive Einstellung. Mit MENU brechen Sie ab. Das Verschieben des Cursors startet die Suche noch nicht. Die Sensorreinigung ist eine eigene Funktion.

<p><img src="../docs/menu/de/notice-ready.png" alt="Pixelkorrektur" width="312"> <img src="../docs/menu/de/version.png" alt="Firmware" width="312"></p>

## Filmsimulation

`SET → Mehr → Filmsimulation`

SET → Mehr → Filmsimulation bietet sechs Filme. Das Korn richtet sich nach dem Film und entfällt bei ausgeschalteter Simulation. Der Film gibt Sättigung, Kontrast und Dynamikoptimierung vor. Schärfe bleibt einstellbar. Es gibt keine Favoriten, Filmrollenpflicht oder Wiedergabesperre.

| Filmsimulation | Korn | Fester Weißabgleich | Aufnahmetipps |
| --- | --- | --- | --- |
| Kodak Gold 200 | Mittleres Korn | D55 | Warme Gelb- und Rottöne für Straßen am späten Nachmittag. Vergleichen Sie die Wände neben den Schildern mit der Aufnahme ohne Simulation. |
| Kodak Portra 400 | Mittleres Korn | D55 | Sanftere Farben für Porträts und weiches Licht. Achten Sie auf den Übergang von der hellen Schrift zur dunklen Wand. |
| CineStill 800T | Mittleres Korn | 3200 K | Auf Kunstlicht abgestimmt. Achten Sie nachts auf rote Lichthöfe um helle Schilder. Der feste Weißabgleich beträgt 3200 K. |
| Fujifilm Velvia 50 | Feines Korn | D55 | Feines Korn und kräftige Farben für Landschaften. Achten Sie auf rote und blaue Leuchtschriften und vermeiden Sie ausgefressene Farben. |
| Kodak Tri-X 400 | Grobes Korn | D55 | Schwarzweiß mit deutlichem Korn. Beachten Sie die Mitteltöne auf den Wänden und bei den Menschen zwischen Licht und Schatten. |
| GR Hi-Contrast B&W | Grobes Korn | D55 | Tiefe Schwarztöne und kräftiges Korn für Silhouetten. Dieser kontrastreiche Digitalstil heißt in den EXIF-Daten RICOH GR Moriyama. |

### Ein Motiv, sechs Filme

Der Lite-Simulator hat dieselbe Straßenszene aus Hongkong bei ISO 640 als JPEG ausgegeben. Die Vorlage ist ein öffentliches Farbfoto. Vergleichen Sie Farbton und Kontrast. Korn und Sensorverhalten der Kamera können abweichen.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[Großansicht](https://yifanzhang828.github.io/Darkroom-9Lite/de.html#film) · [Aus · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### Weißabgleich

<p><img src="../docs/menu/de/wb.png" alt="Film-WB" width="312"> <img src="../docs/menu/de/offset.png" alt="A1 G1" width="312"></p>

Bei aktivem Film und automatischem Weißabgleich oben rechts wählen. F-AWB erhält den Filmton, AWB verwendet die Kameraautomatik, A-AWB die Umgebungsfarbe. Die feste Einstellung nutzt 3200 K für 800T und D55 für die fünf anderen Filme. Manueller Weißabgleich und Blitz haben Vorrang.

SET → Mehr → WB-Korrektur. Links und Rechts regeln Blau B und Bernstein A, Oben und Unten Grün G und Magenta M. Je Richtung neun Schritte ab Null. SET speichert, MENU verwirft.

Gehen Sie von der Mitte einen Schritt zu Amber und einen zu Grün. Speichern Sie und prüfen Sie unter Mehr den Wert A1 G1.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### Objektiv-EXIF

<p><img src="../docs/menu/de/lens.png" alt="Objektiv-EXIF" width="312"> <img src="../docs/menu/de/paired.png" alt="DNG + JPG" width="312"></p>

SET → Mehr → Objektiv-EXIF. Schreiben aktivieren, Marke, Brennweite, Lichtstärke und Code wählen und mit SET speichern. Die Kameraerkennung hat Vorrang. Manuelle Angaben ergänzen nur die Metadaten von JPG und DNG. Die 6-Bit-Codierung bleibt erhalten.

Ein Objektiv ohne Codierung lässt sich eintragen. Nach dem Wechsel zu einem erkannten Objektiv die Brennweite in INFO prüfen. Programme können Leica-Herstellerdaten bevorzugen. Die Anzeige in Camera Raw und Photoshop wurde nicht geprüft.

**Check-Photo.html**  
Ein originales JPG oder DNG oder beide Dateien einer Aufnahme wählen. Nur die ersten 2 MiB werden gelesen. Manche Programme bevorzugen Leica-Codes. Die Standardfelder mit der Kamera abgleichen.

Diese Standardfelder stammen aus einem JPG und einem DNG derselben simulierten Aufnahme. Die größte Blende ist eine Objektivangabe. Die Aufnahmeblende lässt sich daraus nicht ablesen.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Version auswählen

Lite eignet sich für vertraute Bedienung, häufige DNG-Aufnahmen und gelegentliche Film-JPEGs. Die Vollversion v3.31 bietet 60 Filme, ganze Filmrollen und HDR-JPEG.

| Funktion | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Filmprofile | Nein | 6 | 60 |
| Filmrollen | Nein | Nein | 24 / 36 |
| Favoriten | Nein | Nein | 4 |
| HDR JPEG | Nein | Nein | Ja |
| Korn | Nein | Filmvorgabe | Manuell |
| Film-WB | - | 4 | 4 |
| SET | Originalmenü | Raster 3 × 3 | Raster 3 × 3 |
| INFO-Fußzeile | Originalmenü | Eigene Felder × 3 | Eigene Felder × 3 |
| Objektiv-EXIF | Kameraerkennung | Kamera zuerst | Temporäre Vorgabe |
| DNG / JPG | Ja | Ja | Ja |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Funktionsvergleich · PDF](../Manuals/Deutsch/Darkroom-9-Lite-V1.11-Feature-Comparison-de.pdf)

## Installation und Rückkehr

Für Leica M9, M9-P und M-E (Typ 220). Nicht auf M-E (Typ 240), M Monochrom oder anderen Modellen installieren. Beim Update können Daten verloren gehen oder die Kamera kann ausfallen. Die Prüfung bestätigt nur die Dateiintegrität.

**Version und Kamera**  
Die Originalversion trägt die Nummer 1.216. Lite zählt eigenständig, das Update zeigt 1.110 an. Bei einer anderen Nummer oder fehlender Bestätigung abbrechen.

Einen laufenden virtuellen Film der Vollversion abschließen. Fotos und Einstellungen sichern, USB trennen und Akku vollständig laden. Die geprüfte Originalversion 1.216 separat aufbewahren. Eine zuverlässige SDHC-Karte verwenden, möglichst 8-32 GB. Formatieren löscht alle Daten auf der Karte.

### Offline-Prüfung

Speichern Sie beide ZIP-Dateien und die Prüfsummen im selben Ordner. Prüfen Sie beide Archive vor dem Entpacken. Die Kamera benötigt nur die UPD-Datei aus dem Firmware-Archiv.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**Fingerabdruck des öffentlichen Schlüssels · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

Archiv entpacken und in Start.html die entpackte M9-1_110.UPD prüfen. Danach nur diese Datei unverändert ins Stammverzeichnis der Karte neben DCIM kopieren. Die Kopie prüfen und den Fingerabdruck des öffentlichen Schlüssels unabhängig abgleichen. Bei Fehlern abbrechen.

Behalten Sie den Dateinamen bei. Legen Sie keine ZIP-Dateien, entpackten Ordner oder weiteren Updates im Stammverzeichnis der Karte ab.

### Kamera aktualisieren

Karte sicher auswerfen, bei ausgeschalteter Kamera einlegen, Bodenplatte schließen und einschalten. 1.110 prüfen, bei Abweichung abbrechen. Mit Rechts Yes wählen und SET drücken. Bis zum Erfolg weder Stromzufuhr unterbrechen noch Bodenplatte öffnen oder Karte entnehmen. Nach Erfolg wie angezeigt ausschalten, das Erlöschen der roten LED abwarten und Karte und Akku entnehmen. Nach 10 Sekunden nur den Akku einsetzen. Neu starten und Darkroom 9Lite V1.110 unter MENU → System → Firmware prüfen.

### Nach dem Neustart

Beim ersten Wechsel von der Vollversion v3.31 bleiben Sprache und manueller Objektiveintrag erhalten. Die Filmsimulation wird ausgeschaltet. Film und Weißabgleich bei Bedarf neu wählen. Vor der ersten Aufnahme das Dateiformat prüfen.

DNG + JPG wählen. Erst ohne Filmsimulation fotografieren, dann bei gleicher Belichtung mit Kodak Gold 200. Vergleichen Sie die JPGs und behalten Sie die DNGs zur Bearbeitung.

### Original wiederherstellen

> **Nach einem Abbruch kann die Kamera eventuell keine Firmware mehr lesen. Auch die Originaldatei garantiert keine Wiederherstellung.**

Vor der Rückkehr zur Originalversion sichern und Filmsimulation ausschalten. Unter SET → Mehr → Objektiv-EXIF das Schreiben deaktivieren, Marke, Lichtstärke und vier Codefelder leeren, 50 mm einstellen und mit SET speichern. Auf English wechseln und normal ausschalten. Die Originalversion kann den zusätzlichen Objektiveintrag nicht lesen.

Die UPD vor dem nächsten Gebrauch von der Karte entfernen. Zur Rückkehr die geprüfte Originalversion 1.216 auf einer anderen Karte nach Leica-Anleitung verwenden. Bei Startproblemen oder nicht erkannter Datei abbrechen und den Service kontaktieren. Die Datei niemals zum Erzwingen der Installation umbenennen.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## Alle Handbücher · 11

| Sprache | GitHub | Projektseite | Installation und Bedienung · PDF | Funktionsvergleich · PDF |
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

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Inhalt](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## Prüfumfang

Von Y.Zhang an einer Leica M9 getestet. M9-P und M-E (Typ 220) verwenden dieselbe Leica-Firmware 1.216. Für diese beiden Modelle liegen keine separaten Praxistests mit V1.11 vor.

Website und Handbuch zeigen Simulatorbilder. Die Beispiele zeigen die Verarbeitung derselben Eingabe. Die Reaktion von Sensor und Film muss an echten Aufnahmen geprüft werden.

[Prüfumfang](../Firmware/VERIFICATION.md) · [Versionshinweise](../CHANGELOG.md)

## Rückmeldung

Nennen Sie bei Problemen die Kameraversion, die SD-Karte, das Dateiformat und die kürzeste Folge von Schritten zur Reproduktion. Entfernen Sie persönliche Daten aus Beispielen.

[Problem melden](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Danksagung

Vielen Dank an ROIKIMI (LiJianle) für Pro Max v1.3, die Grundlage von Darkroom 9.

## Nutzungsbedingungen

Unabhängige Firmware von Y.Zhang ohne Verbindung zu Leica. Kostenlos für den persönlichen, nicht kommerziellen Gebrauch.

[Nutzungsbedingungen](../LICENSE) · [Danksagung](../Legal/CREDITS.md)
