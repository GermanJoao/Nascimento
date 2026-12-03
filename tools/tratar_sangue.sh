#!/usr/bin/env bash
# ============================================================================
#  TRATAR O SANGUE — deixa o "Bloodsplatter FX Pack" mais escuro e mais gore
# ============================================================================
#
#  O pacote original (BlueRoseSonata, CC-BY 4.0) é vermelho vivo e chapado,
#  com cara de desenho. Este script:
#    1. troca o vermelho por sangue escuro (quase preto nas partes finas,
#       carmim fundo nas partes grossas);
#    2. quebra a cor chapada com manchas e granulado (parece coágulo);
#    3. escurece a borda de cada mancha (sangue secando) e deixa ela menos lisa;
#    4. põe uns pontinhos de brilho úmido bem fracos;
#    5. tira o fundo preto: as manchas saem TRANSPARENTES (dá pra pôr em cima
#       de qualquer cenário, sem modo de mistura especial).
#
#  Saídas: assets/efeitos/sangue_*.png (1280×720)
#
#  Precisa: ImageMagick e o zip original em
#  ~/Documentos/Projeto/apocrifo-referencias/BlueRoseSonata Blood FX Pack.zip
#
#  Para usar:  bash tools/tratar_sangue.sh
# ============================================================================
set -euo pipefail

# ------------------------------------------------------------------ ajustes
ZIP="$HOME/Documentos/Projeto/apocrifo-referencias/BlueRoseSonata Blood FX Pack.zip"
PALETA=('#0c0302' '#260605' '#420b08' '#5a100b' '#6c160f')  # fino → grosso
ESCURIDAO=85     # menor = mais escuro no geral (%)
BRILHO=0.15      # brilho úmido (0 = nenhum)
ASPEREZA=2       # quanto a borda das manchas fica irregular (px)

# ------------------------------------------------------------------ caminhos
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$RAIZ/assets/efeitos"
unzip -oqj "$ZIP" '*/blood*.png' -x '*_big.png' -d "$TMP"
cd "$TMP"

convert "${PALETA[@]/#/xc:}" +append -filter Triangle -resize 256x1! paleta.png

for SRC in blood*.png; do
  NOME="sangue_${SRC#blood}"
  W=$(identify -format %w "$SRC"); H=$(identify -format %h "$SRC")
  # quanto de sangue tem em cada ponto (vem do vermelho do original)
  convert "$SRC" -alpha off -channel R -separate +channel -level 3%,55% \
    -spread $ASPEREZA -blur 0x0.7 alfa.png
  convert alfa.png -blur 0x6 grosso.png
  # variação: manchas grandes + granulado fino
  convert -seed 7 -size ${W}x$H plasma:fractal -colorspace gray -blur 0x2 -level 30%,70% +level 45%,100% manchas.png
  convert -seed 11 -size ${W}x$H xc: +noise Random -colorspace gray -blur 0x3 -level 35%,65% grao.png
  convert manchas.png grao.png -compose overlay -composite variacao.png
  # cor
  convert grosso.png variacao.png -compose multiply -composite -level 0,${ESCURIDAO}% paleta.png -clut cor.png
  # borda secando (mais escura)
  convert alfa.png -morphology EdgeIn Disk:3 -blur 0x1 -level 0,60% -negate borda.png
  convert cor.png borda.png -compose multiply -composite cor2.png
  # brilho úmido
  convert grao.png -level 88%,100% grosso.png -compose multiply -composite -evaluate multiply $BRILHO brilho.png
  convert cor2.png brilho.png -compose plus -composite alfa.png -alpha off -compose copyopacity -composite \
    -define png:compression-level=9 "$RAIZ/assets/efeitos/$NOME"
  echo "ok: assets/efeitos/$NOME"
done
