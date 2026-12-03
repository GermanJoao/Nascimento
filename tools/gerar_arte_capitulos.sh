#!/usr/bin/env bash
# ============================================================================
#  GERAR A ARTE DOS CAPÍTULOS — SVG (gen_capitulos.py) + pintura (pintar_cenario.mjs)
# ============================================================================
#  Precisa do jogo rodando em http://localhost:8080 (o pintor usa o Firefox).
#  Para refazer só um arquivo:  node tools/pintar_cenario.mjs objects/berco.svg
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")"
python3 gen_capitulos.py
cd ..
node tools/pintar_cenario.mjs \
  backgrounds/bg_bathroom.svg backgrounds/bg_parents_room.svg backgrounds/bg_attic.svg backgrounds/bg_sub_basement.svg \
  objects/porta_pais.svg objects/cordinha_alcapao.svg objects/escada_sotao.svg objects/buraco_parede.svg \
  objects/pia.svg objects/vaso.svg objects/banheira.svg \
  objects/cama_casal.svg objects/berco.svg objects/comoda.svg objects/guarda_roupa_pais.svg \
  objects/caixas_sotao.svg objects/bau.svg objects/altar_vigilia.svg objects/cadeiras_vigilia.svg \
  objects/mae_pendurada.svg \
  interface/itens/grampo.svg interface/itens/fosforos.svg interface/itens/vara.svg \
  interface/itens/pe_de_cabra.svg interface/itens/lencois.svg
