#!/usr/bin/env bash
# ============================================================================
#  MANCHAS DE SANGUE PARA O CENÁRIO — recortes dos quadros de assets/efeitos/
# ============================================================================
#  Os sangue_*.png são quadros de tela cheia (relances). Para pôr sangue numa
#  parede ou no teto precisa de uma mancha solta, sem borda reta: este script
#  recorta pedaços e apaga as bordas com um degradê redondo.
#  Saída: assets/efeitos/mancha_1.png … mancha_4.png
#  Uso: bash tools/recortar_manchas.sh
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")/../assets/efeitos"
recorta() { # origem  largura altura x y  saída  [borda: 30 = só a beirada some, 80 = some bem antes]
  local src=$1 w=$2 h=$3 x=$4 y=$5 out=$6 borda=${7:-30}
  convert "$src" -crop "${w}x${h}+${x}+${y}" +repage \
    \( -size "${w}x${h}" radial-gradient:white-black -level 0%,${borda}% \) \
    \( -clone 0 -alpha extract \) -delete 0 \
    -compose multiply -composite /tmp/_mascara_$$.png
  convert "$src" -crop "${w}x${h}+${x}+${y}" +repage /tmp/_mascara_$$.png \
    -alpha off -compose copy_opacity -composite "$out"
  rm -f /tmp/_mascara_$$.png
}
recorta sangue_splat.png 320 300 930 300 mancha_1.png        # gota grande com respingos
recorta sangue_splat.png 260 240 590 400 mancha_2.png        # gota redonda
recorta sangue_slash_heavy.png 420 420 430 150 mancha_3.png 85  # rasgo
recorta sangue_spray.png 420 420 430 150 mancha_4.png 85        # borrifo
echo "manchas prontas"
