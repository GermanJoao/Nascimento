#!/usr/bin/env python3
"""
Arte dos lugares e objetos novos do jogo completo (capítulos depois do Dia 1).

Gera os SVGs-fonte em tools/svg_originais/assets/... Para virar PNG com cara
de pintado (linhas tremidas, textura, granulado), rode depois:

    node tools/pintar_cenario.mjs backgrounds/bg_bathroom.svg ...

(ou simplesmente:  bash tools/gerar_arte_capitulos.sh  — faz as duas coisas)

Cômodos: banheiro, quarto dos pais, sótão, sala de baixo (vigília).
Objetos: móveis desses cômodos, porta do quarto dos pais e cordinha do
alçapão (corredor), buraco na parede do porão, ícones dos itens novos.
Tudo é provisório e pode ser trocado por desenho seu com o mesmo nome.
"""
import math
import os
import random
from svgkit import *

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
BG = os.path.join(ROOT, "backgrounds")
OBJ = os.path.join(ROOT, "objects")
ITENS = os.path.join(ROOT, "interface", "itens")

TINTA = 4  # espessura padrão do traço (mais grosso = mais "desenhado à mão")


def mancha_umida(x, y, rx, ry, cor, rnd, n=5):
    """Mancha irregular (umidade, sangue velho) com escorridos."""
    out = []
    for _ in range(n):
        out.append(ell(x + rnd.uniform(-rx * .5, rx * .5), y + rnd.uniform(-ry * .4, ry * .4),
                       rx * rnd.uniform(.4, .9), ry * rnd.uniform(.4, .9), cor, stroke=None, op=rnd.uniform(.25, .5)))
    for _ in range(n // 2 + 1):
        xx = x + rnd.uniform(-rx * .6, rx * .6)
        out.append(path(f"M {xx} {y} C {xx + 2} {y + ry} {xx - 2} {y + ry * 2} {xx + 1} {y + ry * rnd.uniform(2, 4)}",
                        stroke=cor, sw=rnd.uniform(2, 5), op=.45))
    return "".join(out)


def lampada_pendurada(x, comprimento=120):
    return (line(x, 0, x, comprimento, INK, 2.5)
            + path(f"M {x - 7} {comprimento} L {x + 7} {comprimento} L {x + 7} {comprimento + 10} L {x - 7} {comprimento + 10} Z", "#3a3020", sw=2)
            + ell(x, comprimento + 22, 12, 14, "#ffe2a8", sw=2.5)
            + ell(x, comprimento + 60, 260, 200, "url(#warm)", stroke=None, op=.5))


# ===========================================================================
# CENÁRIOS
# ===========================================================================

def banheiro():
    w = 1300
    rnd = random.Random(21)
    defs = common_defs() + (
        '<pattern id="azulejo" width="30" height="30" patternUnits="userSpaceOnUse">'
        + rect(0, 0, 30, 30, "#b8bca8", stroke=None) + rect(.5, .5, 29, 29, "none", stroke="#6a6c5c", sw=1.6)
        + rect(3, 3, 9, 4, "#ffffff", stroke=None, op=.12) + '</pattern>'
        + '<pattern id="chaoban" width="40" height="40" patternUnits="userSpaceOnUse">'
        + rect(0, 0, 40, 40, "#4a4c44", stroke=None) + rect(0, 0, 20, 20, "#5c5e54", stroke=None)
        + rect(20, 20, 20, 20, "#5c5e54", stroke=None) + '</pattern>'
    )
    b = [rect(0, 0, w, WALL_BOTTOM, "#5a6a58", stroke=None),
         rect(0, 210, w, WALL_BOTTOM - 210, "url(#azulejo)", stroke=None),
         line(0, 210, w, 210, INK, TINTA),
         stains(w, "#1a2014", seed=23, n=14)]
    # rejunte sujo
    for _ in range(30):
        x = rnd.uniform(0, w)
        b.append(rect(x, rnd.uniform(214, 420), rnd.uniform(2, 4), rnd.uniform(20, 60), "#3a3424", stroke=None, op=.35))
    b.append(crown(w, "#4a5444", "#141810"))
    # porta para o corredor
    b.append(door(120, 110, 250, color="#3a2a1c", dark="#261a10"))
    # espelho coberto com uma toalha
    b.append(rect(320, 100, 120, 150, "#2a2a24", sw=TINTA))
    b.append(path("M 310 92 L 450 92 L 446 210 C 420 230 400 196 380 222 C 360 246 340 210 314 232 Z", "#c8c0a8", sw=TINTA))
    b.append(path("M 330 110 C 336 150 332 190 338 220", stroke="#9a9078", sw=2, op=.8))
    b.append(path("M 410 104 C 404 150 412 180 406 214", stroke="#9a9078", sw=2, op=.8))
    # armarinho de remédios (porta entreaberta)
    b.append(rect(700, 140, 120, 140, "#d8d4c4", sw=TINTA))
    b.append(rect(708, 148, 104, 124, "#2a2620", sw=2))
    for k, c in enumerate(["#c84a3a", "#e8e0c8", "#6a8aa8", "#e8e0c8"]):
        b.append(rect(716 + k * 24, 236, 16, 30, c, sw=1.5, rx=3))
    b.append(rect(716, 170, 90, 6, "#8a8470", stroke=None))
    b.append(path("M 820 140 L 868 152 L 868 292 L 820 280 Z", "#cfcab8", sw=TINTA))
    b.append(rect(828, 160, 32, 100, "#8a9aa0", stroke=None, op=.35))
    # ganchos com toalhas
    for x in (520, 590):
        b.append(ell(x, 150, 5, 5, "#8a8a80", sw=2))
        b.append(path(f"M {x - 22} 150 L {x + 22} 150 L {x + 18} 250 C {x} 260 {x - 10} 244 {x - 20} 256 Z",
                      "#8a6a5a" if x == 520 else "#5a6a7a", sw=3))
    # janelinha alta, vidro canelado
    b.append(rect(1060, 60, 140, 70, "#2a2a24", sw=TINTA))
    b.append(rect(1068, 68, 124, 54, "#3a4a5a", sw=2))
    for x in range(1074, 1190, 10):
        b.append(line(x, 70, x, 120, "#5a6a7a", 3, .6))
    # mancha no teto em cima da banheira (o teto "sua")
    b.append(mancha_umida(1050, 40, 140, 40, "#3a160e", rnd, n=7))
    b.append(lampada_pendurada(640, 110))
    b.append(baseboard(w, "#8a8a7a", "#3a3a30"))
    b.append(rect(0, FLOOR_TOP, w, H - FLOOR_TOP, "url(#chaoban)", stroke=None))
    for y in range(FLOOR_TOP, H, 22):
        b.append(line(0, y, w, y, "#2a2a24", 1.2, .5))
    # ralo no meio do chão, com coisa escura em volta
    b.append(ell(700, 610, 34, 10, "#14120e", sw=3))
    for k in range(-2, 3):
        b.append(line(700 + k * 10, 603, 700 + k * 10, 617, "#6a6a60", 2.5))
    b.append(ell(700, 612, 80, 22, "#3a120c", stroke=None, op=.35))
    b.append(path("M 680 606 C 660 596 640 604 626 598", stroke="#1a0c08", sw=2, op=.7))
    b.append(room_shading(w))
    save(os.path.join(BG, "bg_bathroom.svg"), doc("".join(b), w, H, defs))


def quarto_dos_pais():
    w = 1700
    rnd = random.Random(31)
    defs = common_defs() + wallpaper_pattern("wpp", "#5a4650", "#3a2a34", "flowers", accent="#8a6a5a")
    b = [rect(0, 0, w, WALL_BOTTOM, "url(#wpp)", stroke=None), stains(w, "#1a1014", seed=33, n=16)]
    b.append(crown(w, "#4a3a3e", "#140c10"))
    # lambri baixo
    b.append(rect(0, 330, w, WALL_BOTTOM - 330, "#3a2a26", sw=TINTA))
    for x in range(20, w, 120):
        b.append(rect(x, 346, 96, 84, "none", stroke="#24180f", sw=3))
    b.append(door(120, 110, 250, color="#3a2418", dark="#24150e"))
    # retrato do casamento
    b.append(frame(520, 110, 130, 150, (
        ell(560, 170, 18, 22, "#d8c8b0", sw=2) + ell(612, 166, 16, 20, "#d8c8b0", sw=2)
        + path("M 536 260 L 544 196 L 578 196 L 586 260 Z", "#e8e4d8", sw=2)
        + path("M 594 260 L 598 192 L 628 192 L 634 260 Z", "#2a2a2a", sw=2)
        + ell(560, 166, 18, 10, "#3a2a1a", stroke=None, op=.0))))
    # os dois rostos raspados (alguém arranhou o vidro)
    for x in (560, 612):
        for k in range(5):
            b.append(line(x - 14 + k * 6, 152, x - 8 + k * 6, 186, "#e8e0d0", 1.5, .8))
    # janela tapada com tábuas e cortina
    b.append(window(860, 120, 160, 180, boarded=True, curtains=("#6a4a4a", "#4a2a2a"), seed=37))
    # espelho coberto com pano preto
    b.append(rect(1480, 90, 110, 200, "#2a1c14", sw=TINTA))
    b.append(path("M 1470 84 L 1600 84 L 1596 270 C 1570 300 1550 262 1530 296 C 1510 320 1494 280 1474 300 Z", "#14100e", sw=TINTA))
    # arandela
    b.append(path("M 1220 170 L 1252 170 L 1246 194 L 1226 194 Z", "#e8c890", sw=2.5)
             + ell(1236, 182, 40, 30, "url(#warm)", stroke=None, op=.8))
    # desenho de criança preso na parede, perto do berço (dois bonequinhos)
    b.append(rect(1010, 150, 90, 70, "#ece4d0", sw=2.5))
    b.append(ell(1040, 175, 8, 8, "none", stroke="#3a5a9a", sw=2) + line(1040, 183, 1040, 205, "#3a5a9a", 2))
    b.append(ell(1070, 175, 8, 8, "none", stroke="#c84a6a", sw=2) + line(1070, 183, 1070, 205, "#c84a6a", 2))
    b.append(path("M 1032 176 L 1048 192 M 1048 176 L 1032 192", stroke="#1a1a1a", sw=3))  # um deles riscado
    b.append(baseboard(w, "#3a2a22", "#1a100c"))
    b.append(floor_planks(w, "#3a2a20", "#22160e", "#140c08", seed=34))
    b.append(ell(700, 520, 420, 160, "#5a3a3a", stroke=None, op=.35))  # tapete gasto
    b.append(room_shading(w))
    save(os.path.join(BG, "bg_parents_room.svg"), doc("".join(b), w, H, defs))


def sotao():
    w = 1600
    rnd = random.Random(41)
    defs = common_defs() + (
        '<pattern id="tabuas" width="60" height="200" patternUnits="userSpaceOnUse">'
        + rect(0, 0, 60, 200, "#3a2c20", stroke=None) + line(0, 0, 0, 200, "#1a120c", 3)
        + line(30, 0, 30, 200, "#2a1e14", 1.5, .6) + ell(44, 120, 4, 7, "#24180e", stroke=None, op=.8) + '</pattern>'
    )
    b = [rect(0, 0, w, WALL_BOTTOM, "url(#tabuas)", stroke=None), stains(w, "#0a0604", seed=43, n=20)]
    # telhado inclinado: duas águas, cumeeira em x=800
    b.append(path(f"M 0 0 L 0 240 L 800 20 L {w} 240 L {w} 0 Z", "#0c0806", sw=TINTA))
    for k in range(0, 9):
        x0 = k * 100
        b.append(line(x0, 240 - x0 * 0.275, x0, WALL_BOTTOM, "#1a120c", 8, .7))
        x1 = w - k * 100
        b.append(line(x1, 240 - k * 100 * 0.275, x1, WALL_BOTTOM, "#1a120c", 8, .7))
    b.append(path(f"M 0 240 L 800 20 L {w} 240", stroke="#2a1c12", sw=22))
    b.append(path(f"M 0 240 L 800 20 L {w} 240", stroke=INK, sw=TINTA))
    # viga atravessada
    b.append(rect(0, 150, w, 26, "#4a3424", sw=TINTA))
    b.append(line(0, 160, w, 160, "#2a1c12", 2, .6))
    # claraboia na água direita, pregada com tábuas
    b.append(path("M 1040 150 L 1200 106 L 1200 196 L 1040 240 Z", "#2a2a3a", sw=TINTA))
    b.append(path("M 1050 156 L 1190 118 L 1190 188 L 1050 228 Z", "url(#nightsky)", sw=2))
    for k, (a, c) in enumerate([(.2, .1), (.55, .45), (.85, .8)]):
        y0 = 150 + (240 - 150) * a
        b.append(path(f"M 1030 {y0} L 1210 {y0 - 44} L 1210 {y0 - 30} L 1030 {y0 + 14} Z", "#5a4630", sw=2.5))
        b.append(ell(1040, y0 + 6, 2.5, 2.5, "#9a9a9a", sw=1) + ell(1200, y0 - 38, 2.5, 2.5, "#9a9a9a", sw=1))
    # massa de carne grudada na viga (sinal do Adão)
    cx = 1360
    b.append(path(f"M {cx - 90} 176 C {cx - 70} 120 {cx + 60} 110 {cx + 100} 176 C {cx + 70} 200 {cx - 60} 206 {cx - 90} 176 Z",
                  "#5a2018", sw=TINTA))
    for _ in range(9):
        x = cx + rnd.uniform(-70, 80)
        b.append(ell(x, rnd.uniform(140, 180), rnd.uniform(8, 20), rnd.uniform(6, 14), rnd.choice(["#7a2a20", "#3a100a", "#8a4a3a"]),
                     stroke="#1a0806", sw=1.5, op=.9))
    for _ in range(7):
        x = cx + rnd.uniform(-60, 70)
        l = rnd.uniform(40, 160)
        b.append(path(f"M {x} 190 C {x + 3} {190 + l * .4} {x - 3} {190 + l * .7} {x + 1} {190 + l}", stroke="#4a1810", sw=rnd.uniform(3, 7)))
        b.append(ell(x + 1, 190 + l + 4, 4, 6, "#4a1810", stroke=None))
    b.append(mancha_umida(cx, 260, 120, 30, "#2a0c08", rnd, n=6))
    # lampião morto pendurado
    b.append(line(520, 176, 520, 240, INK, 2) + rect(508, 240, 24, 34, "#3a3a30", sw=2.5))
    b.append(baseboard(w, "#2a1c12", "#100a06"))
    b.append(floor_planks(w, "#2a1e14", "#18100a", "#0c0806", seed=44))
    # alçapão aberto no chão (descida para o corredor)
    b.append(path("M 120 560 L 290 560 L 300 610 L 110 610 Z", "#030202", sw=TINTA))
    b.append(path("M 130 566 L 280 566", stroke="#4a3424", sw=6))
    for k in range(3):
        b.append(line(150 + k * 50, 566, 146 + k * 52, 610, "#3a2a1a", 5))
    # poeira no chão
    for _ in range(40):
        b.append(ell(rnd.uniform(0, w), rnd.uniform(FLOOR_TOP + 20, H), rnd.uniform(20, 60), rnd.uniform(3, 8), "#5a5040", stroke=None, op=.12))
    b.append(room_shading(w))
    save(os.path.join(BG, "bg_attic.svg"), doc("".join(b), w, H, defs))


def sala_de_baixo():
    w = 1500
    rnd = random.Random(51)
    defs = common_defs() + (
        '<pattern id="pedra" width="120" height="70" patternUnits="userSpaceOnUse">'
        + rect(0, 0, 120, 70, "#2e2a26", stroke=None)
        + path("M 0 34 L 120 36 M 58 0 L 60 34 M 22 36 L 20 70 M 96 36 L 94 70", stroke="#141210", sw=3)
        + '</pattern>'
        + rad_grad("vela", [(0, "#ffb860", .7), (.4, "#ff7a2a", .25), (1, "#ff7a2a", 0)])
    )
    b = [rect(0, 0, w, WALL_BOTTOM, "url(#pedra)", stroke=None), stains(w, "#060404", seed=53, n=24)]
    # teto baixo com vigas
    b.append(rect(0, 0, w, 60, "#100c0a", stroke=None))
    for x in range(40, w, 170):
        b.append(rect(x, 0, 30, 76, "#2a1e16", sw=3))
    # nichos com velas
    for x in (220, 560, 940, 1180):
        b.append(path(f"M {x - 40} 300 L {x - 40} 200 C {x - 40} 170 {x + 40} 170 {x + 40} 200 L {x + 40} 300 Z", "#0c0a08", sw=TINTA))
        for k in (-14, 0, 14):
            hh = rnd.uniform(26, 50)
            b.append(rect(x + k - 5, 300 - hh, 10, hh, "#e8dcc0", sw=1.5))
            b.append(path(f"M {x + k} {300 - hh - 14} C {x + k + 5} {300 - hh - 6} {x + k + 3} {300 - hh} {x + k} {300 - hh} C {x + k - 3} {300 - hh} {x + k - 5} {300 - hh - 6} {x + k} {300 - hh - 14} Z",
                          "#ffcf7a", stroke=None))
            b.append(path(f"M {x + k - 5} {300 - hh + 6} C {x + k - 7} {300 - hh + 16} {x + k - 5} {300 - hh + 22} {x + k - 6} {300 - hh + 30}", stroke="#d8ccb0", sw=3))
        b.append(ell(x, 240, 120, 110, "url(#vela)", stroke=None))
    # marcas na parede: riscos contando (doze grupos)
    for g in range(12):
        x0 = 330 + g * 26
        for k in range(4):
            b.append(line(x0 + k * 4, 120, x0 + k * 4 + 1, 146, "#8a7a6a", 1.8, .55))
        b.append(line(x0 - 2, 142, x0 + 16, 124, "#8a7a6a", 1.8, .55))
    # sangue velho escorrido na parede de trás do altar
    b.append(mancha_umida(750, 160, 160, 60, "#2a0a06", rnd, n=9))
    # escada de pedra subindo à direita, até a abertura no porão
    for k in range(8):
        x = 1240 + k * 30
        y = WALL_BOTTOM - k * 40
        b.append(rect(x, y - 40, w - x, 40, "#3a3430", sw=3))
    b.append(rect(1440, 60, 60, 120, "#050304", sw=TINTA))
    b.append(baseboard(w, "#1a1614", "#0a0806"))
    b.append(rect(0, FLOOR_TOP, w, H - FLOOR_TOP, "#24201c", stroke=None))
    for _ in range(50):
        x, y = rnd.uniform(0, w), rnd.uniform(FLOOR_TOP + 10, H)
        b.append(path(f"M {x} {y} l {rnd.uniform(-60, 60)} {rnd.uniform(-8, 8)}", stroke="#100e0c", sw=1.5, op=.6))
    # o círculo no chão
    b.append(ell(750, 600, 360, 80, "none", stroke="#6a1a12", sw=7, op=.85))
    b.append(ell(750, 600, 320, 68, "none", stroke="#4a120c", sw=3, op=.7))
    for k in range(12):
        a = k * math.pi * 2 / 12
        b.append(ell(750 + math.cos(a) * 340, 600 + math.sin(a) * 74, 6, 3, "#8a2a1a", stroke=None, op=.8))
    b.append(room_shading(w))
    save(os.path.join(BG, "bg_sub_basement.svg"), doc("".join(b), w, H, defs))


# ===========================================================================
# OBJETOS
# ===========================================================================

def objetos():
    rnd = random.Random(61)
    # ------------------------------------------------- corredor
    # porta do quarto dos pais (com moldura), para colar na parede do corredor
    p = [rect(4, 4, 152, 264, "#2a1c14", sw=TINTA), rect(20, 18, 120, 250, "#3a2418", sw=TINTA),
         rect(34, 34, 92, 92, "#24150e", sw=2.5), rect(34, 142, 92, 110, "#24150e", sw=2.5),
         ell(124, 156, 6, 6, "#b0904a", sw=2), rect(120, 164, 8, 14, "#2a2016", sw=1.5),
         rect(20, 18, 120, 250, "url(#ds)", stroke=None)]
    defs = lin_grad("ds", [(0, "#000", 0), (.7, "#000", .1), (1, "#000", .45)], 0, 0, 1, 0)
    save(os.path.join(OBJ, "porta_pais.svg"), doc("".join(p), 160, 270, defs))
    # cordinha do alçapão (pendurada do teto)
    c = [rect(4, 0, 72, 14, "#2a1c12", sw=3), line(40, 14, 40, 210, "#c8b890", 3),
         ell(40, 222, 11, 11, "none", stroke="#8a8a80", sw=4)]
    save(os.path.join(OBJ, "cordinha_alcapao.svg"), doc("".join(c), 80, 236))
    # escada de abrir do alçapão (desce do teto)
    e = [line(20, 0, 50, 440, "#4a3424", 10), line(110, 0, 140, 440, "#4a3424", 10),
         line(20, 0, 50, 440, INK, 2), line(110, 0, 140, 440, INK, 2)]
    for k in range(1, 9):
        y = k * 48
        e.append(line(20 + y * 30 / 440, y, 110 + y * 30 / 440, y, "#5a4030", 8))
    save(os.path.join(OBJ, "escada_sotao.svg"), doc("".join(e), 160, 442))
    # ------------------------------------------------- porão (Dia 3 em diante)
    bp = [path("M 10 296 L 10 40 C 40 10 150 6 180 40 L 180 296 Z", "#6a3a2c", sw=TINTA),
          path("M 30 296 L 30 70 C 60 40 130 40 160 70 L 160 296 Z", "#050303", sw=TINTA)]
    for k in range(6):
        bp.append(rect(40 + k * 6, 200 + k * 16, 110 - k * 12, 14, "#24201c", sw=2))
    for _ in range(14):
        x = rnd.uniform(0, 190)
        bp.append(rect(x, rnd.uniform(270, 300), rnd.uniform(14, 30), rnd.uniform(8, 14), "#6a3a2c", sw=2))
    bp.append(ell(95, 160, 70, 80, "#ff6a2a", stroke=None, op=.12))
    save(os.path.join(OBJ, "buraco_parede.svg"), doc("".join(bp), 190, 300))
    # ------------------------------------------------- banheiro
    pia = [rect(30, 0, 120, 40, "#e8e4d8", sw=TINTA, rx=10), path("M 50 40 L 130 40 L 110 120 L 70 120 Z", "#d8d4c8", sw=TINTA),
           rect(78, 120, 24, 120, "#c8c4b8", sw=3), rect(84, -14, 12, 18, "#9a9a90", sw=2), ell(90, 22, 34, 8, "#5a4a3a", stroke=None, op=.5)]
    save(os.path.join(OBJ, "pia.svg"), doc("".join(pia), 180, 242))
    vaso = [rect(30, 0, 90, 80, "#e8e4d8", sw=TINTA, rx=8), path("M 10 90 L 140 90 C 140 140 110 160 100 200 L 50 200 C 40 160 10 140 10 90 Z", "#e8e4d8", sw=TINTA),
            ell(75, 92, 66, 12, "#d0ccc0", sw=3), ell(75, 92, 46, 7, "#3a2a1a", stroke=None, op=.6)]
    save(os.path.join(OBJ, "vaso.svg"), doc("".join(vaso), 150, 202))
    ban = [path("M 10 120 L 390 120 L 370 240 L 30 240 Z", "#e8e4d8", sw=TINTA), rect(0, 108, 400, 20, "#f0ece0", sw=TINTA, rx=8),
           ell(200, 126, 180, 8, "#2a1410", stroke=None, op=.75),
           path("M 60 126 C 120 132 160 120 220 128 C 280 134 320 124 360 128", stroke="#6a2018", sw=3, op=.8),
           rect(40, 240, 20, 20, "#9a9a90", sw=2), rect(340, 240, 20, 20, "#9a9a90", sw=2),
           # cortina do box (dá pra se esconder atrás)
           line(0, 0, 400, 0, "#8a8a80", 6)]
    for k in range(9):
        x = 200 + k * 22
        ban.append(path(f"M {x} 0 C {x + 8} 60 {x - 6} 120 {x + 4} 236", stroke="#6a7a6a", sw=26, op=.92))
        ban.append(path(f"M {x} 0 C {x + 8} 60 {x - 6} 120 {x + 4} 236", stroke=INK, sw=2, op=.6))
        ban.append(ell(x, 2, 5, 5, "#c8c8c0", sw=1.5))
    save(os.path.join(OBJ, "banheira.svg"), doc("".join(ban), 400, 262))
    # ------------------------------------------------- quarto dos pais
    cama = [rect(0, 30, 24, 210, "#3a2418", sw=TINTA), rect(456, 80, 24, 160, "#3a2418", sw=TINTA),
            path("M 24 60 C 120 40 200 50 456 100 L 456 200 L 24 200 Z", "#7a6a6a", sw=TINTA),
            path("M 24 60 C 120 40 200 50 456 100", stroke="#5a4a4a", sw=3),
            rect(34, 70, 100, 40, "#d8d0c0", sw=3, rx=14), rect(140, 76, 90, 36, "#d8d0c0", sw=3, rx=14),
            path("M 24 140 C 200 120 300 150 456 150 L 456 200 L 24 200 Z", "#5a4a50", sw=3),
            rect(14, 196, 460, 26, "#2a1a12", sw=TINTA)]
    save(os.path.join(OBJ, "cama_casal.svg"), doc("".join(cama), 480, 242))
    berco = [rect(10, 40, 16, 200, "#e8e0d0", sw=3), rect(214, 40, 16, 200, "#e8e0d0", sw=3),
             path("M 0 60 C 60 30 180 30 240 60 L 234 200 C 180 214 60 214 6 200 Z", "#d8d4cc", sw=TINTA),
             path("M 30 70 C 40 120 30 170 44 200 M 120 52 C 126 110 116 160 124 206 M 196 64 C 190 120 204 170 192 202", stroke="#a8a49c", sw=2.5),
             rect(70, 210, 100, 28, "#efe6d0", sw=2), text(120, 229, "CLARA · ????", 11, "#4a3a2a", "Georgia, serif")]
    save(os.path.join(OBJ, "berco.svg"), doc("".join(berco), 240, 242))
    comoda = [rect(0, 60, 220, 160, "#4a3020", sw=TINTA)]
    for k in range(3):
        comoda.append(rect(12, 72 + k * 48, 196, 40, "#3a2418", sw=2.5) + ell(110, 92 + k * 48, 6, 4, "#b0904a", sw=1.5))
    comoda += [rect(20, 30, 14, 30, "#c84a3a", sw=1.5, rx=3), rect(40, 36, 12, 24, "#e8e0c8", sw=1.5, rx=3),
               rect(140, 0, 50, 60, "#5a4428", sw=2.5), rect(146, 6, 38, 48, "#d8c8a8", sw=1.5),
               ell(158, 28, 6, 8, "#8a7a6a", stroke=None), ell(172, 28, 6, 8, "#8a7a6a", stroke=None)]
    save(os.path.join(OBJ, "comoda.svg"), doc("".join(comoda), 220, 222))
    gr = [rect(0, 0, 220, 340, "#3a2418", sw=TINTA), line(110, 0, 110, 330, INK, 3),
          rect(14, 16, 84, 300, "#2e1c12", sw=2.5), rect(122, 16, 84, 300, "#2e1c12", sw=2.5),
          ell(100, 170, 5, 5, "#b0904a", sw=1.5), ell(120, 170, 5, 5, "#b0904a", sw=1.5), rect(-6, 330, 232, 12, "#24150e", sw=3)]
    save(os.path.join(OBJ, "guarda_roupa_pais.svg"), doc("".join(gr), 220, 342))
    # ------------------------------------------------- sótão
    cx = [rect(10, 100, 150, 110, "#6a5232", sw=TINTA), rect(130, 140, 130, 70, "#5a4428", sw=TINTA),
          rect(40, 30, 110, 72, "#7a6038", sw=TINTA), line(10, 140, 160, 140, "#c8b088", 6, .7),
          text(85, 186, "BEBÊ", 16, "#2a1a10", "Georgia, serif"), text(195, 184, "2", 18, "#2a1a10", "Georgia, serif"),
          path("M 60 30 C 70 10 90 14 100 30", stroke="#d8c8b0", sw=4)]  # manguinha de roupa saindo
    save(os.path.join(OBJ, "caixas_sotao.svg"), doc("".join(cx), 270, 212))
    bau = [path("M 0 60 C 0 10 260 10 260 60 L 260 170 L 0 170 Z", "#4a2a1a", sw=TINTA),
           line(0, 70, 260, 70, INK, 3), rect(20, 60, 18, 110, "#8a7a5a", sw=2), rect(222, 60, 18, 110, "#8a7a5a", sw=2),
           rect(112, 64, 36, 30, "#9a8a5a", sw=2.5), ell(130, 80, 5, 6, "#1a1a1a", stroke=None),
           path("M 70 40 L 120 30 L 128 50 L 74 58 Z", "#e8dcc0", sw=2)]  # papel saindo da tampa
    save(os.path.join(OBJ, "bau.svg"), doc("".join(bau), 260, 172))
    # ------------------------------------------------- sala de baixo
    altar = [rect(0, 80, 420, 40, "#4a4440", sw=TINTA), rect(20, 120, 60, 120, "#3a3430", sw=TINTA),
             rect(340, 120, 60, 120, "#3a3430", sw=TINTA), rect(90, 120, 240, 110, "#2a2622", sw=3),
             path("M 30 84 C 100 96 160 80 230 92 C 300 102 360 86 400 90", stroke="#5a1a12", sw=6, op=.85),
             rect(40, 40, 30, 40, "#e8dcc0", sw=2) + rect(350, 46, 30, 34, "#e8dcc0", sw=2),
             ell(55, 30, 6, 12, "#ffcf7a", stroke=None) + ell(365, 36, 6, 12, "#ffcf7a", stroke=None),
             path("M 150 70 L 270 70 L 260 80 L 160 80 Z", "#e8e4d8", sw=2)]  # pano branco dobrado
    save(os.path.join(OBJ, "altar_vigilia.svg"), doc("".join(altar), 420, 242))
    cad = []
    for k in range(3):
        x = k * 90
        cad += [rect(x + 10, 0, 12, 170, "#2a1e16", sw=3), rect(x + 10, 90, 70, 14, "#3a2a1e", sw=3),
                rect(x + 70, 90, 10, 80, "#2a1e16", sw=3), rect(x + 10, 20, 12, 10, "#3a2a1e", stroke=None)]
    save(os.path.join(OBJ, "cadeiras_vigilia.svg"), doc("".join(cad), 270, 172))


def mae_pendurada():
    """Placeholder do easter egg: corda na viga e um corpo de vestido, quieto."""
    b = [line(80, 0, 80, 120, "#c8b890", 4), ell(80, 128, 12, 6, "none", stroke="#c8b890", sw=4),
         ell(80, 150, 22, 26, "#1a1210", sw=TINTA),                                    # cabeça caída
         path("M 64 150 C 50 200 60 230 56 260", stroke="#140c0a", sw=10),               # cabelo
         path("M 50 176 L 110 176 L 128 380 L 34 380 Z", "#3a3436", sw=TINTA),           # vestido
         line(56, 190, 46, 300, "#d8c8b0", 9), line(104, 190, 114, 300, "#d8c8b0", 9),  # braços
         line(64, 380, 62, 440, "#d8c8b0", 8), line(96, 380, 98, 444, "#d8c8b0", 8)]    # pernas
    save(os.path.join(OBJ, "mae_pendurada.svg"), doc("".join(b), 160, 450))


# ===========================================================================
# ÍCONES DOS ITENS NOVOS (128×128)
# ===========================================================================

def icones():
    S = 128
    grampo = [path("M 24 100 L 92 26 C 100 18 110 26 102 34 L 40 104", stroke="#2a2a2a", sw=9),
              path("M 24 100 L 92 26 C 100 18 110 26 102 34 L 40 104", stroke="#8a8a88", sw=5)]
    save(os.path.join(ITENS, "grampo.svg"), doc("".join(grampo), S, S))
    fos = [rect(22, 40, 84, 52, "#c84a2a", sw=4, rx=4), rect(30, 48, 68, 36, "#e8d8a8", sw=2),
           text(64, 72, "fósforos", 12, "#3a1a10", "Georgia, serif"),
           line(70, 30, 102, 14, "#d8b880", 5), ell(104, 13, 5, 4, "#7a1a10", sw=1.5)]
    save(os.path.join(ITENS, "fosforos.svg"), doc("".join(fos), S, S))
    vara = [line(20, 112, 100, 20, "#6a4a2a", 9), line(20, 112, 100, 20, INK, 2),
            path("M 100 20 C 116 6 124 24 110 30", stroke="#9a9a90", sw=6)]
    save(os.path.join(ITENS, "vara.svg"), doc("".join(vara), S, S))
    pe = [path("M 22 108 L 94 30 C 100 22 110 22 112 30 L 104 36", stroke="#1a1a1a", sw=12),
          path("M 22 108 L 94 30 C 100 22 110 22 112 30 L 104 36", stroke="#8a3a2a", sw=7),
          path("M 22 108 L 14 100 M 22 108 L 18 118", stroke="#8a3a2a", sw=6)]
    save(os.path.join(ITENS, "pe_de_cabra.svg"), doc("".join(pe), S, S))
    len_ = [path("M 20 40 C 40 30 90 50 108 40 L 108 92 C 90 102 40 82 20 92 Z", "#e8e4d8", sw=4),
            path("M 20 60 C 50 54 80 72 108 64", stroke="#b8b4a8", sw=3), ell(64, 66, 10, 12, "none", stroke="#8a8680", sw=4)]
    save(os.path.join(ITENS, "lencois.svg"), doc("".join(len_), S, S))


if __name__ == "__main__":
    banheiro()
    quarto_dos_pais()
    sotao()
    sala_de_baixo()
    objetos()
    mae_pendurada()
    icones()
    print("SVGs gerados em tools/svg_originais/assets/")
