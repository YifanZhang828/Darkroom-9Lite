# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · **Italiano** · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**Firmware leggero per Leica M9, M9-P e M-E (Typ 220)**  
Y.Zhang · **Provato su una Leica M9 da Y.Zhang**

Darkroom 9Lite è una versione snellita di Darkroom 9 v3.31. Semplifica le riprese quotidiane e conserva i comandi familiari della M9.

Ritrovi i menu grigi e il riquadro rosso della M9. Con SET regoli lo scatto, con INFO controlli l’obiettivo e lo spazio libero. Per i JPEG puoi scegliere fra sei pellicole.

**[Sito del progetto](https://yifanzhang828.github.io/Darkroom-9Lite/it.html)** · [Installazione e uso · PDF](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Installation-and-Use-it.pdf) · [Confronto delle funzioni · PDF](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Feature-Comparison-it.pdf) · [Tutti i manuali · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ Scarica il firmware · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [Note di rilascio](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [Verifica offline](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/it/set.png" alt="Primi passi" width="256"> <img src="../docs/menu/it/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/it/home.png" alt="Menu" width="256"></p>

Schermate simulate · 320 × 240 · Italiano

## V1.11 · Tre modalità sul selettore

S mantiene SET, INFO e le pellicole Lite. C usa menu e resa della 1.216 con riproduzione. Il simbolo dell’autoscatto seleziona M9D senza anteprima automatica. PLAY mostra un breve avviso.

C e M9D sospendono pellicola, grana, correzione del bianco, DR, ritaglio, data ed EXIF personalizzati dell’obiettivo. S ripristina le impostazioni Lite.

In MENU scegli scatto singolo, 2 s, 12 s o raffica. In S apri prima le impostazioni di scatto. La scelta è comune ai tre modi. Avvio a freddo in singolo. Tieni premuto per richiedere fino a otto foto. Attendi la fine della scrittura prima di cambiare.

**V1.110 · Più dettagli nelle ombre, meno contrasto nei mezzitoni e passaggi più graduali nelle alte luci. I colori vivaci sono più tenui e ogni pellicola conserva il suo carattere. Riviste tutte e sei le pellicole. HDF richiede meno calcoli. I dati grezzi DNG e la data impressa della V1.10 restano invariati.**

### L’effetto pellicola resta visibile con lo zoom

Durante il salvataggio, l’effetto della foto resta visibile anche ingrandendo o spostando l’immagine. Vale per tutte e sei le pellicole in JPG e DNG + JPG. Se l’anteprima è poco nitida, attendi che la spia si spenga, passa a un’altra foto e torna alla prima. La riproduzione non cambia in solo DNG o con la simulazione disattivata.

Provato su una Leica M9 da Y.Zhang. M9-P e M-E (Typ 220) usano lo stesso firmware Leica 1.216. Mancano riscontri di prove separate di V1.11 su questi due corpi.

## Primi passi

### SET

SET mostra nove caselle. Sinistra e Destra scorrono la riga in modo circolare, Su e Giù restano nella colonna. La ghiera avanza di una casella. SET conferma e MENU annulla. Compensazione da −3 a +3 EV a passi di un terzo.

| ISO | Esp. | WB |
| --- | --- | --- |
| Saturaz. | Contrasto | Nitidezza |
| Tipo file | Rapporto | Altro |

La riga centrale regola saturazione, contrasto e nitidezza, con gli stessi valori di MENU → Immagine e file. Scegli JPG o DNG + JPG per il risultato finale. I pixel grezzi del DNG non ricevono la simulazione.

Premi SET per modificare. Disattiva la simulazione per regolare saturazione e contrasto. La nitidezza rimane regolabile anche con la pellicola.

<p><img src="../docs/menu/it/more.png" alt="Altro" width="312"> <img src="../docs/menu/it/locked.png" alt="Regolazioni JPEG" width="312"></p>

### INFO

INFO mostra tempo, ISO, esposizione, focale e spazio residuo. -- indica un dato assente. Premi Giù e poi Sinistra o Destra per le caselle inferiori. Configura le tre caselle in MENU → Display e visione → Schermata INFO. Dopo un avviso della scheda controlla i file salvati.

<p><img src="../docs/menu/it/layout.png" alt="INFO × 3" width="312"></p>

> **Avviso scheda**  
> In caso di avviso di scrittura, attendi che si spenga la spia rossa e verifica i file. Potrebbe essere stato salvato solo il JPG o il DNG. Non rimuovere scheda o batteria durante la scrittura.

### MENU

MENU mostra sei gruppi. SET o Destra apre il gruppo. MENU torna indietro. Su Stile foto premi Destra per scegliere la pellicola. La lingua si trova in Fotocamera.

MENU → Sistema → Mappatura pixel. La cornice rossa indica il cursore, il punto bianco indica la voce attiva. Premi MENU per annullare. Lo spostamento del cursore non avvia la rilevazione. La pulizia del sensore è una funzione distinta.

<p><img src="../docs/menu/it/notice-ready.png" alt="Mappatura pixel" width="312"> <img src="../docs/menu/it/version.png" alt="Firmware" width="312"></p>

## Simulazione pellicola

`SET → Altro → Simulazione film`

SET → Altro → Simulazione film offre sei pellicole. La grana segue la pellicola e si disattiva con la simulazione. La pellicola imposta saturazione, contrasto e ottimizzazione della gamma dinamica. La nitidezza rimane regolabile. Nessun preferito, rullino obbligatorio o blocco della riproduzione.

| Simulazione film | Grana | Bilanciamento fisso | Consigli di scatto |
| --- | --- | --- | --- |
| Kodak Gold 200 | Grana media | D55 | Gialli e rossi caldi per le strade nel tardo pomeriggio. Confronta i muri accanto alle insegne con la foto senza simulazione. |
| Kodak Portra 400 | Grana media | D55 | Colori più morbidi per ritratti e luce delicata. Osserva il passaggio dalle scritte luminose al muro più scuro. |
| CineStill 800T | Grana media | 3200 K | Pensata per la luce al tungsteno. Di notte osserva l’alone rosso intorno alle insegne luminose. Il bilanciamento fisso è 3200 K. |
| Fujifilm Velvia 50 | Grana fine | D55 | Grana fine e colori saturi per i paesaggi. Osserva i neon rossi e blu ed evita di bruciare le zone più vivaci. |
| Kodak Tri-X 400 | Grana grossa | D55 | Bianco e nero con grana evidente. Cerca i mezzitoni sui muri e sui passanti al confine fra luce e ombra. |
| GR Hi-Contrast B&W | Grana grossa | D55 | Neri profondi e grana forte per le silhouette. Negli EXIF questo stile digitale ad alto contrasto è indicato come RICOH GR Moriyama. |

### Una scena, sei pellicole

Il simulatore Lite ha prodotto questi JPEG a ISO 640 dalla stessa foto a colori di Hong Kong di pubblico dominio. Confronta toni e contrasto. La grana e la risposta del sensore reale possono variare.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[Ingrandisci](https://yifanzhang828.github.io/Darkroom-9Lite/it.html#film) · [Off · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### Bilanciamento del bianco

<p><img src="../docs/menu/it/wb.png" alt="WB pellicola" width="312"> <img src="../docs/menu/it/offset.png" alt="A1 G1" width="312"></p>

Con una pellicola e il bilanciamento automatico, la casella in alto a destra offre quattro opzioni. F-AWB mantiene il tono della pellicola, AWB usa l’automatismo della fotocamera e A-AWB conserva la luce ambiente. Il valore fisso è 3200 K per 800T e D55 per le altre cinque. Il bilanciamento manuale e il flash hanno priorità.

SET → Altro → Regola WB. Sinistra e Destra regolano blu B e ambra A. Su e Giù regolano verde G e magenta M. Nove passi per ogni direzione a partire da zero. SET salva e MENU annulla.

Dal centro spostati di una tacca verso l’ambra, poi di una verso il verde. Salva e controlla A1 G1 in Altro.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### EXIF obiettivo

<p><img src="../docs/menu/it/lens.png" alt="EXIF obiettivo" width="312"> <img src="../docs/menu/it/paired.png" alt="DNG + JPG" width="312"></p>

SET → Altro → EXIF obiettivo. Attiva la scrittura, scegli marca, focale, apertura massima e codice, poi premi SET. Il riconoscimento della fotocamera ha priorità. L’inserimento manuale integra i metadati JPG e DNG e lascia invariata la codifica a 6 bit.

Puoi registrare un obiettivo senza codifica. Tornando a un obiettivo riconosciuto verifica la focale in INFO. Alcuni programmi danno priorità alle note Leica. La visualizzazione in Camera Raw e Photoshop resta da verificare.

**Check-Photo.html**  
Scegli un JPG o un DNG originale o entrambi dello stesso scatto. Si leggono solo i primi 2 MiB. Alcuni programmi preferiscono i codici Leica. Confronta anche i campi standard con i valori della fotocamera.

Questi campi standard provengono da un JPG e da un DNG dello stesso scatto simulato. L’apertura massima descrive l’obiettivo. Da questo dato non si può ricavare il diaframma usato.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Scegli l’edizione

Scegli Lite per i comandi familiari, se scatti spesso in DNG e ogni tanto vuoi JPEG con effetto pellicola. La versione completa v3.31 offre 60 pellicole, la modalità rullino e il JPEG HDR.

| Funzione | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Pellicole | No | 6 | 60 |
| Rullino | No | No | 24 / 36 |
| Preferiti | No | No | 4 |
| HDR JPEG | No | No | Sì |
| Grana | No | Da pellicola | Manuale |
| WB pellicola | - | 4 | 4 |
| SET | Menu originale | Griglia 3 × 3 | Griglia 3 × 3 |
| Riga INFO in basso | Menu originale | Schede a scelta × 3 | Schede a scelta × 3 |
| EXIF obiettivo | Rilevamento | Priorità al corpo | Modifica temporanea |
| DNG / JPG | Sì | Sì | Sì |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Confronto delle funzioni · PDF](../Manuals/Italiano/Darkroom-9-Lite-V1.11-Feature-Comparison-it.pdf)

## Installazione e ripristino

Per Leica M9, M9-P e M-E (Typ 220). Non installare su M-E (Typ 240), M Monochrom o altri modelli. L’aggiornamento può causare perdita di dati o impedire l’avvio. La verifica conferma solo l’integrità del file.

**Versione e fotocamera**  
La versione originale è 1.216. Lite ha una numerazione propria e all’aggiornamento mostra 1.110. Fermati se vedi un altro numero o manca la schermata di conferma.

Completa il rullino virtuale della versione integrale. Salva foto e impostazioni, scollega il cavo USB e carica la batteria. Conserva a parte il firmware originale 1.216 verificato. Usa una scheda SDHC affidabile, preferibilmente da 8 a 32 GB. La formattazione cancella tutti i dati.

### Verifica offline

Salva entrambi gli ZIP e l’elenco di controllo nella stessa cartella. Verifica i due archivi prima di estrarli. La fotocamera usa solo il file UPD nello ZIP del firmware.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**Impronta della chiave pubblica · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

Estrai l’archivio e scegli M9-1_110.UPD in Start.html. Dopo la verifica copia solo questo file, con il nome originale, nella radice della scheda accanto a DCIM. Verifica la copia e confronta l’impronta della chiave pubblica con una fonte indipendente. In caso di errore fermati.

Mantieni il nome originale. Nella radice della scheda evita di copiare ZIP, cartelle estratte o altri aggiornamenti.

### Aggiorna la fotocamera

Espelli la scheda, inseriscila a fotocamera spenta, chiudi il fondello e accendi. Verifica 1.110 e annulla in caso di anomalie. Seleziona Yes con Destra e premi SET. Non interrompere l’alimentazione, non aprire il fondello e non estrarre la scheda. Dopo il messaggio di riuscita spegni e attendi che si spenga il LED rosso. Estrai scheda e batteria, attendi 10 secondi e reinserisci solo la batteria. Riavvia e controlla Darkroom 9Lite V1.110 in MENU → Sistema → Firmware.

### Dopo il riavvio

Al primo passaggio dalla versione completa v3.31, Lite conserva la lingua e l’obiettivo inserito e disattiva la simulazione. Se necessario, seleziona di nuovo pellicola e bilanciamento del bianco. Verifica il formato prima di scattare.

Scegli DNG + JPG. Scatta una foto senza simulazione e una alla stessa esposizione con Kodak Gold 200. Confronta i JPG e conserva i DNG per la postproduzione.

### Ripristina la versione originale

> **Un’interruzione può impedire alla fotocamera di leggere il firmware. Il file originale non garantisce il ripristino.**

Prima del ripristino salva i dati e disattiva la simulazione. In SET → Altro → EXIF obiettivo disattiva la scrittura, cancella marca, apertura massima e i quattro caratteri del codice, imposta 50 mm e premi SET. Passa a English e spegni normalmente. La versione originale non legge questi dati aggiuntivi.

Rimuovi il file UPD prima di riutilizzare la scheda. Per tornare al firmware originale 1.216 verificato, usa un’altra scheda e segui le istruzioni Leica. Se la fotocamera non si avvia o non riconosce il file, fermati e contatta l’assistenza. Non rinominare mai il file per forzare l’installazione.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## Tutti i manuali · 11

| Lingua | GitHub | Sito del progetto | Installazione e uso · PDF | Confronto delle funzioni · PDF |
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

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Indice](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## Verifiche

Provato su una Leica M9 da Y.Zhang. M9-P e M-E (Typ 220) usano lo stesso firmware Leica 1.216. Mancano riscontri di prove separate di V1.11 su questi due corpi.

Sito e manuale mostrano schermate del simulatore. Gli esempi confrontano le elaborazioni dello stesso ingresso. La risposta del sensore e della pellicola va verificata sul campo.

[Verifiche](../Firmware/VERIFICATION.md) · [Note di rilascio](../CHANGELOG.md)

## Segnalazioni

Indica versione della fotocamera, scheda SD, formato e passaggi minimi per riprodurre il problema. Rimuovi i dati personali dagli esempi.

[Segnala un problema](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Ringraziamenti

Grazie a ROIKIMI (LiJianle) per Pro Max v1.3, su cui si basa Darkroom 9.

## Condizioni d’uso

Firmware indipendente di Y.Zhang, senza affiliazione a Leica. Gratuito per uso personale non commerciale.

[Condizioni d’uso](../LICENSE) · [Ringraziamenti](../Legal/CREDITS.md)
