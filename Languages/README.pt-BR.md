# Darkroom 9Lite V1.11

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](../Languages/README.zh-TW.md) · [日本語](../Languages/README.ja.md) · [Deutsch](../Languages/README.de.md) · [Français](../Languages/README.fr.md) · [Italiano](../Languages/README.it.md) · [Español](../Languages/README.es.md) · [Русский](../Languages/README.ru.md) · [한국어](../Languages/README.ko.md) · **Português (Brasil)**

**Firmware leve para Leica M9, M9-P e M-E (Typ 220)**  
Y.Zhang · **Testado em uma Leica M9 por Y.Zhang**

O Darkroom 9Lite é uma versão mais leve do Darkroom 9 v3.31. Preserva os controles familiares da M9 e facilita as fotos do dia a dia.

Os menus cinza e a moldura vermelha continuam familiares. Use SET para ajustar a captura e INFO para conferir a lente e o espaço livre. Escolha entre seis filmes para os seus JPEG a qualquer momento.

**[Site do projeto](https://yifanzhang828.github.io/Darkroom-9Lite/pt-BR.html)** · [Instalação e uso · PDF](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Installation-and-Use-pt-BR.pdf) · [Comparação de recursos · PDF](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Feature-Comparison-pt-BR.pdf) · [Todos os manuais · ZIP](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip)

**[↓ Baixar firmware · V1.11](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip)** · [Notas da versão](https://github.com/YifanZhang828/Darkroom-9Lite/releases/tag/v1.11) · [SHA-256](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt) · [Verificação offline](../Firmware/VERIFICATION.md)

<p><img src="../docs/menu/pt-BR/set.png" alt="Início rápido" width="256"> <img src="../docs/menu/pt-BR/info.png" alt="Kodak Gold 200" width="256"> <img src="../docs/menu/pt-BR/home.png" alt="Menu" width="256"></p>

Telas do simulador · 320 × 240 · Português (Brasil)

## V1.11 · Três modos no seletor

S mantém SET, INFO e os filmes do Lite. C usa os menus e o processamento da versão 1.216 com reprodução. O símbolo do temporizador ativa M9D sem revisão automática. PLAY mostra um aviso breve.

C e M9D desativam filme, grão, ajuste fino do balanço de branco, DR, corte, data e EXIF de lente personalizado. S restaura os ajustes do Lite.

Em MENU escolha disparo único, 2 s, 12 s ou contínuo. Em S abra primeiro os ajustes de captura. A seleção é compartilhada. Ao iniciar a frio, volta ao disparo único. Manter pressionado solicita até oito fotos. Aguarde o fim da gravação antes de mudar.

**V1.110 · As sombras preservam mais detalhes, os meios-tons têm menos contraste e as altas luzes ganham transições suaves. As cores vivas ficam mais discretas sem perder o caráter de cada filme. Os seis filmes foram ajustados. O HDF exige menos cálculos. Os dados brutos do DNG e a impressão de data da V1.10 permanecem iguais.**

### O efeito do filme permanece visível ao ampliar

Ao ampliar a foto ou percorrê-la durante a gravação, o efeito daquela imagem continua visível. Isso vale para os seis filmes em JPG e DNG + JPG. Se a prévia parecer desfocada, espere a luz do cartão apagar, passe para outra foto e volte à anterior. A reprodução em DNG puro ou com a simulação desligada continua igual.

Testado em uma Leica M9 por Y.Zhang. A M9-P e a M-E (Typ 220) usam o mesmo firmware Leica 1.216. Ainda não há resultados de testes separados da V1.11 nesses dois corpos.

## Início rápido

### SET

SET mostra nove opções. Esquerda e Direita percorrem a linha em ciclo. Cima e Baixo mantêm a coluna. A roda avança uma posição de cada vez. SET confirma e MENU cancela. Compensação de −3 a +3 EV em passos de um terço.

| ISO | Comp. EV | WB |
| --- | --- | --- |
| Saturação | Contraste | Nitidez |
| Arquivo | Proporção | Mais |

A linha central ajusta saturação, contraste e nitidez, com os mesmos valores de MENU → Imagem e arquivo. Escolha JPG ou DNG + JPG para ver o resultado. A simulação não altera os pixels brutos do DNG.

Pressione SET para editar. Desative a simulação para ajustar saturação e contraste. A nitidez continua disponível com o filme ativado.

<p><img src="../docs/menu/pt-BR/more.png" alt="Mais" width="312"> <img src="../docs/menu/pt-BR/locked.png" alt="Ajustes JPEG" width="312"></p>

### INFO

INFO mostra velocidade, ISO, exposição, distância focal e espaço restante. -- indica ausência de leitura. Pressione Baixo e use Esquerda e Direita na linha inferior. Configure as três opções em MENU → Tela e revisão → Layout INFO. Após um aviso do cartão, confira os arquivos salvos.

<p><img src="../docs/menu/pt-BR/layout.png" alt="INFO × 3" width="312"></p>

> **Alerta do cartão**  
> Se aparecer um alerta de gravação, espere a luz vermelha apagar antes de conferir os arquivos. Talvez só o JPG ou o DNG tenha sido salvo. Não retire o cartão nem a bateria durante a gravação.

### MENU

MENU abre seis grupos. SET ou Direita abre o grupo e MENU volta um nível. Em Estilo de imagem, pressione Direita para escolher o filme. O idioma fica em Câmera.

MENU → Sistema → Mapear pixels. A moldura vermelha indica o cursor, e o ponto branco mostra a opção ativa. Pressione MENU para cancelar. Mover o cursor não inicia a detecção. A limpeza do sensor é uma função separada.

<p><img src="../docs/menu/pt-BR/notice-ready.png" alt="Mapear pixels" width="312"> <img src="../docs/menu/pt-BR/version.png" alt="Firmware" width="312"></p>

## Simulação de filme

`SET → Mais → Simulação de filme`

SET → Mais → Simulação de filme oferece seis opções. A granulação acompanha o filme e some ao desativá-lo. O filme define saturação, contraste e otimização da faixa dinâmica. A nitidez continua ajustável. Não há favoritos, carregamento de rolo nem bloqueio de reprodução.

| Simulação de filme | Grão | Balanço fixo | Dicas de captura |
| --- | --- | --- | --- |
| Kodak Gold 200 | Grão médio | D55 | Amarelos e vermelhos quentes para as ruas no fim da tarde. Compare as paredes ao lado dos letreiros com a foto sem simulação. |
| Kodak Portra 400 | Grão médio | D55 | Cores suaves para retratos e luz delicada. Observe a transição das letras iluminadas para a parede escura. |
| CineStill 800T | Grão médio | 3200 K | Feito para luz de tungstênio. À noite, observe o halo vermelho ao redor dos letreiros claros. O balanço fixo é de 3200 K. |
| Fujifilm Velvia 50 | Grão fino | D55 | Grão fino e cores saturadas para paisagens. Observe o néon vermelho e azul e preserve os detalhes das cores intensas. |
| Kodak Tri-X 400 | Grão grosso | D55 | Preto e branco com grão evidente. Procure os tons médios nas paredes e nas pessoas entre luz e sombra. |
| GR Hi-Contrast B&W | Grão grosso | D55 | Pretos profundos e grão forte para silhuetas. Esse estilo digital de alto contraste aparece no EXIF como RICOH GR Moriyama. |

### Uma cena, seis filmes

O simulador do Lite gerou estes JPEG em ISO 640 a partir da mesma foto colorida de Hong Kong, em domínio público. Compare os tons e o contraste. O grão e a resposta do sensor real podem variar.

| Kodak Gold 200 | Kodak Portra 400 | CineStill 800T |
| --- | --- | --- |
| <img width="272" alt="Kodak Gold 200" src="../docs/sample/m9-13.jpg"> | <img width="272" alt="Kodak Portra 400" src="../docs/sample/m9-10.jpg"> | <img width="272" alt="CineStill 800T" src="../docs/sample/m9-02.jpg"> |

| Fujifilm Velvia 50 | Kodak Tri-X 400 | GR Hi-Contrast B&W |
| --- | --- | --- |
| <img width="272" alt="Fujifilm Velvia 50" src="../docs/sample/m9-23.jpg"> | <img width="272" alt="Kodak Tri-X 400" src="../docs/sample/m9-29.jpg"> | <img width="272" alt="GR Hi-Contrast B&amp;W" src="../docs/sample/m9-37.jpg"> |

[Ampliar](https://yifanzhang828.github.io/Darkroom-9Lite/pt-BR.html#film) · [Desativado · JPEG](../docs/sample/m9-00.jpg) · [Hong Kong night street 2 · Wilfredo Rodríguez · CC0](https://commons.wikimedia.org/wiki/File:Hong_Kong_night_street_2.jpg)

### Balanço de branco

<p><img src="../docs/menu/pt-BR/wb.png" alt="WB do filme" width="312"> <img src="../docs/menu/pt-BR/offset.png" alt="A1 G1" width="312"></p>

Com filme e balanço automático, a opção superior direita oferece quatro modos. F-AWB preserva o tom do filme, AWB usa o sistema da câmera e A-AWB mantém a luz ambiente. O modo fixo usa 3200 K para 800T e D55 para os outros cinco. Balanço manual e flash têm prioridade.

SET → Mais → Ajuste de WB. Esquerda e Direita ajustam azul B e âmbar A. Cima e Baixo ajustam verde G e magenta M. São nove passos do zero em cada direção. SET salva e MENU cancela.

A partir do centro, avance um passo em direção ao âmbar e um em direção ao verde. Salve e confira A1 G1 em Mais.

`F-AWB · AWB · A-AWB · D55 / 3200 K` · [WB-6.csv](../Firmware/WB-6.csv)

### EXIF da lente

<p><img src="../docs/menu/pt-BR/lens.png" alt="EXIF da lente" width="312"> <img src="../docs/menu/pt-BR/paired.png" alt="DNG + JPG" width="312"></p>

SET → Mais → EXIF da lente. Ative a gravação, escolha marca, distância focal, abertura máxima e código e pressione SET. O reconhecimento da câmera tem prioridade. A entrada manual complementa os metadados JPG e DNG sem alterar a codificação de 6 bits.

É possível cadastrar uma lente sem código. Ao voltar a uma lente reconhecida, confira a distância focal em INFO. Alguns programas priorizam as notas da Leica. A exibição no Camera Raw e no Photoshop ainda não foi verificada.

**Check-Photo.html**  
Escolha um JPG ou DNG original ou os dois da mesma foto. Apenas os primeiros 2 MiB são lidos. Alguns programas priorizam os códigos Leica. Confira os campos padrão também na câmera.

Estes campos padrão são do JPG e do DNG de uma mesma foto simulada. A abertura máxima é uma especificação da lente. Ela não informa a abertura usada na foto.

| EXIF | JPG | DNG |
| --- | --- | --- |
| LensMake | CONTAX | CONTAX |
| LensModel | CONTAX G 16mm f/8 | CONTAX G 16mm f/8 |
| FocalLength | 16 mm | 16 mm |
| MaxApertureValue | f/8 | f/8 |

## Escolha da edição

Escolha o Lite se prefere controles familiares, fotografa muito em DNG e às vezes quer JPEG com aparência de filme. A versão completa v3.31 oferece 60 filmes, modo de rolo e JPEG HDR.

| Recurso | Leica 1.216 | Lite V1.11 | Darkroom 9 v3.31 |
| --- | --- | --- | --- |
| Filmes | Não | 6 | 60 |
| Rolo de filme | Não | Não | 24 / 36 |
| Favoritos | Não | Não | 4 |
| HDR JPEG | Não | Não | Sim |
| Grão | Não | Conforme o filme | Manual |
| WB do filme | - | 4 | 4 |
| SET | Menu original | Grade 3 × 3 | Grade 3 × 3 |
| Linha inferior INFO | Menu original | Cartões à escolha × 3 | Cartões à escolha × 3 |
| EXIF da lente | Detecção | Câmera primeiro | Troca temporária |
| DNG / JPG | Sim | Sim | Sim |

[Darkroom 9 v3.31](https://github.com/YifanZhang828/Darkroom-9/releases/tag/v3.31) · [Comparação de recursos · PDF](../Manuals/Portugu%C3%AAs%20%28Brasil%29/Darkroom-9-Lite-V1.11-Feature-Comparison-pt-BR.pdf)

## Instalação e restauração

Para Leica M9, M9-P e M-E (Typ 220). Não instale na M-E (Typ 240), na M Monochrom ou em outros modelos. A atualização pode causar perda de dados ou impedir a inicialização. A verificação confirma apenas a integridade do arquivo.

**Versão e câmera**  
A versão de fábrica é 1.216. O Lite tem numeração própria e mostra 1.110 na atualização. Pare se aparecer outro número ou se a tela de confirmação não surgir.

Termine o rolo virtual da versão completa. Faça uma cópia das fotos e dos ajustes, desconecte o cabo USB e carregue totalmente a bateria. Guarde à parte o firmware original 1.216 verificado. Use um cartão SDHC confiável, de preferência de 8 a 32 GB. A formatação apaga todo o conteúdo do cartão.

### Verificação offline

Salve os dois arquivos ZIP e a lista de verificação na mesma pasta. Verifique os dois arquivos antes de extrair. A câmera usa apenas o UPD do ZIP do firmware.

[Darkroom-9-Lite-V1.11-Firmware.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Firmware.zip) · [Darkroom-9-Lite-V1.11-Manuals.zip](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-Manuals.zip) · [Darkroom-9-Lite-V1.11-SHA256SUMS.txt](https://github.com/YifanZhang828/Darkroom-9Lite/releases/download/v1.11/Darkroom-9-Lite-V1.11-SHA256SUMS.txt)

```text
sha256sum -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
shasum -a 256 -c Darkroom-9-Lite-V1.11-SHA256SUMS.txt
```

**M9-1_110.UPD · 9,536,700 B · SHA-256**

`f74238b1d30b261baea16783cb8784e1c024f9c28b66bc9b91e113575fb1859d`

**Impressão da chave pública · Ed25519 · SHA-256**

`805a921fd92e1288f72b122d29a0d712c0f9f1e37948437c1158d2245433af04`

Extraia o pacote e selecione M9-1_110.UPD em Start.html. Após a verificação, copie apenas esse arquivo, com o nome original, para a raiz do cartão, ao lado de DCIM. Verifique a cópia e compare a impressão digital da chave pública com uma fonte independente. Se a verificação falhar, pare.

Mantenha o nome original. Não copie ZIP, pastas extraídas nem outras atualizações para a raiz do cartão.

### Atualizar a câmera

Ejete o cartão, insira-o com a câmera desligada, feche a base e ligue a câmera. Confira 1.110 e cancele em caso de dúvida. Selecione Yes com Direita e pressione SET. Não interrompa a alimentação, não abra a base nem retire o cartão. Após a mensagem de sucesso, desligue e espere a luz vermelha apagar. Retire o cartão e a bateria, aguarde 10 segundos e recoloque apenas a bateria. Reinicie e confira Darkroom 9Lite V1.110 em MENU → Sistema → Firmware.

### Após reiniciar

Na primeira mudança da versão completa v3.31, o idioma e a lente cadastrada são mantidos e a simulação é desativada. Se quiser, escolha novamente o filme e o balanço de branco. Confira o formato antes de fotografar.

Selecione DNG + JPG. Fotografe sem simulação e depois com Kodak Gold 200 na mesma exposição. Compare os JPG e guarde os DNG para edição.

### Restaurar o original

> **Após uma interrupção a câmera pode deixar de ler o firmware. Ter o arquivo original não garante a recuperação.**

Antes de restaurar, faça backup e desative a simulação. Em SET → Mais → EXIF da lente desative a gravação, apague a marca, a abertura máxima e os quatro caracteres do código, ajuste para 50 mm e pressione SET. Mude para English e desligue normalmente. A versão original não lê esse registro.

Remova o UPD antes de reutilizar o cartão. Para restaurar o firmware original 1.216 verificado, use outro cartão e siga as instruções da Leica. Se a câmera não iniciar ou não reconhecer o arquivo, pare e contate a assistência técnica. Nunca renomeie o arquivo para forçar a instalação.

[Leica 1.216 · M9-1_216.UPD](https://leica-camera.com/sites/default/files/m9-1_216.upd)  
SHA-256 · `c3d30d7124abe6a3674cf2095719c178454b8773b1454cb70cf54ae468024da4`

## Todos os manuais · 11

| Idioma | GitHub | Site do projeto | Instalação e uso · PDF | Comparação de recursos · PDF |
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

## Testes realizados

Testado em uma Leica M9 por Y.Zhang. A M9-P e a M-E (Typ 220) usam o mesmo firmware Leica 1.216. Ainda não há resultados de testes separados da V1.11 nesses dois corpos.

O site e o manual mostram telas do simulador. Os exemplos comparam o processamento da mesma imagem. A resposta do sensor e do filme deve ser verificada em fotos reais.

[Testes realizados](../Firmware/VERIFICATION.md) · [Notas da versão](../CHANGELOG.md)

## Comentários

Informe a versão da câmera, o modelo do cartão SD, o formato do arquivo e o menor conjunto de passos que reproduz o problema. Remova dados pessoais dos exemplos.

[Relatar um problema](https://github.com/YifanZhang828/Darkroom-9Lite/issues)

## Agradecimentos

Agradecemos a ROIKIMI (LiJianle) pelo Pro Max v1.3, que serviu de base para o Darkroom 9.

## Termos de uso

Firmware independente de Y.Zhang, sem vínculo com a Leica. Gratuito para uso pessoal não comercial.

[Termos de uso](../LICENSE) · [Agradecimentos](../Legal/CREDITS.md)
