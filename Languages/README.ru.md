# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · **Русский** · [한국어](../Languages/README.ko.md) · [Português (Brasil)](../Languages/README.pt-BR.md)

**Облегчённая прошивка для Leica M9, M9-P и M-E (Typ 220)**  
Y.Zhang · **Y.Zhang проверил прошивку на камере Leica M9**

Darkroom 9Lite — облегчённая версия Darkroom 9 v3.31. Она сохраняет привычное управление M9 и делает повседневную съёмку удобнее.

Знакомое серое меню и красная рамка выбора. Кнопка SET открывает настройки съёмки, INFO показывает объектив и свободное место. Для JPEG можно в любой момент выбрать одну из шести плёнок.

**[Сайт проекта](https://yifanzhang828.github.io/Darkroom-9Lite/ru.html)** · [Установка и работа · PDF](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Installation-and-Use-ru.pdf) · [Сравнение функций · PDF](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Feature-Comparison-ru.pdf) · [Все руководства · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ Скачать прошивку · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [Описание выпуска](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [Проверка без сети](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/ru/set.png" alt="Начало работы" width="256"> <img src="../docs/menu/ru/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/ru/home.png" alt="Меню" width="256"></p>

Экраны эмулятора · 320 × 240 · Русский

## V1.11 · Три режима на переключателе

S сохраняет SET, INFO и плёночные профили Lite. C использует меню и обработку 1.216 с просмотром. Значок таймера включает M9D без автопросмотра. PLAY выводит краткое уведомление.

C и M9D отключают плёнку, зерно, сдвиг баланса белого, DR, кадрирование, печать даты и свои данные объектива EXIF. Возврат в S восстанавливает настройки Lite.

В MENU выберите одиночный кадр, 2 с, 12 с или серию. В S сначала откройте параметры съёмки. Настройка общая. После холодного запуска включён одиночный кадр. При удержании запрашивается до восьми кадров. Дождитесь конца записи перед переключением.

**V1.110 · Больше деталей в тенях, ниже контраст средних тонов и плавнее переходы в светах. Насыщенные цвета стали мягче, характер каждой плёнки сохранён. Заново настроены все шесть плёнок. HDF требует меньше вычислений. Исходные данные DNG и впечатывание даты из V1.10 сохранены.**

### Эффект плёнки сохраняется при увеличении

Пока идёт запись на карту, при увеличении и перемещении по кадру сохраняется эффект выбранной плёнки. Это работает для всех шести плёнок в JPG и DNG + JPG. Если изображение размыто, дождитесь, пока погаснет индикатор, откройте другой кадр и вернитесь к исходному. Просмотр в режиме только DNG и без имитации плёнки не изменился.

Y.Zhang проверил прошивку на камере Leica M9. Модели M9-P и M-E (Typ 220) используют ту же прошивку Leica 1.216. Отдельных результатов испытаний V1.11 на этих двух камерах пока нет.

## Начало работы

### SET

SET показывает девять ячеек. Влево и Вправо перемещают курсор по кругу в строке, Вверх и Вниз сохраняют столбец. Диск перемещает на одну ячейку. SET подтверждает, MENU отменяет. Коррекция экспозиции от −3 до +3 EV с шагом 1/3 EV.

| ISO | Экспокорр. | ББ |
| --- | --- | --- |
| Насыщ. | Контраст | Резкость |
| Тип файла | Пропорции | Ещё |

Средняя строка регулирует насыщенность, контраст и резкость. Значения общие с MENU → Снимок и файл. Для просмотра эффекта выберите JPG или DNG + JPG. Имитация плёнки не меняет исходные пиксели DNG.

Нажмите SET для изменения. Отключите имитацию, чтобы настроить насыщенность и контраст. Резкость доступна и при выбранной плёнке.

<p><img src="../docs/menu/ru/more.png" alt="Ещё" width="312"> <img src="../docs/menu/ru/locked.png" alt="Параметры JPEG" width="312"></p>

### INFO

INFO показывает выдержку, ISO, экспозицию, фокусное расстояние и остаток места. При отсутствии данных выводится --. Нажмите Вниз для перехода к нижнему ряду, затем Влево или Вправо. Три ячейки настраиваются в MENU → Экран и просмотр → Экран INFO. После предупреждения о карте проверьте сохранённые файлы.

<p><img src="../docs/menu/ru/layout.png" alt="INFO × 3" width="312"></p>

> **Ошибка записи**  
> При предупреждении о записи дождитесь, пока погаснет красный индикатор, и проверьте файлы. Из пары мог сохраниться только JPG или DNG. Во время записи не вынимайте карту и аккумулятор.

### MENU

MENU открывает шесть групп. SET или Вправо открывает группу, MENU возвращает на уровень выше. Нажмите Вправо на пункте «Стиль снимка» для выбора плёнки. Язык меняется в группе «Камера».

MENU → Система → Коррекция пикселей. Красная рамка показывает положение курсора, белая точка обозначает текущую настройку. Для отмены нажмите MENU. Перемещение курсора не запускает поиск. Очистка сенсора выполняется отдельно.

<p><img src="../docs/menu/ru/notice-ready.png" alt="Коррекция пикселей" width="312"> <img src="../docs/menu/ru/version.png" alt="Версия ПО" width="312"></p>

## Имитация плёнки

`SET → Ещё → Имитация плёнки`

В SET → Ещё → Имитация плёнки доступны шесть вариантов. Зерно зависит от выбранной плёнки и отключается вместе с ней. Плёнка задаёт насыщенность, контраст и оптимизацию динамического диапазона. Резкость можно менять. Нет избранного, обязательной зарядки плёнки или блокировки просмотра.

| Имитация плёнки | Зерно | Фиксированный ББ | Советы по съёмке |
| --- | --- | --- | --- |
| Kodak Gold 200 | Среднее зерно | D55 | Тёплые жёлтые и красные тона для вечерних улиц. Сравните стены рядом с вывесками со снимком без имитации. |
| Kodak Portra 400 | Среднее зерно | D55 | Мягкие цвета для портрета и рассеянного света. Обратите внимание на переход от ярких букв к тёмной стене. |
| CineStill 800T | Среднее зерно | 3200 K | Для ламп накаливания. Ночью обратите внимание на красный ореол вокруг ярких вывесок. Фиксированный ББ равен 3200 К. |
| Fujifilm Velvia 50 | Мелкое зерно | D55 | Мелкое зерно и насыщенные цвета для пейзажа. Следите за красным и синим неоном, чтобы сохранить оттенки на ярких участках. |
| Kodak Tri-X 400 | Крупное зерно | D55 | Чёрно-белое изображение с заметным зерном. Сравните полутона на стенах и фигурах прохожих на границе света и тени. |
| GR Hi-Contrast B&W | Крупное зерно | D55 | Глубокий чёрный и сильное зерно для силуэтов. Этот контрастный цифровой стиль записан в EXIF как RICOH GR Moriyama. |

### Один сюжет, шесть плёнок

Симулятор Lite создал эти JPEG при ISO 640 из одной общедоступной цветной фотографии Гонконга. Сравните цвет и контраст. Зерно и отклик сенсора реальной камеры могут отличаться.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[Увеличить](https://yifanzhang828.github.io/Darkroom-9Lite/ru.html#film) · [Выкл. · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### Баланс белого

<p><img src="../docs/menu/ru/wb.png" alt="ББ плёнки" width="312"> <img src="../docs/menu/ru/offset.png" alt="A1 G1" width="312"></p>

При выбранной плёнке и автоматическом балансе белого в верхней правой ячейке доступны четыре режима. F-AWB сохраняет тон плёнки, AWB использует автоматику камеры, A-AWB сохраняет оттенок освещения. Фиксированное значение для 800T равно 3200 K, для остальных пяти — D55. Ручной баланс и вспышка имеют приоритет.

SET → Ещё → Сдвиг ББ. По горизонтали синий B и янтарный A, по вертикали зелёный G и пурпурный M. От нуля по девять шагов в каждую сторону. SET сохраняет, MENU отменяет.

От центра сместитесь на шаг к янтарному цвету и на шаг к зелёному. Сохраните и проверьте значение A1 G1 в дополнительных настройках.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### EXIF объектива

<p><img src="../docs/menu/ru/lens.png" alt="EXIF объектива" width="312"> <img src="../docs/menu/ru/paired.png" alt="DNG + JPG" width="312"></p>

SET → Ещё → EXIF объектива. Включите запись, выберите марку, фокусное расстояние, максимальную диафрагму и код, нажмите SET. Данные объектива, распознанного камерой, имеют приоритет. Ручной ввод дополняет метаданные JPG и DNG без изменения 6-битной кодировки.

Можно записать один объектив без кода. Вернув распознаваемый объектив, проверьте фокусное расстояние в INFO. Некоторые программы предпочитают служебные поля Leica. Отображение в Camera Raw и Photoshop не проверено.

**Check-Photo.html**  
Выберите исходный JPG или DNG либо оба файла одного кадра. Считываются только первые 2 МиБ. Некоторые программы предпочитают коды Leica. Сравните стандартные поля с настройками камеры.

Здесь показаны стандартные поля объектива из JPG и DNG одного кадра в симуляторе. Максимальная диафрагма характеризует объектив. По ней нельзя узнать диафрагму при съёмке.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Выбор версии

Выберите Lite, если привыкли к заводскому управлению, часто снимаете в DNG и иногда хотите плёночный JPEG. Полная версия v3.31 предлагает 60 плёнок, режим рулона и HDR JPEG.

| Функция | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Плёнки | Нет | 6 | 60 |
| Рулон | Нет | Нет | 24 / 36 |
| Избранное | Нет | Нет | 4 |
| HDR JPEG | Нет | Нет | Да |
| Зерно | Нет | По плёнке | Вручную |
| ББ плёнки | - | 4 | 4 |
| SET | Штатное меню | Сетка 3 × 3 | Сетка 3 × 3 |
| Нижняя строка INFO | Штатное меню | Свои карточки × 3 | Свои карточки × 3 |
| EXIF объектива | Определение | Сначала камера | Временная замена |
| DNG / JPG | Да | Да | Да |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Сравнение функций · PDF](../Manuals/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9/Darkroom-9-Lite-V1.11-Feature-Comparison-ru.pdf)

## Установка и возврат

Для Leica M9, M9-P и M-E (Typ 220). Не устанавливайте на M-E (Typ 240), M Monochrom и другие модели. При обновлении возможны потеря данных и отказ запуска. Проверка подтверждает только целостность файла.

**Версия и камера**  
Заводская версия имеет номер 1.216. У Lite своя нумерация, при обновлении отображается 1.110. Если видите другой номер или нет запроса подтверждения, остановитесь.

Закончите виртуальную плёнку в полной версии. Сохраните фотографии и настройки, отключите USB и полностью зарядите аккумулятор. Отдельно сохраните проверенную заводскую прошивку 1.216. Используйте надёжную карту SDHC, желательно на 8-32 ГБ. При форматировании все данные на карте стираются.

### Проверка без сети

Сохраните оба ZIP и список контрольных сумм в одной папке. Проверьте оба архива до распаковки. Камере нужен только файл UPD из архива прошивки.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**Отпечаток открытого ключа · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

Распакуйте архив и выберите M9-1_110.UPD в Start.html. После проверки скопируйте только этот файл без переименования в корень карты рядом с DCIM. Проверьте копию и сверьте отпечаток открытого ключа с независимым источником. Если проверка не удалась, остановитесь.

Сохраните исходное имя файла. Не копируйте в корень карты ZIP, распакованные папки или другие обновления.

### Обновление камеры

Безопасно извлеките карту, вставьте в выключенную камеру, закройте крышку и включите питание. Проверьте 1.110 и отмените при несоответствии. Нажмите Вправо для выбора Yes и подтвердите кнопкой SET. Не отключайте питание, не открывайте крышку и не вынимайте карту. Дождитесь сообщения об успехе, выключите камеру и дождитесь выключения красного индикатора. Выньте карту и аккумулятор, через 10 секунд вставьте только аккумулятор. Включите камеру и проверьте Darkroom 9Lite V1.110 в MENU → Система → Версия ПО.

### После перезапуска

При первом переходе с полной версии v3.31 сохраняются язык и вручную заданный объектив. Имитация плёнки отключается. При необходимости снова выберите плёнку и баланс белого. Перед съёмкой проверьте формат файла.

Выберите DNG + JPG. Снимите кадр без имитации, затем при той же экспозиции с Kodak Gold 200. Сравните JPG и сохраните DNG для обработки.

### Возврат к заводской версии

> **После прерывания обновления камера может перестать читать прошивку. Наличие заводского файла не гарантирует восстановление.**

Перед возвратом сохраните данные и отключите имитацию плёнки. В SET → Ещё → EXIF объектива отключите запись, очистите марку, максимальную диафрагму и четыре знака кода, установите 50 mm и нажмите SET. Выберите язык English и выключите камеру обычным способом. Заводская версия не читает добавленную запись объектива.

Перед повторным использованием карты уберите с неё файл UPD. Для возврата к проверенной заводской версии 1.216 используйте отдельную карту и следуйте инструкции Leica. Если камера не запускается или файл не распознан, остановитесь и обратитесь в сервис. Не переименовывайте файл для принудительной установки.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## Все руководства · 11

| Язык | GitHub | Сайт проекта | Установка и работа · PDF | Сравнение функций · PDF |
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

[22 PDF · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Содержание](../Manuals/README.md) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

## Объём проверки

Y.Zhang проверил прошивку на камере Leica M9. Модели M9-P и M-E (Typ 220) используют ту же прошивку Leica 1.216. Отдельных результатов испытаний V1.11 на этих двух камерах пока нет.

На сайте и в руководстве показаны экраны симулятора. Примеры позволяют сравнить обработку одного изображения. Реакцию сенсора и плёнки нужно проверить в реальной съёмке.

[Объём проверки](../Firmware/VERIFICATION.md) · [Описание выпуска](../CHANGELOG.md)

## Обратная связь

Укажите версию прошивки, модель карты SD, формат файла и кратчайшую последовательность действий для воспроизведения проблемы. Удалите личные данные из примеров.

[Сообщить о проблеме](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Благодарности

Благодарим ROIKIMI (LiJianle) за Pro Max v1.3, послужившую основой для Darkroom 9.

## Условия использования

Независимая прошивка Y.Zhang. Автор не связан с Leica. Бесплатно для личного некоммерческого использования.

[Условия использования](../LICENSE) · [Благодарности](../Legal/CREDITS.md)
