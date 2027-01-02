# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · **Español** · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**Firmware ligero para Leica M9, M9-P y M-E (Typ 220)**  
Y.Zhang · **Probado en una Leica M9 por Y.Zhang**

Darkroom 9Lite es una versión simplificada de Darkroom 9 v3.31. Conserva los controles habituales de la M9 y facilita las tomas del día a día.

Conserva los menús grises y el marco rojo de la M9. Ajusta la toma con SET y consulta el objetivo y el espacio libre con INFO. Elige entre seis películas para tus JPEG.

**[Sitio del proyecto](https://yifanzhang828.github.io/Darkroom-9Lite/es.html)** · [Instalación y uso · PDF](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Installation-and-Use-es.pdf) · [Comparativa de funciones · PDF](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Feature-Comparison-es.pdf) · [Todos los manuales · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ Descargar firmware · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [Notas de la versión](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [Verificación sin conexión](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/es/set.png" alt="Inicio rápido" width="256"> <img src="../docs/menu/es/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/es/home.png" alt="Menú" width="256"></p>

Pantallas simuladas · 320 × 240 · Español

## V1.11 · Tres modos en el selector

S conserva SET, INFO y las películas de Lite. C usa los menús y el procesado de 1.216 con reproducción. El símbolo del temporizador activa M9D sin revisión automática. PLAY muestra un aviso breve.

C y M9D desactivan película, grano, ajuste fino del balance de blancos, DR, recorte, fecha y EXIF de objetivo personalizados. S recupera los ajustes de Lite.

En MENU elige disparo único, 2 s, 12 s o ráfaga. En S abre primero los ajustes de disparo. La selección es común. El arranque en frío restaura el disparo único. Mantener pulsado solicita hasta ocho fotos. Espera a que termine la escritura antes de cambiar.

**V1.110 · Más detalle en las sombras, menos contraste en los tonos medios y transiciones suaves en las altas luces. Los colores intensos se moderan y cada película conserva su carácter. Se han ajustado las seis películas. HDF requiere menos cálculos. Se mantienen los datos RAW del DNG y la impresión de fecha de V1.10.**

### El efecto de película se mantiene al ampliar

Al ampliar o desplazar la foto mientras se guarda, se mantiene el efecto de esa toma. Funciona con las seis películas en JPG y DNG + JPG. Si la vista previa se ve borrosa, espera a que se apague el indicador, pasa a otra foto y vuelve a la anterior. La reproducción no cambia en DNG solo ni con la simulación desactivada.

Probado en una Leica M9 por Y.Zhang. La M9-P y la M-E (Typ 220) usan el mismo firmware Leica 1.216. No constan pruebas independientes de V1.11 en esos dos cuerpos.

## Inicio rápido

### SET

SET muestra nueve casillas. Izquierda y Derecha recorren la misma fila de forma circular. Arriba y Abajo conservan la columna. La rueda avanza de una en una. SET confirma y MENU cancela. Compensación de −3 a +3 EV en pasos de un tercio.

| ISO | Exposición | WB |
| --- | --- | --- |
| Saturación | Contraste | Nitidez |
| Archivo | Proporción | Más |

La fila central ajusta saturación, contraste y nitidez. Son los mismos valores de MENU → Imagen y archivo. Elige JPG o DNG + JPG para ver el resultado. La simulación no modifica los píxeles en bruto del DNG.

Pulsa SET para editar. Desactiva la simulación para ajustar saturación y contraste. La nitidez sigue disponible al elegir película.

<p><img src="../docs/menu/es/more.png" alt="Más" width="312"> <img src="../docs/menu/es/locked.png" alt="Ajustes JPEG" width="312"></p>

### INFO

INFO muestra velocidad, ISO, exposición, distancia focal y capacidad. -- indica que falta la lectura. Pulsa Abajo y usa Izquierda y Derecha en la fila inferior. Configura las tres casillas en MENU → Pantalla y revisión → Pantalla INFO. Comprueba los archivos tras un aviso de tarjeta.

<p><img src="../docs/menu/es/layout.png" alt="INFO × 3" width="312"></p>

> **Aviso de tarjeta**  
> Si aparece un aviso de escritura, espera a que se apague la luz roja antes de comprobar los archivos. Es posible que solo se haya guardado el JPG o el DNG. No extraigas la tarjeta ni la batería durante la escritura.

### MENU

MENU abre seis grupos. SET o Derecha entra en el grupo y MENU vuelve atrás. Pulsa Derecha en Estilo imagen para elegir película. El idioma está en Cámara.

MENU → Sistema → Mapeo de píxeles. El marco rojo indica la selección y el punto blanco marca el ajuste activo. Pulsa MENU para cancelar. Mover el cursor no inicia la detección. La limpieza del sensor se realiza por separado.

<p><img src="../docs/menu/es/notice-ready.png" alt="Mapeo de píxeles" width="312"> <img src="../docs/menu/es/version.png" alt="Firmware" width="312"></p>

## Simulación de película

`SET → Más → Simulación película`

SET → Más → Simulación película ofrece seis opciones. El grano va ligado a la película y desaparece al desactivarla. La película controla la saturación, el contraste y la optimización del rango dinámico. Puedes ajustar la nitidez. No hay favoritos, carga de carrete ni bloqueo de reproducción.

| Simulación película | Grano | Balance fijo | Consejos de toma |
| --- | --- | --- | --- |
| Kodak Gold 200 | Grano medio | D55 | Amarillos y rojos cálidos para la calle al atardecer. Compara las paredes junto a los letreros con la foto sin simulación. |
| Kodak Portra 400 | Grano medio | D55 | Colores más suaves para retratos y luz delicada. Observa el paso de las letras luminosas a la pared oscura. |
| CineStill 800T | Grano medio | 3200 K | Pensada para luz de tungsteno. De noche busca halos rojos alrededor de los letreros brillantes. El balance fijo es de 3200 K. |
| Fujifilm Velvia 50 | Grano fino | D55 | Grano fino y colores saturados para paisajes. Observa el neón rojo y azul y evita perder detalle en los colores vivos. |
| Kodak Tri-X 400 | Grano grueso | D55 | Blanco y negro con grano marcado. Busca tonos medios en las paredes y los peatones entre luz y sombra. |
| GR Hi-Contrast B&W | Grano grueso | D55 | Negros profundos y grano intenso para siluetas. En EXIF este estilo digital de alto contraste figura como RICOH GR Moriyama. |

### Una escena, seis películas

El simulador Lite generó estos JPEG a ISO 640 a partir de la misma foto en color de Hong Kong, de dominio público. Compara el tono y el contraste. El grano y la respuesta del sensor real pueden variar.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[Ampliar](https://yifanzhang828.github.io/Darkroom-9Lite/es.html#film) · [Desactivado · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### Balance de blancos

<p><img src="../docs/menu/es/wb.png" alt="WB película" width="312"> <img src="../docs/menu/es/offset.png" alt="A1 G1" width="312"></p>

Con película y balance automático, la casilla superior derecha ofrece cuatro opciones. F-AWB mantiene el tono de la película, AWB usa el sistema de la cámara y A-AWB conserva la luz ambiente. El modo fijo usa 3200 K para 800T y D55 para las otras cinco. El balance manual y el flash tienen prioridad.

SET → Más → Ajuste WB. Izquierda y Derecha ajustan azul B y ámbar A. Arriba y Abajo ajustan verde G y magenta M. Nueve pasos desde cero en cada dirección. SET guarda y MENU cancela.

Desde el centro, avanza un paso hacia el ámbar y otro hacia el verde. Guarda el ajuste y comprueba A1 G1 en Más.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### EXIF objetivo

<p><img src="../docs/menu/es/lens.png" alt="EXIF objetivo" width="312"> <img src="../docs/menu/es/paired.png" alt="DNG + JPG" width="312"></p>

SET → Más → EXIF objetivo. Activa la escritura, elige marca, focal, apertura máxima y código y pulsa SET. La identificación de la cámara tiene prioridad. Los datos manuales completan los metadatos JPG y DNG sin cambiar la codificación de 6 bits.

Puedes registrar un objetivo sin código. Al volver a uno reconocido, comprueba la focal en INFO. Algunos programas dan prioridad a los datos privados de Leica. Falta verificar la presentación en Camera Raw y Photoshop.

**Check-Photo.html**  
Elige un JPG o DNG original o los dos de una sola toma. Solo se leen los primeros 2 MiB. Algunos programas dan prioridad a los códigos Leica. Compara también los campos estándar con la cámara.

Estos campos estándar proceden del JPG y del DNG de una misma toma simulada. La apertura máxima describe el objetivo. No permite saber qué diafragma se usó en la toma.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Elegir una edición

Elige Lite si prefieres los controles familiares, sueles disparar en DNG y a veces quieres JPEG con aspecto de película. La versión completa v3.31 ofrece 60 películas, modo carrete y JPEG HDR.

| Función | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Películas | No | 6 | 60 |
| Carrete | No | No | 24 / 36 |
| Favoritos | No | No | 4 |
| HDR JPEG | No | No | Sí |
| Grano | No | Según la película | Manual |
| WB película | - | 4 | 4 |
| SET | Menú original | Cuadrícula 3 × 3 | Cuadrícula 3 × 3 |
| Fila inferior INFO | Menú original | Tarjetas a elegir × 3 | Tarjetas a elegir × 3 |
| EXIF objetivo | Detección | Primero la cámara | Cambio temporal |
| DNG / JPG | Sí | Sí | Sí |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Comparativa de funciones · PDF](../Manuals/Espa%C3%B1ol/Darkroom-9-Lite-V1.11-Feature-Comparison-es.pdf)

## Instalación y restauración

Para Leica M9, M9-P y M-E (Typ 220). No instalar en M-E (Typ 240), M Monochrom ni otros modelos. La actualización puede causar pérdida de datos o impedir el arranque. La verificación solo confirma la integridad del archivo.

**Versión y cámara**  
La versión original es 1.216. Lite lleva su propia numeración y muestra 1.110 al actualizar. Detente si aparece otro número o falta la pantalla de confirmación.

Termina el carrete virtual de la edición completa. Haz una copia de las fotos y los ajustes, desconecta el USB y carga la batería por completo. Guarda aparte el firmware original 1.216 verificado. Utiliza una tarjeta SDHC fiable, preferiblemente de 8 a 32 GB. Al formatearla se borra su contenido.

### Verificación sin conexión

Guarda los dos ZIP y la lista de comprobación en una misma carpeta. Verifica ambos archivos antes de extraerlos. La cámara solo usa el UPD del ZIP del firmware.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**Huella de la clave pública · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

Extrae el paquete y selecciona M9-1_110.UPD en Start.html. Tras verificarlo, copia solo ese archivo con su nombre original en la raíz de la tarjeta, junto a DCIM. Verifica la copia y compara la huella de la clave pública con una fuente independiente. Detente si falla la comprobación.

Conserva el nombre original. No copies archivos ZIP, carpetas extraídas ni otras actualizaciones en la raíz de la tarjeta.

### Actualizar la cámara

Expulsa la tarjeta, insértala con la cámara apagada, cierra la base y enciende. Comprueba 1.110 y cancela ante cualquier anomalía. Elige Yes con Derecha y pulsa SET. No cortes la alimentación, abras la base ni retires la tarjeta. Tras el mensaje de éxito, apaga y espera a que se apague la luz roja. Retira tarjeta y batería, espera 10 segundos y vuelve a colocar solo la batería. Reinicia y comprueba Darkroom 9Lite V1.110 en MENU → Sistema → Firmware.

### Tras el reinicio

Al pasar por primera vez desde la versión completa v3.31, se conservan el idioma y el objetivo manual y se desactiva la simulación. Vuelve a elegir la película y el balance de blancos si lo deseas. Comprueba el formato antes de disparar.

Elige DNG + JPG. Haz una foto sin simulación y otra con la misma exposición y Kodak Gold 200. Compara los JPG y guarda los DNG para editarlos.

### Restaurar el original

> **Una actualización interrumpida puede impedir que la cámara lea otro firmware. El archivo original no garantiza la recuperación.**

Antes de restaurar, guarda los datos y desactiva la simulación. En SET → Más → EXIF objetivo desactiva la escritura, borra la marca, la apertura máxima y los cuatro caracteres del código, elige 50 mm y pulsa SET. Cambia a English y apaga de forma normal. La versión original no lee esta ficha.

Retira el UPD antes de reutilizar la tarjeta. Para restaurar el firmware original 1.216 verificado, usa otra tarjeta y sigue las instrucciones de Leica. Si la cámara no arranca o no reconoce el archivo, detente y contacta con el servicio técnico. Nunca cambies el nombre para forzar la actualización.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## Todos los manuales · 11

| Idioma | GitHub | Sitio del proyecto | Instalación y uso · PDF | Comparativa de funciones · PDF |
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

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Índice](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## Pruebas

Probado en una Leica M9 por Y.Zhang. La M9-P y la M-E (Typ 220) usan el mismo firmware Leica 1.216. No constan pruebas independientes de V1.11 en esos dos cuerpos.

El sitio y el manual muestran pantallas del simulador. Los ejemplos comparan el procesamiento de una misma entrada. La respuesta del sensor y de la película debe verificarse con tomas reales.

[Pruebas](../Firmware/VERIFICATION.md) · [Notas de la versión](../CHANGELOG.md)

## Comentarios

Indica la versión de la cámara, la tarjeta SD, el formato y los pasos mínimos para reproducir el problema. Elimina los datos personales de los ejemplos.

[Informar de un problema](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Agradecimientos

Gracias a ROIKIMI (LiJianle) por Pro Max v1.3, la base de Darkroom 9.

## Condiciones de uso

Firmware independiente de Y.Zhang, sin vinculación con Leica. Gratuito para uso personal no comercial.

[Condiciones de uso](../LICENSE) · [Agradecimientos](../Legal/CREDITS.md)
