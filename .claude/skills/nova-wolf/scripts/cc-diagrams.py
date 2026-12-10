#!/usr/bin/env python3
"""
The AS-IS and TO-BE diagrams of a Clean Core analysis, for the client report (references/client-report.md), in the style
of the SAP Solution Diagram (palette Horizon), built with the builder of the skill btp-diagram-generator, checked for
geometry and validated with --quality showcase. Generated from the data, never drawn by hand: the agent writes only the
model, docs/program/architecture.json; this script is ours and fixed.

    python3 <skill>/scripts/cc-diagrams.py [--root .] [--lang it|en] [--no-png] [--check]

It reads, under docs/program/ of the root:
  client-report.json   the figures of the report (program-docs.mjs client writes it): the areas, and for each functional
                       unit its title, area, level today and target, phase and recommended approach;
  architecture.json    the model the agent writes from the sources of the analysis:
    { "system":    { "name": "SAP S/4HANA 2025", "detail": "on-premise · ABAP Cloud disponibile", "sources": ["INVENTORY"] },
      "externals": [ { "id": "eshop", "name": "Middleware e-shop", "detail": "legge i prezzi degli ordini",
                       "sources": ["RELATIONS"], "inferred": true } ],
      "flows":     [ { "id": "F01", "from": "eshop", "to": "<UNIT>", "asIs": "RFC · prezzi", "toBe": "OData · prezzi",
                       "inferred": true, "sources": ["RELATIONS"] } ],
      "units":     { "<UNIT>": { "sap": [ { "asIs": "KONV", "toBe": "I_SALESDOCITEMPRICINGELEMENT",
                                            "access": "read|write|call", "state": "released|classic|verify|none" } ],
                                 "sources": ["ATC", "CR"] } } }
    A field not known is left out: the diagram says «non verificato», nothing is invented. "inferred" marks what was
    deduced and is to be confirmed: it has its own style in the legend, as the assumptions of the report.

It writes, in docs/program/diagrams/, a pair for each view, at the same positions, with the same legend:
  as-is-context / to-be-context      L0, for the summary: the system, its areas with their units and levels, the
                                      external consumers with their flows, SAP BTP when the target uses it;
  as-is-area-<PKG> / to-be-area-<PKG> L1, one per area: each unit with the SAP objects it reads, writes or calls today,
                                      and the released APIs or successors of the target;
with <view>.title.txt (the caption the report shows) and the PNG (draw.io command line, scale 3). --check writes nothing
and says what is missing or out of date. Exit 0 when written (or checked) with no problem; 1 with problems; 2 on an error.
"""
import argparse
import base64
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

BLUE, BLUE_BG, SLATE, GREY_BG, TITLE, TEXT2, WHITE = '#0070F2', '#EBF8FF', '#475E75', '#F5F6F7', '#1D2D3E', '#556B82', '#FFFFFF'
ORANGE, ORANGE_BG = '#C35500', '#FFF8D6'
# the levels in the colors of the palette Horizon, the same as the charts of the report (lib/report-charts.mjs)
LEVEL = {'A': '#188918', 'B': '#07838F', 'C': '#C35500', 'D': '#D20A0A', 'UNKNOWN': '#556B82'}
AREA = {'sap': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={BLUE};fillColor={BLUE_BG};arcSize=24;absoluteArcSize=1;strokeWidth=1.5;',
        'non': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={SLATE};fillColor={GREY_BG};arcSize=24;absoluteArcSize=1;strokeWidth=1.5;',
        'card': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={BLUE};fillColor={WHITE};arcSize=16;absoluteArcSize=1;strokeWidth=1.5;'}
TILE = {'sap': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={BLUE};strokeWidth=1.5;arcSize=12;fillColor={WHITE};absoluteArcSize=1;',
        'non': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={SLATE};strokeWidth=1.5;arcSize=12;fillColor={WHITE};absoluteArcSize=1;',
        'ref': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={SLATE};strokeWidth=1.5;arcSize=12;fillColor={GREY_BG};absoluteArcSize=1;dashed=1;dashPattern=4 3;',
        'inf': f'rounded=1;whiteSpace=wrap;html=1;strokeColor={ORANGE};strokeWidth=1.5;arcSize=12;fillColor={WHITE};absoluteArcSize=1;dashed=1;dashPattern=4 3;'}
TXT = 'text;html=1;strokeColor=none;fillColor=none;whiteSpace=wrap;resizable=0;points=[];fontFamily=Arial;'
PILL = {'sap': f'rounded=1;whiteSpace=wrap;html=1;arcSize=50;strokeColor={BLUE};fillColor={WHITE};strokeWidth=1.5;',
        'gen': f'rounded=1;whiteSpace=wrap;html=1;arcSize=50;strokeColor={SLATE};fillColor={WHITE};strokeWidth=1.5;',
        'inf': f'rounded=1;whiteSpace=wrap;html=1;arcSize=50;strokeColor={ORANGE};fillColor={ORANGE_BG};strokeWidth=1.5;'}
PILL_FONT = {'sap': BLUE, 'gen': SLATE, 'inf': ORANGE}
_EDGE = ('edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;endArrow=blockThin;endFill=1;'
         f'strokeColor={SLATE};endSize=4;startSize=4;strokeWidth=1.5;sourcePerimeterSpacing=2;targetPerimeterSpacing=2;')
EDGE = {'sync': _EDGE, 'write': _EDGE.replace(SLATE, ORANGE), 'inf': _EDGE + 'dashed=1;'}
RIGHT, LEFT = (1, 0.5), (0, 0.5)
SOURCES = {
    'it': {'INVENTORY': 'inventario', 'SOURCE': 'codice', 'ATC': 'ATC', 'CR': 'API rilasciate', 'RELATIONS': 'relazioni', 'USAGE': 'uso',
           'REVIEW': 'revisione', 'RESEARCH': 'doc. SAP', 'ESTIMATE': 'stima', 'PERSON': 'persona'},
    'en': {'INVENTORY': 'inventory', 'SOURCE': 'code', 'ATC': 'ATC', 'CR': 'released APIs', 'RELATIONS': 'relations', 'USAGE': 'usage',
           'REVIEW': 'review', 'RESEARCH': 'SAP docs', 'ESTIMATE': 'estimate', 'PERSON': 'person'}}


class ModelError(ValueError):
    pass


def builder_scripts():
    """The scripts folder of btp-diagram-generator staged beside this skill (.claude/skills of the folder), as btp-diagram.py."""
    here = Path(os.path.abspath(__file__))
    folder = here.parents[2] / 'btp-diagram-generator' / 'scripts'
    if (folder / 'btp_builder' / '__init__.py').is_file() and (folder / 'validate_diagram.py').is_file():
        return folder
    raise ModelError('the skill btp-diagram-generator is not installed: it is a skill of the step (node .claude/nova/install.mjs next stages it)')


def he(s):
    return html.escape(str(s), quote=False)


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')


def font(text, pt=12, bold=False, color=TITLE):
    t = he(text).replace('\n', '<br/>')
    return esc(f'<font face="arial" style="font-size: {pt}px; color: {color};">{"<b>" if bold else ""}{t}{"</b>" if bold else ""}</font>')


class Diagram:
    """One diagram: the primitives of the SAP Solution Diagram on the cells of the builder of btp-diagram-generator."""

    def __init__(self, bb, level, title, description, lang):
        self.bb, self.lang = bb, lang
        self.d = bb.BtpDiagram(level=level, title=title)
        self.level, self.description, self.n = level, description, {}
        self.d._emit_title()

    def t(self, it, en):
        return it if self.lang == 'it' else en

    def add(self, value, style, x, y, w, h, prefix='c'):
        c = self.bb.builder._Cell(id=self.d._id(prefix), value=value, style=style, x=x, y=y, w=w, h=h)
        self.d._cells.append(c)
        return self.bb.NodeRef(id=c.id, x=x, y=y, w=w, h=h)

    def text(self, s, x, y, w, h, pt=12, bold=False, color=TITLE, align='left', valign='middle'):
        return self.add(font(s, pt, bold, color), TXT + f'align={align};verticalAlign={valign};', x, y, w, h, 't')

    def logo(self, name, x, y, height):
        """A logo of the official SAP library (assets/logos of the skill: SAP, SAP S/4HANA, SAP BTP), never a customer's."""
        from btp_builder.svg import upscale_svg_b64  # noqa: E402
        svg = (Path(os.path.abspath(__file__)).parents[1] / 'assets/logos' / name).read_text(encoding='utf-8')
        m = re.search(r'viewBox="\s*([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)', svg)
        ratio = float(m.group(3)) / float(m.group(4)) if m else 1.0
        w = round(height * ratio)
        b64, _ = upscale_svg_b64(base64.b64encode(svg.encode()).decode(), w, round(height))
        return self.add('', 'shape=image;verticalLabelPosition=bottom;verticalAlign=top;aspect=fixed;imageAspect=0;'
                        f'image=data:image/svg+xml,{b64};', x, y, w, height, 'i')

    def area(self, x, y, w, h, title, subtitle='', kind='sap', lockup='sap.svg'):
        node = self.add('', AREA[kind], x, y, w, h, 'a')
        if kind == 'sap':
            self.logo(lockup, x + 20, y + 18, 18)
        self.text(title, x + 20, y + 44, w - 40, 22, 16, True)
        if subtitle:
            self.text(subtitle, x + 20, y + 66, w - 40, 18, 12, False, TEXT2)
        return node

    def chip(self, level, x, y, size=16, label=None):
        """The level of a unit: a square of its color with the letter."""
        fill = LEVEL.get(level, LEVEL['UNKNOWN'])
        return self.add(font(label or (level if level != 'UNKNOWN' else '?'), 10, True, WHITE),
                        f'rounded=1;arcSize=20;absoluteArcSize=1;whiteSpace=wrap;html=1;strokeColor=none;fillColor={fill};align=center;verticalAlign=middle;',
                        x, y, size, size, 'lv')

    def pill(self, label, cx, cy, kind='gen'):
        w = max(40, int(6.4 * len(label)) + 20)
        val = esc(f'<font face="arial" style="font-size: 10px; color: {PILL_FONT[kind]};"><b>{he(label)}</b></font>')
        return self.add(val, PILL[kind], cx - w / 2, cy - 8, w, 16, 'pill')

    def edge(self, a, b, kind='sync', exit_=RIGHT, entry=LEFT):
        pins = f'exitX={exit_[0]};exitY={exit_[1]};exitDx=0;exitDy=0;entryX={entry[0]};entryY={entry[1]};entryDx=0;entryDy=0;'
        self.d._cells.append(self.bb.builder._Cell(id=self.d._id('e'), value='', style=EDGE[kind] + pins, x=0, y=0, w=0, h=0,
                                                   is_edge=True, source=a.id, target=b.id))

    def legend(self, x, y, items):
        rows = (len(items) + 1) // 2
        h = 36 + 24 * rows
        self.add('', f'rounded=0;whiteSpace=wrap;html=1;strokeColor=none;fillColor={GREY_BG};', x, y, 600, h, 'lg')
        self.text(self.t('Legenda', 'Legend'), x + 14, y + 8, 120, 20, 12, True)
        for i, (sym, lbl) in enumerate(items):
            cx, cy = x + 14 + (i % 2) * 295, y + 36 + 24 * (i // 2)
            if sym.startswith('pill:'):
                pk = sym[5:]
                self.add(esc(f'<font face="arial" style="font-size: 9px; color: {PILL_FONT[pk]};"><b>API</b></font>'), PILL[pk], cx - 2, cy, 34, 16, 'ls')
            elif sym.startswith('level:'):
                self.chip(sym[6:], cx + 5, cy)
            elif sym in TILE:
                self.add('', TILE[sym], cx, cy, 26, 16, 'ls')
            elif sym in EDGE:
                a = self.add('', 'rounded=0;whiteSpace=wrap;html=1;strokeColor=none;fillColor=none;', cx, cy + 8, 1, 1, 'la')
                b = self.add('', 'rounded=0;whiteSpace=wrap;html=1;strokeColor=none;fillColor=none;', cx + 30, cy + 8, 1, 1, 'la')
                self.edge(a, b, sym)
            self.text(lbl, cx + 40, cy - 2, 250, 20, 11, False, TEXT2)
        return h

    def finish(self, path):
        cells = [c for c in self.d._cells if not c.is_edge]
        left = min(c.x for c in cells)
        right = max(c.x + c.w for c in cells)
        top = min(c.y for c in cells if c.id != 'title')
        for c in self.d._cells:
            if c.id == 'title':
                c.value = esc(f'<b style="color: {BLUE}; font-family: arial; font-size: 16px;">{he(self.d.title)} - SAP Solution Diagram</b>')
                c.x, c.y, c.w = left, top - 140, 1000
        self.text(f'Diagram Level {self.level}', left, top - 104, 300, 18, 12, True, SLATE)
        self.text(self.description, left, top - 84, min(1100, right - left - 160), 52, 12, False, SLATE, 'left', 'top')
        self.d.save(path)
        return path


def load(root, lang):
    data_file = root / 'docs/program/client-report.json'
    if not data_file.is_file():
        raise ModelError('docs/program/client-report.json: no such file (program-docs.mjs client writes it first)')
    data = json.loads(data_file.read_text(encoding='utf-8'))
    arch_file = root / 'docs/program/architecture.json'
    if not arch_file.is_file():
        raise ModelError('docs/program/architecture.json: no such file (the model of the diagrams, written by the agent)')
    arch = json.loads(arch_file.read_text(encoding='utf-8'))
    if not isinstance(arch, dict):
        raise ModelError('docs/program/architecture.json: an object')
    units = {c['unit'] for c in data.get('cards', [])}
    ext = {e.get('id') for e in arch.get('externals', [])}
    for f in arch.get('flows', []):
        if f.get('from') not in ext | units or f.get('to') not in ext | units:
            raise ModelError(f'architecture.json: flow {f.get("id")}: from and to are an external or a unit of the analysis')
    for unit in arch.get('units', {}):
        if unit not in units:
            raise ModelError(f'architecture.json: units.{unit} is not a unit of the analysis')
    return data, arch


def sources(lang, *lists):
    seen = []
    for lst in lists:
        for s in lst or []:
            if s not in seen:
                seen.append(s)
    return f'[{" · ".join(SOURCES[lang].get(s, s) for s in seen)}]' if seen else ''


def lines_of(text, width, pt):
    """How many lines a text takes in a width (the estimate of the geometric check): never cut, it wraps."""
    per_line, n, cur = max(1, int(max(10, width - 4) / (pt * 0.52))), 1, 0
    for word in str(text or '').split():
        if cur and cur + 1 + len(word) > per_line:
            n, cur = n + 1, len(word)
        else:
            cur += (1 if cur else 0) + len(word)
    return n


def context(bb, data, arch, mode, lang):
    """L0: the system with its areas and units, the external consumers, SAP BTP in the target when it is used."""
    t = (lambda it, en: it if lang == 'it' else en)
    system = arch.get('system', {})
    retired = sum(1 for c in data['cards'] if c['phase'] == 'RETIRE')
    btp = [c for c in data['cards'] if c.get('recommendation') == 'SIDE_BY_SIDE']
    title = t('Analisi Clean Core · contesto', 'Clean Core analysis · context') + (' · AS-IS' if mode == 'as-is' else ' · TO-BE')
    if mode == 'as-is':
        desc = t(f'Il codice custom di oggi: {data["objects"]} oggetti in {data["units"]} unità funzionali, per area, ognuna con il suo livello Clean Core di oggi. '
                 'A sinistra i sistemi esterni che lo chiamano, con gli identificativi dei flussi.',
                 f'The custom code today: {data["objects"]} objects in {data["units"]} functional units, by area, each with its Clean Core level today. '
                 'On the left the external systems that call it, with the identifiers of the flows.')
    else:
        desc = t(f'Il codice custom dopo il programma raccomandato: ogni unità con il suo livello obiettivo; {retired} unità si ritirano. '
                 'Stesse posizioni del diagramma AS-IS: cambiano i livelli, i flussi e le piattaforme.',
                 f'The custom code after the recommended program: each unit with its target level; {retired} units retire. '
                 'Same positions as the AS-IS diagram: levels, flows and platforms change.')
    g = Diagram(bb, 'L0', title, desc, lang)
    cards = data['cards']
    areas = data['areas']
    # up to three columns of area cards, balanced by rows: the view wider than tall, as the A4 landscape page of the report
    ncols = max(1, min(3, len(areas)))
    columns, heights = [[] for _ in range(ncols)], [0] * ncols
    for a in sorted(areas, key=lambda a: -a['units']):
        k = heights.index(min(heights))
        columns[k].append(a)
        heights[k] += a['units'] + 4
    CW, ROW, X0 = 480, 22, 440
    cx = [X0 + 24 + k * (CW + 24) for k in range(ncols)]
    y_top = 110

    def label_of(c, mode):
        gone = mode == 'to-be' and c['phase'] == 'RETIRE'
        moved = mode == 'to-be' and c.get('recommendation') == 'SIDE_BY_SIDE'
        return (c.get('title') or c['unit']) + (f' · {t("ritiro", "retired")}' if gone else ' → SAP BTP' if moved else '')

    # the height of a row: the same in the AS-IS and in the TO-BE, so that the two keep their positions; a long title wraps
    def row_h(c):
        return 18 * max(lines_of(label_of(c, m), CW - 56, 11) for m in ('as-is', 'to-be')) + 4

    def card_h(a):
        return 70 + sum(row_h(c) for c in cards if c['area'] == a['area']) + 26

    col_h = [sum(card_h(a) + 20 for a in col) for col in columns]
    sys_h = max(y_top + max(col_h) + 10, 130 * len(arch.get('externals', [])) + y_top)
    sys_w = ncols * CW + 24 * (ncols + 1)
    sysref = g.area(X0, 0, sys_w, sys_h, system.get('name') or t('Sistema SAP', 'SAP system'),
                    ' · '.join(x for x in [system.get('detail'), sources(lang, system.get('sources'))] if x), lockup='sap-s4hana.svg')
    unit_rows = {}
    for col, x in zip(columns, cx):
        y = y_top
        for a in col:
            h = card_h(a)
            g.add('', AREA['card'], x, y, CW, h, 'card')
            g.text(a['label'], x + 16, y + 12, CW - 32, 22, 14, True)
            g.text(f'{a["units"]} {t("unità", "units")} · {a["objects"]} {t("oggetti", "objects")}', x + 16, y + 34, CW - 32, 18, 11, False, TEXT2)
            ry = y + 60
            srcs = []
            for c in [c for c in cards if c['area'] == a['area']]:
                level = c['levelNow'] if mode == 'as-is' else c['levelTarget']
                gone = mode == 'to-be' and c['phase'] == 'RETIRE'
                g.chip('UNKNOWN' if gone else level, x + 16, ry + 3, 16, '×' if gone else None)
                h_row = row_h(c)
                unit_rows[c['unit']] = g.text(label_of(c, mode), x + 40, ry, CW - 56, h_row, 11, False, TEXT2 if gone else TITLE, 'left', 'top')
                srcs += arch.get('units', {}).get(c['unit'], {}).get('sources', [])
                ry += h_row
            g.text(sources(lang, srcs, ['REVIEW']), x + 16, ry + 2, CW - 32, 18, 10, False, TEXT2)
            y += h + 20
    # the external systems on the left, one under the other, each with its flows into the system
    ext_nodes = {}
    ey = y_top
    flows = arch.get('flows', [])
    for e in arch.get('externals', []):
        kind = 'inf' if e.get('inferred') else 'non'
        name_h = 17 * lines_of(e.get('name', e['id']), 202, 13)
        detail_h = 15 * lines_of(e.get('detail', ''), 202, 11) if e.get('detail') else 0
        tile_h = max(92, 8 + name_h + 6 + detail_h + 6 + 16 + 8)
        node = g.add('', TILE[kind], 0, ey, 230, tile_h, 'tile')
        g.text(e.get('name', e['id']), 14, ey + 8, 202, name_h, 13, True, TITLE, 'left', 'top')
        if detail_h:
            g.text(e['detail'], 14, ey + 14 + name_h, 202, detail_h, 11, False, TEXT2, 'left', 'top')
        g.text(sources(lang, e.get('sources')), 14, ey + tile_h - 24, 202, 16, 10, False, TEXT2)
        ext_nodes[e['id']] = node
        mine = [f for f in flows if f.get('from') == e['id'] or f.get('to') == e['id']]
        if mine:
            labels = [f'{f["id"]} · {f.get("asIs" if mode == "as-is" else "toBe") or t("non verificato", "not verified")}' for f in mine]
            inferred = any(f.get('inferred') for f in mine)
            port = (0, round((ey + 46) / sys_h, 4))
            # the arrow says who calls whom: into the system, or out of it to the external system
            if all(f.get('to') == e['id'] for f in mine):
                g.edge(sysref, node, 'inf' if inferred else 'sync', port, RIGHT)
            else:
                g.edge(node, sysref, 'inf' if inferred else 'sync', RIGHT, port)
            g.pill('; '.join(labels), (230 + X0) / 2, ey + 46, 'inf' if inferred else 'gen')
        ey += tile_h + 38
    # SAP BTP in the target, beside the system, when a unit goes side-by-side
    if mode == 'to-be' and btp:
        bx = X0 + sys_w + 120
        g.area(bx, 0, 300, 150 + ROW * len(btp), 'SAP BTP', t('Estensioni side-by-side', 'Side-by-side extensions'), lockup='sap-btp.svg')
        for i, c in enumerate(btp):
            g.text(c.get('title') or c['unit'], bx + 20, 100 + ROW * i, 260, ROW, 11)
    legend = [('level:A', t('Livello A: solo API rilasciate', 'Level A: released APIs only')), ('level:B', t('Livello B: API classiche stabili', 'Level B: stable classic APIs')),
              ('level:C', t('Livello C: oggetti interni SAP', 'Level C: SAP internal objects')), ('level:D', t('Livello D: modifiche o usi da evitare', 'Level D: modifications or uses to avoid')),
              ('level:UNKNOWN', t('Da verificare, o ritiro (×)', 'To verify, or retired (×)')), ('non', t('Sistema esterno', 'External system')),
              ('sync', t('Flusso verso il sistema', 'Flow into the system')), ('inf', t('Flusso dedotto, da confermare', 'Flow deduced, to confirm')),
              ('pill:gen', t('Identificativo e oggetto del flusso', 'Identifier and object of the flow')), ('pill:inf', t('Dedotto, da confermare', 'Deduced, to confirm'))]
    g.legend(X0 + sys_w - 600, sys_h + 30, legend)
    return g


STATE = {'released': ('sap', 'API rilasciata', 'released API'), 'classic': ('gen', 'API classica', 'classic API'),
         'verify': ('inf', 'da verificare', 'to verify'), 'none': ('inf', 'nessun successore', 'no successor')}


# six units a view: the view is wider than tall, as the A4 landscape page of the report
PER_VIEW = 6


def area_parts(data):
    """The L1 views: one per area, in parts of at most PER_VIEW units so that a page holds one at a size that reads."""
    views = []
    for area in data['areas']:
        cards = [c for c in data['cards'] if c['area'] == area['area']]
        parts = max(1, -(-len(cards) // PER_VIEW))
        size = -(-len(cards) // parts)
        for i in range(parts):
            views.append((f'area-{area["area"]}' + (f'-{i + 1}' if parts > 1 else ''), area, cards[i * size:(i + 1) * size],
                          f' ({i + 1}/{parts})' if parts > 1 else ''))
    return views


def area_view(bb, data, arch, area, cards, part, mode, lang):
    """L1 of an area: each unit with the SAP objects it uses today, or the released APIs and successors of the target."""
    t = (lambda it, en: it if lang == 'it' else en)
    title = f'{area["label"]}{part} · ' + ('AS-IS' if mode == 'as-is' else 'TO-BE')
    desc = (t(f'Le {len(cards)} unità dell\'area e gli oggetti SAP che usano oggi: lettura e chiamata in grigio, scrittura diretta in arancio. Livello di oggi nel quadrato.',
              f'The {len(cards)} units of the area and the SAP objects they use today: read and call in grey, direct write in orange. Level today in the square.')
            if mode == 'as-is' else
            t('Le stesse unità con il livello obiettivo e le API rilasciate o i successori che le sostituiscono; tratteggiato quello che si ritira o va verificato.',
              'The same units with the target level and the released APIs or successors replacing them; dashed what retires or is to verify.'))
    g = Diagram(bb, 'L1', title, desc, lang)
    TW, BX, BW = 420, 650, 560
    as_is_names = lambda uses: ' · '.join(u['asIs'] for u in uses if u.get('asIs'))
    to_be_names = lambda uses: ' · '.join(u.get('toBe') or t('da verificare', 'to verify') for u in uses)
    y = 0
    for c in cards:
        uses = arch.get('units', {}).get(c['unit'], {}).get('sap', [])
        # the height of the row, the same in the AS-IS and in the TO-BE: a long title or list wraps, never cut
        title_h = 17 * lines_of(c.get('title') or c['unit'], TW - 54, 13)
        names_h = 15 * max(lines_of(as_is_names(uses), BW - 28, 11), lines_of(to_be_names(uses), BW - 28, 11)) if uses else 15
        RH = max(64, 8 + title_h + 4 + 18 + 8, names_h + 20)
        gone = mode == 'to-be' and c['phase'] == 'RETIRE'
        node = g.add('', TILE['ref' if gone else 'sap'], 0, y, TW, RH, 'tile')
        level = c['levelNow'] if mode == 'as-is' else c['levelTarget']
        g.chip('UNKNOWN' if gone else level, 14, y + 12, 18, '×' if gone else None)
        g.text(c.get('title') or c['unit'], 42, y + 8, TW - 54, title_h, 13, True, TEXT2 if gone else TITLE, 'left', 'top')
        g.text(c['unit'], 42, y + 12 + title_h, TW - 54, 18, 11, False, TEXT2)
        row_y, y = y, y + RH + 18
        if gone:
            g.text(t('Si ritira: nessun oggetto SAP da sostituire', 'Retires: no SAP object to replace'), BX, row_y + 22, BW, 20, 11, False, TEXT2)
            continue
        if not uses:
            g.text(t('Nessun oggetto SAP usato, o non verificato', 'No SAP object used, or not verified'), BX, row_y + 22, BW, 20, 11, False, TEXT2)
            continue
        if mode == 'as-is':
            names = as_is_names(uses)
            write = any(u.get('access') == 'write' for u in uses)
            box = g.add('', TILE['non'], BX, row_y, BW, RH, 'tile')
            g.text(names, BX + 14, row_y + 8, BW - 28, RH - 16, 11, False, TITLE, 'left', 'middle')
            g.edge(node, box, 'write' if write else 'sync')
            g.pill(t('scrittura diretta', 'direct write') if write else t('lettura e chiamata', 'read and call'), (TW + BX) / 2, row_y + RH / 2, 'inf' if write else 'gen')
        else:
            names = to_be_names(uses)
            states = {u.get('state', 'verify') for u in uses}
            state = 'verify' if states & {'verify', 'none'} else 'classic' if 'classic' in states else 'released'
            kind, it, en = STATE[state]
            box = g.add('', TILE['inf' if state == 'verify' else 'sap'], BX, row_y, BW, RH, 'tile')
            g.text(names, BX + 14, row_y + 8, BW - 28, RH - 16, 11, False, TITLE, 'left', 'middle')
            g.edge(node, box, 'inf' if state == 'verify' else 'sync')
            g.pill(t(it, en), (TW + BX) / 2, row_y + RH / 2, kind)
    legend = [('level:A', t('Livello A', 'Level A')), ('level:B', t('Livello B', 'Level B')), ('level:C', t('Livello C', 'Level C')),
              ('level:D', t('Livello D', 'Level D')), ('sap', t('Unità funzionale, o API rilasciata', 'Functional unit, or released API')),
              ('non', t('Oggetti SAP usati oggi', 'SAP objects used today')), ('inf', t('Da verificare, o dedotto', 'To verify, or deduced')),
              ('ref', t('Si ritira', 'Retires')), ('pill:sap', t('API rilasciata', 'Released API')), ('pill:inf', t('Scrittura diretta, o da confermare', 'Direct write, or to confirm'))]
    g.legend(BX + BW - 600, y + 2, legend)
    return g


def plain(value):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', html.unescape(value or ''))).strip()


def check_geometry(path):
    """The geometric check of the diagram: shapes that overlap without containing each other, texts too long."""
    import xml.etree.ElementTree as ET
    root = ET.parse(path).getroot()
    cells = []
    for c in root.iter('mxCell'):
        g = c.find('mxGeometry')
        if c.get('edge') == '1' or g is None or c.get('id') in ('0', '1', 'title'):
            continue
        r = [float(g.get(k, 0)) for k in ('x', 'y', 'width', 'height')]
        if r[2] <= 1:
            continue
        cells.append((c.get('id'), c.get('style') or '', html.unescape(c.get('value') or ''), r))
    errs = []

    def inter(a, b, m=1.5):
        return a[0] + m < b[0] + b[2] and b[0] + m < a[0] + a[2] and a[1] + m < b[1] + b[3] and b[1] + m < a[1] + a[3]

    def contains(a, b, tol=1.5):
        return a[0] - tol <= b[0] and a[1] - tol <= b[1] and b[0] + b[2] <= a[0] + a[2] + tol and b[1] + b[3] <= a[1] + a[3] + tol

    boxes = [c for c in cells if not c[1].startswith('text;')]
    for i in range(len(boxes)):
        for j in range(i + 1, len(boxes)):
            a, b = boxes[i][3], boxes[j][3]
            if inter(a, b) and not (contains(a, b) or contains(b, a)):
                errs.append(f'{boxes[i][0]} and {boxes[j][0]} overlap')
    # a pill on its connector covers nothing: it is inside a box only when it is well inside it
    pills = [c for c in cells if c[0].startswith('pill')]
    for pid, _, value, pr in pills:
        for cid, style, _, r in boxes:
            if cid == pid or cid.startswith('pill'):
                continue
            if inter(pr, r, 0.5) and not contains([r[0] + 4, r[1] + 4, r[2] - 8, r[3] - 8], pr, 0):
                errs.append(f'{pid} ("{plain(value)[:30]}") touches {cid}')
    for cid, style, value, r in cells:
        pts = [int(x) for x in re.findall(r'font-size:\s*(\d+)px', value)]
        if not pts:
            continue
        if '…' in plain(value):
            errs.append(f'{cid}: text cut ("{plain(value)[:40]}"): it wraps instead')
        if min(pts) < 9:
            errs.append(f'{cid}: text below 9 px ("{plain(value)[:30]}")')
        # the lines the text needs in its width (as check_drawio of the architecture diagrams): words wrapped at
        # about half a point per character
        need = 0.0
        for chunk in re.split(r'<br\s*/?>', value):
            words, pt = plain(chunk).split(), max([int(x) for x in re.findall(r'font-size:\s*(\d+)px', chunk)] or [max(pts)])
            if not words:
                continue
            per_line, lines, cur = max(1, int(max(10, r[2] - 4) / (pt * 0.52))), 0, 0
            for word in words:
                if cur and cur + 1 + len(word) > per_line:
                    lines, cur = lines + 1, len(word)
                else:
                    cur += (1 if cur else 0) + len(word)
            need += (lines + 1) * pt * 1.2
        if need > r[3] + 6 and 'verticalAlign=bottom' not in style:
            errs.append(f'{cid}: text "{plain(value)[:30]}" does not fit: it needs ~{need:.0f} px, it has {r[3]:.0f}')
    return errs


def drawio_cli():
    env = os.environ.get('NOVA_DRAWIO')
    if env is not None:
        return env if env and os.path.exists(env) else None
    return shutil.which('drawio') or shutil.which('draw.io')


def sandbox_args(env=None, uid=None):
    """--no-sandbox only where the place says so, as program-diagrams.mjs (verification of 6/12/2026, point 7): the image of
    the runtime (NOVA_DRAWIO_NO_SANDBOX=1) or root, where Electron refuses to start without it; never on a person's machine."""
    env = os.environ if env is None else env
    uid = (os.getuid() if hasattr(os, 'getuid') else None) if uid is None else uid
    return ['--no-sandbox'] if env.get('NOVA_DRAWIO_NO_SANDBOX') == '1' or uid == 0 else []


def export_png(cli, path):
    png = path.with_suffix('.png')
    cmd = [cli, '-x', '-f', 'png', '-s', '3', '-b', '20', '-o', str(png), str(path)] + sandbox_args()
    if not os.environ.get('DISPLAY') and shutil.which('xvfb-run'):
        cmd = ['xvfb-run', '-a'] + cmd
    # the desktop command line sometimes writes the file and does not exit (as in program-diagrams.mjs): no pipes held
    # open, stopped after a while, and the export counts when the file was written
    import signal
    import time
    if png.exists():
        png.unlink()
    proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    size, steady, start = -1, 0, time.time()
    while time.time() - start < 180 and proc.poll() is None:
        time.sleep(1)
        now = png.stat().st_size if png.exists() else -1
        steady = steady + 1 if now > 0 and now == size else 0
        size = now
        if steady >= 3:                                # written and no longer growing: the export is done
            break
    if proc.poll() is None:
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        proc.wait()
    return png.is_file() and png.stat().st_size > 0


def fingerprint(data, arch):
    return hashlib.sha256(json.dumps([data.get('cards'), data.get('areas'), arch], sort_keys=True).encode()).hexdigest()[:16]


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default='.')
    ap.add_argument('--lang', choices=['it', 'en'])
    ap.add_argument('--no-png', action='store_true')
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args(argv)
    root = Path(a.root).resolve()
    try:
        data, arch = load(root, a.lang)
        lang = a.lang or data.get('lang') or 'it'
        out = root / 'docs/program/diagrams'
        stamp = out / 'diagrams.json'
        fp = fingerprint(data, arch)
        views = [('context', None, None, '')] + area_parts(data)
        if a.check:
            problems = []
            made = json.loads(stamp.read_text()) if stamp.is_file() else {}
            if made.get('fingerprint') != fp:
                problems.append('docs/program/diagrams: not made from the data as they are now: run cc-diagrams.py again')
            for view, *_ in views:
                for mode in ('as-is', 'to-be'):
                    for ext in ('drawio', 'png'):
                        f = out / f'{mode}-{view}.{ext}'
                        if not f.is_file():
                            problems.append(f'docs/program/diagrams/{f.name}: missing')
                    if (out / f'{mode}-{view}.drawio').is_file():
                        problems += [f'{mode}-{view}: {e}' for e in check_geometry(out / f'{mode}-{view}.drawio')]
            for p in problems:
                print(p)
            print(f'problems: {len(problems)}')
            return 1 if problems else 0
        scripts = builder_scripts()
        sys.path.insert(0, str(scripts))
        import btp_builder as bb  # noqa: E402 (the builder of the skill, read only)
        import btp_builder.builder  # noqa: E402,F401
        out.mkdir(parents=True, exist_ok=True)
        cli = None if a.no_png else drawio_cli()
        failed = False
        for view, area, cards, part in views:
            for mode in ('as-is', 'to-be'):
                g = context(bb, data, arch, mode, lang) if area is None else area_view(bb, data, arch, area, cards, part, mode, lang)
                path = g.finish(out / f'{mode}-{view}.drawio')
                errs = check_geometry(path)
                run = subprocess.run([sys.executable, str(scripts / 'validate_diagram.py'), str(path), '--quality', 'showcase', '--json'],
                                     capture_output=True, text=True)
                try:
                    receipt = json.loads(run.stdout)
                    v = receipt.get('validation', {})
                    n_err, n_warn = int(v.get('errors', 0)), int(v.get('warnings', 0))
                except ValueError:
                    receipt, n_err, n_warn = None, 1, 0
                ok = not errs and n_err == 0 and n_warn == 0
                failed |= not ok
                png = export_png(cli, path) if cli else False
                print(f'{path.relative_to(root)} · geometry {"OK" if not errs else f"{len(errs)} problems"} · showcase errors {n_err}, warnings {n_warn}'
                      + (' · PNG' if png else ''))
                for e in errs:
                    print('   ✗', e)
                if receipt and (n_err or n_warn):
                    for e in receipt.get('diagnostics', [])[:20]:
                        print('   ✗', e.get('message', e))
            title = ('Contesto: il sistema, le aree e i flussi' if lang == 'it' else 'Context: the system, the areas and the flows') if area is None else area['label'] + part
            (out / f'{view}.title.txt').write_text(title + '\n', encoding='utf-8')
        stamp.write_text(json.dumps({'fingerprint': fp, 'views': [v[0] for v in views]}, indent=2) + '\n', encoding='utf-8')
        if not cli and not a.no_png:
            print('PNG not exported: the draw.io command line (drawio) is not installed; the .drawio files are complete')
        return 1 if failed else 0
    except ModelError as error:
        print(error, file=sys.stderr)
        return 2


if __name__ == '__main__':
    sys.exit(main())
