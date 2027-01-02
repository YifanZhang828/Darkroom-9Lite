# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · **Français** · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**Micrologiciel allégé pour Leica M9, M9-P et M-E (Typ 220)**  
Y.Zhang · **Testé sur un Leica M9 par Y.Zhang**

Darkroom 9Lite est une version allégée de Darkroom 9 v3.31. Elle facilite la prise de vue au quotidien tout en conservant les commandes familières du M9.

Retrouvez les menus gris et le cadre rouge du M9. Réglez la prise de vue avec SET, vérifiez l’objectif et l’espace libre avec INFO. Six rendus de film sont disponibles pour vos JPEG.

**[Site du projet](https://yifanzhang828.github.io/Darkroom-9Lite/fr.html)** · [Installation et utilisation · PDF](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Installation-and-Use-fr.pdf) · [Comparatif des fonctions · PDF](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Feature-Comparison-fr.pdf) · [Tous les guides · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ Télécharger le micrologiciel · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [Notes de version](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [Vérification hors ligne](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/fr/set.png" alt="Prise en main" width="256"> <img src="../docs/menu/fr/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/fr/home.png" alt="Menu" width="256"></p>

Écrans simulés · 320 × 240 · Français

## V1.11 · Trois modes sur le sélecteur

S conserve SET, INFO et les films Lite. C reprend les menus et le rendu de la 1.216 avec lecture. Le symbole du retardateur active M9D sans affichage automatique. PLAY affiche un bref message.

C et M9D désactivent film, grain, décalage de balance des blancs, DR, recadrage, date et EXIF personnalisé de l’objectif. S rétablit vos réglages Lite.

Dans MENU, choisissez vue par vue, 2 s, 12 s ou rafale. En S, ouvrez les réglages de prise de vue. Les trois modes partagent ce choix. Le démarrage à froid rétablit la vue par vue. Jusqu’à huit vues par appui long. Attendez la fin de l’écriture avant de changer de mode.

**V1.110 · Les ombres gardent plus de détails, les tons moyens sont moins contrastés et les hautes lumières plus progressives. Les couleurs vives sont plus douces sans perdre le caractère de chaque film. Les six films ont été ajustés. Le HDF demande moins de calculs. Les données brutes DNG et le marquage de date de la V1.10 restent inchangés.**

### Le rendu du film reste visible au zoom

Pendant l’écriture, le zoom et le déplacement dans l’image conservent son rendu. Les six films sont concernés en JPG et DNG + JPG. Si l’aperçu manque de netteté, attendez que le voyant s’éteigne, passez à une autre photo et revenez à la première. La lecture est inchangée en DNG seul ou si la simulation est désactivée.

Testé sur un Leica M9 par Y.Zhang. Les M9-P et M-E (Typ 220) utilisent le même micrologiciel Leica 1.216. Aucun essai distinct de V1.11 sur ces deux boîtiers n’a été signalé.

## Prise en main

### SET

SET affiche neuf cases. Gauche et Droite parcourent la ligne en boucle. Haut et Bas restent dans la colonne. La molette avance case par case. SET valide et MENU annule. Correction d’exposition de −3 à +3 EV par tiers.

| ISO | Exposition | BdB |
| --- | --- | --- |
| Saturation | Contraste | Netteté |
| Fichier | Ratio | Plus |

La ligne centrale règle saturation, contraste et netteté. Elle partage les valeurs de MENU → Image et fichier. Choisissez JPG ou DNG + JPG pour voir le rendu. La simulation ne modifie pas les pixels bruts du DNG.

Appuyez sur SET pour modifier. Désactivez la simulation pour régler saturation et contraste. La netteté reste réglable avec un film.

<p><img src="../docs/menu/fr/more.png" alt="Plus" width="312"> <img src="../docs/menu/fr/locked.png" alt="Réglages JPEG" width="312"></p>

### INFO

INFO affiche vitesse, ISO, exposition, focale et capacité. -- signale une mesure absente. Bas active les cases inférieures, puis Gauche ou Droite les parcourt. Affectez les trois cases dans MENU → Écran et lecture → Écran INFO. Vérifiez les fichiers après toute alerte de carte.

<p><img src="../docs/menu/fr/layout.png" alt="INFO × 3" width="312"></p>

> **Alerte carte**  
> En cas d’alerte, attendez que le voyant rouge s’éteigne avant de vérifier les fichiers. Seul le JPG ou le DNG a pu être enregistré. Ne retirez ni la batterie ni la carte pendant l’écriture.

### MENU

MENU ouvre six groupes. SET ou Droite ouvre un groupe. MENU revient en arrière. Sur Style image, appuyez sur Droite pour choisir le film. La langue se règle dans Boîtier.

MENU → Système → Correction pixels. Le cadre rouge indique le curseur et le point blanc le réglage actif. Appuyez sur MENU pour annuler. Déplacer le curseur ne lance pas la détection. Le nettoyage du capteur est une opération distincte.

<p><img src="../docs/menu/fr/notice-ready.png" alt="Correction pixels" width="312"> <img src="../docs/menu/fr/version.png" alt="Firmware" width="312"></p>

## Simulation de film

`SET → Plus → Simulation film`

SET → Plus → Simulation film propose six rendus. Le grain suit le film et disparaît si la simulation est désactivée. Le film détermine saturation, contraste et optimisation de la dynamique. La netteté reste réglable. Aucun favori, chargement de pellicule ni blocage de lecture.

| Simulation film | Grain | Balance fixe | Conseils de prise de vue |
| --- | --- | --- | --- |
| Kodak Gold 200 | Grain moyen | D55 | Des jaunes et des rouges chauds pour la rue en fin de journée. Comparez les murs près des enseignes avec la vue sans simulation. |
| Kodak Portra 400 | Grain moyen | D55 | Des couleurs plus douces pour les portraits. Observez le passage des lettres lumineuses au mur plus sombre. |
| CineStill 800T | Grain moyen | 3200 K | Conçu pour la lumière tungstène. Repérez les halos rouges autour des enseignes lumineuses la nuit. La balance fixe est de 3200 K. |
| Fujifilm Velvia 50 | Grain fin | D55 | Un grain fin et des couleurs saturées pour le paysage. Surveillez les néons rouges et bleus afin de préserver les nuances des tons vifs. |
| Kodak Tri-X 400 | Gros grain | D55 | Un noir et blanc au grain marqué. Observez les tons moyens des murs et des passants à la limite entre ombre et lumière. |
| GR Hi-Contrast B&W | Gros grain | D55 | Des noirs profonds et un grain prononcé pour les silhouettes. Le nom de ce rendu numérique très contrasté dans les EXIF est RICOH GR Moriyama. |

### Une scène, six films

Le simulateur Lite a produit ces JPEG à 640 ISO à partir de la même photo couleur de Hong Kong, dans le domaine public. Comparez les tons et le contraste. Le grain et la réponse du capteur réel peuvent varier.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[Agrandir](https://yifanzhang828.github.io/Darkroom-9Lite/fr.html#film) · [Désactivé · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### Balance des blancs

<p><img src="../docs/menu/fr/wb.png" alt="BdB du film" width="312"> <img src="../docs/menu/fr/offset.png" alt="A1 G1" width="312"></p>

Avec un film et la balance automatique, la case en haut à droite donne quatre choix. F-AWB préserve le ton du film, AWB utilise l’automatisme du boîtier et A-AWB conserve la lumière ambiante. Le mode fixe utilise 3200 K pour 800T et D55 pour les cinq autres. La balance manuelle et le flash ont priorité.

SET → Plus → Décalage BdB. Gauche et Droite règlent le bleu B et l’ambre A. Haut et Bas règlent le vert G et le magenta M. Neuf pas dans chaque direction depuis le centre. SET enregistre et MENU annule.

Depuis le centre, déplacez le curseur d’un cran vers l’ambre puis d’un cran vers le vert. Enregistrez et vérifiez A1 G1 dans Plus.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### EXIF objectif

<p><img src="../docs/menu/fr/lens.png" alt="EXIF objectif" width="312"> <img src="../docs/menu/fr/paired.png" alt="DNG + JPG" width="312"></p>

SET → Plus → EXIF objectif. Activez l’écriture, choisissez marque, focale, ouverture maximale et code, puis validez avec SET. Le boîtier donne priorité à sa propre identification. La saisie complète les métadonnées JPG et DNG sans modifier le codage 6 bits.

Un objectif sans codage peut être enregistré. Au retour à un objectif reconnu, vérifiez la focale dans INFO. Certains logiciels privilégient les notes Leica. L’affichage dans Camera Raw et Photoshop reste à vérifier.

**Check-Photo.html**  
Choisissez un JPG, un DNG ou les deux fichiers de la même prise. Seuls les 2 premiers Mio sont lus. Certains logiciels privilégient les codes Leica. Comparez aussi les champs standard aux réglages du boîtier.

Ces champs standard proviennent du JPG et du DNG d’une même prise de vue simulée. L’ouverture maximale décrit l’objectif. Elle ne permet pas de connaître le diaphragme utilisé.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Choisir une édition

Choisissez Lite pour retrouver vos habitudes, travailler en DNG et donner un rendu argentique à certains JPEG. La version complète v3.31 propose 60 films, le mode pellicule et le JPEG HDR.

| Fonction | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Rendus de film | Non | 6 | 60 |
| Pellicule | Non | Non | 24 / 36 |
| Favoris | Non | Non | 4 |
| HDR JPEG | Non | Non | Oui |
| Grain | Non | Selon le film | Manuel |
| BdB du film | - | 4 | 4 |
| SET | Menu d’origine | Grille 3 × 3 | Grille 3 × 3 |
| Bas de l’écran INFO | Menu d’origine | Cartes au choix × 3 | Cartes au choix × 3 |
| EXIF objectif | Détection boîtier | Boîtier prioritaire | Forçage temporaire |
| DNG / JPG | Oui | Oui | Oui |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Comparatif des fonctions · PDF](../Manuals/Fran%C3%A7ais/Darkroom-9-Lite-V1.11-Feature-Comparison-fr.pdf)

## Installation et retour

Pour Leica M9, M9-P et M-E (Typ 220). Ne pas installer sur un M-E (Typ 240), un M Monochrom ou tout autre modèle. La mise à jour peut entraîner une perte de données ou empêcher le démarrage. La vérification confirme uniquement l’intégrité du fichier.

**Version et boîtier**  
La version d’origine porte le numéro 1.216. Lite a sa propre numérotation et affiche 1.110 à la mise à jour. Arrêtez si un autre numéro apparaît ou si l’écran de confirmation manque.

Terminez la pellicule virtuelle en cours dans la version complète. Sauvegardez photos et réglages, débranchez le câble USB et chargez la batterie à fond. Conservez à part le micrologiciel d’origine 1.216 vérifié. Préférez une carte SDHC fiable de 8 à 32 Go. Le formatage efface la carte.

### Vérification hors ligne

Placez les deux ZIP et la liste de contrôle dans le même dossier. Vérifiez les deux archives avant extraction. Le boîtier utilise uniquement le fichier UPD du ZIP du micrologiciel.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**Empreinte de la clé publique · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

Décompressez l’archive et sélectionnez M9-1_110.UPD dans Start.html. Une fois le fichier vérifié, copiez uniquement ce fichier à la racine de la carte, à côté de DCIM, sans le renommer. Vérifiez la copie et contrôlez l’empreinte de la clé publique auprès d’une source indépendante. En cas d’échec, arrêtez.

Gardez le nom du fichier. Ne placez ni ZIP, ni dossier extrait, ni autre mise à jour à la racine de la carte.

### Mettre à jour le boîtier

Éjectez la carte, insérez-la dans le boîtier éteint, fermez la semelle et allumez. Vérifiez 1.110 et annulez en cas de doute. Sélectionnez Yes avec Droite et validez avec SET. Ne coupez pas le courant, n’ouvrez pas la semelle et ne retirez pas la carte. Attendez le message de réussite, éteignez le boîtier et attendez l’extinction du voyant rouge. Retirez carte et batterie. Après 10 secondes, remettez uniquement la batterie. Redémarrez et vérifiez Darkroom 9Lite V1.110 dans MENU → Système → Firmware.

### Après le redémarrage

Au premier passage depuis la version complète v3.31, la langue et l’objectif saisi sont conservés. La simulation est désactivée. Choisissez de nouveau le film et la balance des blancs si nécessaire. Vérifiez le format avant la prise de vue.

Choisissez DNG + JPG. Prenez une photo sans simulation et une autre à la même exposition avec Kodak Gold 200. Comparez les JPG et gardez les DNG pour la retouche.

### Rétablir la version d’origine

> **Une interruption peut empêcher le boîtier de lire un autre micrologiciel. Le fichier d’origine ne garantit pas la récupération.**

Avant de restaurer, sauvegardez et désactivez la simulation. Dans SET → Plus → EXIF objectif, désactivez l’écriture, effacez la marque, l’ouverture maximale et les quatre caractères du code, réglez 50 mm et validez avec SET. Passez en English et éteignez normalement. La version d’origine ne lit pas cette fiche.

Retirez le fichier UPD avant de réutiliser la carte. Pour restaurer la version d’origine 1.216 vérifiée, utilisez une autre carte et suivez les instructions Leica. Si le boîtier ne démarre pas ou si le fichier est ignoré, arrêtez et contactez le service après-vente. Ne renommez jamais le fichier pour forcer l’installation.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## Tous les guides · 11

| Langue | GitHub | Site du projet | Installation et utilisation · PDF | Comparatif des fonctions · PDF |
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

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Sommaire](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## Vérifications

Testé sur un Leica M9 par Y.Zhang. Les M9-P et M-E (Typ 220) utilisent le même micrologiciel Leica 1.216. Aucun essai distinct de V1.11 sur ces deux boîtiers n’a été signalé.

Le site et le guide reproduisent les écrans du simulateur. Les exemples comparent les traitements d’une même image. La réponse du capteur et des films reste à vérifier sur le terrain.

[Vérifications](../Firmware/VERIFICATION.md) · [Notes de version](../CHANGELOG.md)

## Retours

Indiquez la version du boîtier, la carte SD, le format de fichier et les étapes minimales pour reproduire le problème. Supprimez les données personnelles des exemples.

[Signaler un problème](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Remerciements

Merci à ROIKIMI (LiJianle) pour Pro Max v1.3, qui a servi de base à Darkroom 9.

## Conditions d’utilisation

Micrologiciel indépendant de Y.Zhang, sans affiliation à Leica. Gratuit pour un usage personnel non commercial.

[Conditions d’utilisation](../LICENSE) · [Remerciements](../Legal/CREDITS.md)
