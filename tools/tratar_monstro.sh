#!/usr/bin/env bash
# ============================================================================
#  TRATAR O MONSTRO — deixa a cabeça do "Monsters FreeDemo Pack" no estilo do jogo
# ============================================================================
#
#  A arte original (de @alekspunk12) é bem mais realista e vermelha que o resto
#  do jogo. Este script:
#    1. puxa as cores para a paleta do jogo (sépia + sangue velho),
#       tira o brilho de "plástico" e simplifica um pouco os tons;
#    2. passa a textura de papel velho por cima (a mesma dos documentos);
#    3. gera a APARIÇÃO: tela cheia, escura, a cabeça de ponta-cabeça saindo
#       do escuro (como se pendurada no teto), só os olhos e os dentes com luz.
#       Ela é para aparecer RÁPIDO (um piscar), que é onde ela funciona melhor.
#
#  Saídas:
#    assets/characters/adao/adao_cabeca.png   cabeça tratada, fundo transparente
#    assets/efeitos/adao_aparicao.jpg         o quadro da aparição (1280×720)
#
#  Precisa: ImageMagick (comando "convert") e o zip original guardado em
#  ~/Documentos/Projeto/apocrifo-referencias/Monsters_FreeDemo_Pack.zip
#  (o zip NÃO vai pro GitHub: a licença não deixa redistribuir o pacote).
#
#  Para usar:  bash tools/tratar_monstro.sh
#  Ajustes fáceis estão nas variáveis logo abaixo.
# ============================================================================
set -euo pipefail

# ------------------------------------------------------------------ ajustes
ZIP="$HOME/Documentos/Projeto/apocrifo-referencias/Monsters_FreeDemo_Pack.zip"
ORIGINAL="Monsters_FreeDemo/PENUP_20261117_161132_050059.png"  # a versão colorida
PALETA=('#0c0604' '#2a100b' '#5c1d15' '#8a4a32' '#b89870' '#e0d2b0')  # escuro → claro
QUANTO_DO_ORIGINAL=35   # % da cor original que sobra (0 = só a paleta do jogo)
TAMANHO_NA_APARICAO=520 # largura da cabeça no quadro da aparição (px)
CLAREZA_DO_ROSTO=62     # menor = rosto mais claro na aparição (%)

# ------------------------------------------------------------------ caminhos
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$RAIZ/assets/characters/adao" "$RAIZ/assets/efeitos"
unzip -oqj "$ZIP" "$ORIGINAL" -d "$TMP"
SRC="$TMP/$(basename "$ORIGINAL")"
cd "$TMP"

# ------------------------------------------------- 1. cor no estilo do jogo
convert "${PALETA[@]/#/xc:}" +append -filter Triangle -resize 256x1! paleta.png
convert "$SRC" -resize 650x -alpha extract alfa.png
convert "$SRC" -resize 650x -alpha off -colorspace gray -median 2 -level 0%,95%,1.15 paleta.png -clut so_paleta.png
convert "$SRC" -resize 650x -alpha off -modulate 90,55,98 original_suave.png
convert so_paleta.png original_suave.png -compose blend -define compose:args=$QUANTO_DO_ORIGINAL -composite -posterize 10 cor.png
convert "$SRC" -resize 650x -alpha off -colorspace gray -blur 0x1.5 -edge 1 -negate -level 70%,100% contorno.png
convert "$RAIZ/assets/textures/papel_velho.jpg" -resize 650x1200^ -gravity center \
  -extent "$(identify -format %wx%h cor.png)" -colorspace gray -level 30%,100% papel.png
convert cor.png contorno.png -compose multiply -composite papel.png -compose softlight -composite \
  alfa.png -alpha off -compose copyopacity -composite "$RAIZ/assets/characters/adao/adao_cabeca.png"

# ------------------------------------------------------------ 2. a aparição
W=$TAMANHO_NA_APARICAO
convert "$RAIZ/assets/characters/adao/adao_cabeca.png" -flip -resize ${W}x cab.png
H=$(identify -format %h cab.png)
# as bordas e o pescoço somem no escuro
convert -size ${W}x$H xc:black -fill white \
  -draw "ellipse $((W/2)),$((H*62/100)) $((W*46/100)),$((H*40/100)) 0,360" -blur 0x45 elipse.png
convert cab.png -alpha extract elipse.png -compose multiply -composite mascara.png
# luz vindo de baixo
convert -size ${W}x$H gradient:'#303030'-'#ffffff' luz.png
convert cab.png -alpha off luz.png -compose multiply -composite mascara.png -compose copyopacity -composite \
  -channel RGB -level 0,${CLAREZA_DO_ROSTO}%,1.1 +channel cab_luz.png
# fundo: madeira quase preta, escurecendo nas bordas
convert "$RAIZ/assets/textures/veios_piso.png" -resize 1280x720^ -gravity center -extent 1280x720 \
  -colorspace gray -level 0,100%,0.6 -fill '#1a0f0a' -colorize 80% \
  \( -size 1280x720 radial-gradient:'#ffffff'-'#000000' \) -compose multiply -composite fundo.png
convert fundo.png cab_luz.png -gravity north -geometry +0-80 -compose over -composite \
  \( -size 1280x720 radial-gradient:'#ffffff'-'#1a1a1a' -level 0,100%,0.75 \) -compose multiply -composite \
  -attenuate 0.35 +noise gaussian -quality 88 "$RAIZ/assets/efeitos/adao_aparicao.jpg"

echo "ok: assets/characters/adao/adao_cabeca.png e assets/efeitos/adao_aparicao.jpg"
