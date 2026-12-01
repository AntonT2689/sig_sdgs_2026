"""
ODS 11 em Campo Largo (PR): análise espacial e mapas, feitos no QGIS.

Como usar no QGIS (3.28 ou mais novo):
  1. Coloque os dados na pasta dados/ do projeto (veja o README).
  2. Abra o QGIS > Complementos > Terminal Python > Mostrar editor.
  3. Abra este arquivo e clique em "Executar script".
O script roda as ferramentas da Caixa de Ferramentas de Processamento, grava as camadas em
saida/ods11_campo_largo.gpkg, carrega e estiliza tudo no projeto, cria os 3 layouts no
Gerenciador de Layouts e exporta os PDFs em saida/. No fim, salva o projeto ods11_campo_largo.qgz.

Ferramentas usadas (nome no QGIS em português):
  Extrair por expressão, Reprojetar camada, Ponto na superfície, Mesclar camadas vetoriais,
  Buffer, Multipartes para partes simples, Calculadora de campo, Extrair por localização,
  Centroides, Distância ao hub mais próximo (pontos), Unir atributos pelo valor do campo.
"""
import os, sys

# ---------------------------------------------------------------- caminhos
try:
    PASTA = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
except NameError:                      # editor do QGIS sem __file__: procura a pasta do trabalho
    import glob
    _h = os.path.expanduser('~')
    _achados = []
    for _raiz in ['Downloads', 'Documents', 'Desktop', 'OneDrive/Documentos', 'OneDrive/Documents', 'OneDrive/Desktop', 'OneDrive/Área de Trabalho', 'Documentos', 'Área de Trabalho']:
        _achados += glob.glob(os.path.join(_h, _raiz, '**', 'qgis', 'ods11_campo_largo.py'), recursive=True)
    _achados = [a for a in _achados if os.path.isdir(os.path.join(os.path.dirname(os.path.dirname(a)), 'dados'))]
    PASTA = os.path.dirname(os.path.dirname(_achados[0])) if _achados else os.path.join(_h, 'trabalho_sig_qgis')
DADOS, SAIDA = os.path.join(PASTA, 'dados'), os.path.join(PASTA, 'saida')
for _f in ['map.osm', 'PR_setores_CD2022.shp', 'PR_Municipios_2024.shp']:
    if not os.path.exists(os.path.join(DADOS, _f)):
        raise FileNotFoundError(f'Não achei {_f} em {DADOS}. Confira se a pasta dados/ está ao lado da pasta qgis/.')
print('Pasta do trabalho:', PASTA)
os.makedirs(SAIDA, exist_ok=True)
GPKG = os.path.join(SAIDA, 'ods11_campo_largo.gpkg')

# ---------------------------------------------------------------- QGIS
from qgis.core import QgsApplication
STANDALONE = QgsApplication.instance() is None
if STANDALONE:                         # rodando fora do QGIS (linha de comando)
    QgsApplication.setPrefixPath('/usr', True)
    _app = QgsApplication([], False); _app.initQgis()
    sys.path.append('/usr/share/qgis/python/plugins')
    from processing.core.Processing import Processing
    Processing.initialize()
import processing
from qgis.core import (QgsVectorLayer, QgsProject, QgsCoordinateReferenceSystem, QgsVectorFileWriter,
    QgsCoordinateTransformContext, QgsGraduatedSymbolRenderer, QgsRendererRange, QgsFillSymbol,
    QgsCategorizedSymbolRenderer, QgsRendererCategory, QgsMarkerSymbol, QgsLineSymbol, QgsSingleSymbolRenderer,
    QgsPrintLayout, QgsLayoutItemMap, QgsLayoutItemLabel, QgsLayoutItemLegend, QgsLayoutItemScaleBar,
    QgsLayoutItemPicture, QgsLayoutItemShape, QgsLayoutPoint, QgsLayoutSize, QgsUnitTypes, QgsLayoutExporter,
    QgsRectangle, QgsLegendStyle, QgsTextFormat, QgsSymbolLayerUtils, QgsLayoutMeasurement, QgsLegendRenderer,
    QgsLayerTreeLayer, QgsSimpleFillSymbolLayer, QgsLayoutItemMapGrid, QgsGeometry, QgsLayoutItemPage)
from qgis.PyQt.QtGui import QColor, QFont
from qgis.PyQt.QtCore import Qt

CRS = 'EPSG:31982'                     # SIRGAS 2000 / UTM zona 22S
BBOX_WKT = 'POLYGON((-49.5882 -25.5119,-49.4426 -25.5119,-49.4426 -25.3276,-49.5882 -25.3276,-49.5882 -25.5119))'
FONTE = 'Overpass'                     # instale scripts/fonts/*.ttf; se faltar, o QGIS usa a padrão
OSM = os.path.join(DADOS, 'map.osm')
proj = QgsProject.instance(); proj.clear(); proj.setCrs(QgsCoordinateReferenceSystem(CRS))


def run(alg, **p):
    p.setdefault('OUTPUT', 'TEMPORARY_OUTPUT')
    return processing.run(alg, p)['OUTPUT']


def salvar(lyr, nome):
    """Grava a camada no GeoPackage de saída e devolve a camada lida de lá."""
    o = QgsVectorFileWriter.SaveVectorOptions(); o.driverName = 'GPKG'; o.layerName = nome
    o.actionOnExistingFile = QgsVectorFileWriter.CreateOrOverwriteLayer if os.path.exists(GPKG) else QgsVectorFileWriter.CreateOrOverwriteFile
    QgsVectorFileWriter.writeAsVectorFormatV3(lyr, GPKG, QgsCoordinateTransformContext(), o)
    return QgsVectorLayer(f'{GPKG}|layername={nome}', nome, 'ogr')


def osm(camada):
    return QgsVectorLayer(f'{OSM}|layername={camada}', camada, 'ogr')


def tag(k, vals):                      # nos pontos do OSM as tags ficam em other_tags
    return ' OR '.join(f'"other_tags" LIKE \'%"{k}"=>"{v}"%\'' for v in vals)


print('1/7 Equipamentos do OpenStreetMap')
SAUDE, LAZER = ['clinic', 'hospital'], ['park', 'playground', 'pitch', 'sports_centre', 'stadium']
inbbox = f"within($geometry, geom_from_wkt('{BBOX_WKT}'))"


def equip(k, vals):
    p = run('native:extractbyexpression', INPUT=osm('points'), EXPRESSION=f'({tag(k, vals)}) AND {inbbox}')
    poly = run('native:extractbyexpression', INPUT=osm('multipolygons'),
               EXPRESSION=f'"{k}" IN ({",".join(repr(v) for v in vals)})')
    poly = run('native:pointonsurface', INPUT=poly)                              # Ponto na superfície
    poly = run('native:extractbyexpression', INPUT=poly, EXPRESSION=inbbox)
    m = run('native:mergevectorlayers', LAYERS=[p, poly], CRS=QgsCoordinateReferenceSystem('EPSG:4326'))
    m = run('native:fieldcalculator', INPUT=m, FIELD_NAME='tipo', FIELD_TYPE=2, FIELD_LENGTH=30,
            FORMULA=f'coalesce("{k}", regexp_substr("other_tags", \'"{k}"=>"([^"]+)"\'))')
    m = run('native:retainfields', INPUT=m, FIELDS=['osm_id', 'osm_way_id', 'name', 'tipo'])
    return run('native:reprojectlayer', INPUT=m, TARGET_CRS=QgsCoordinateReferenceSystem(CRS))  # Reprojetar


saude = salvar(equip('amenity', SAUDE), 'saude')
lazer = salvar(equip('leisure', LAZER), 'lazer')
vias = run('native:extractbyexpression', INPUT=osm('lines'),
           EXPRESSION="\"highway\" IN ('motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street')")
vias = salvar(run('native:reprojectlayer', INPUT=vias, TARGET_CRS=QgsCoordinateReferenceSystem(CRS)), 'vias')
print('   saúde:', saude.featureCount(), '| lazer:', lazer.featureCount())

print('2/7 Setores censitários do IBGE')
setores_pr = QgsVectorLayer(os.path.join(DADOS, 'PR_setores_CD2022.shp'), 'setores_pr', 'ogr')
mun = run('native:extractbyexpression', INPUT=setores_pr, EXPRESSION='"CD_MUN" = \'4104204\'')
mun = run('native:reprojectlayer', INPUT=mun, TARGET_CRS=QgsCoordinateReferenceSystem(CRS))
limite = salvar(run('native:dissolve', INPUT=mun), 'municipio')
bbox_utm = f"transform(geom_from_wkt('{BBOX_WKT}'), 'EPSG:4326', '{CRS}')"
urb = run('native:extractbyexpression', INPUT=mun, EXPRESSION='"SITUACAO" = \'Urbana\'')
sede = run('native:extractbyexpression', INPUT=urb,
           EXPRESSION=f'"NM_DIST" = \'Campo Largo\' AND within(centroid($geometry), {bbox_utm})')

print('3/7 Mancha urbana contínua (sem Bateias, Ferraria e núcleos isolados)')
b = run('native:buffer', INPUT=sede, DISTANCE=100, DISSOLVE=True, SEGMENTS=8)   # Buffer de 100 m dissolvido
partes = run('native:multiparttosingleparts', INPUT=b)                          # Multipartes para partes simples
partes = run('native:fieldcalculator', INPUT=partes, FIELD_NAME='area', FIELD_TYPE=0, FORMULA='$area')
maior = run('native:extractbyexpression', INPUT=partes, EXPRESSION='"area" = maximum("area")')
mancha = salvar(run('native:buffer', INPUT=maior, DISTANCE=-100, SEGMENTS=8), 'mancha')
pos = run('native:pointonsurface', INPUT=sede)
tol = run('native:buffer', INPUT=mancha, DISTANCE=150)
dentro = run('native:extractbylocation', INPUT=pos, PREDICATE=[6], INTERSECT=tol)  # 6 = está dentro
ids = sorted({f['CD_SETOR'] for f in dentro.getFeatures()})
lista = ','.join(f"'{i}'" for i in ids)
setores = run('native:extractbyexpression', INPUT=sede, EXPRESSION=f'"CD_SETOR" IN ({lista})')
excl = salvar(run('native:extractbyexpression', INPUT=urb, EXPRESSION=f'"CD_SETOR" NOT IN ({lista})'), 'excluidos')
print('   setores na mancha:', len(ids), '| urbanos excluídos:', excl.featureCount())

print('4/7 Densidade demográfica (Calculadora de campo)')
setores = run('native:fieldcalculator', INPUT=setores, FIELD_NAME='pop', FIELD_TYPE=1, FORMULA='coalesce("v0001", 0)')
setores = run('native:fieldcalculator', INPUT=setores, FIELD_NAME='dens', FIELD_TYPE=0, FIELD_PRECISION=1,
              FORMULA='"pop" / "AREA_KM2"')

print('5/7 Distância do centroide ao equipamento mais próximo')
cent = run('native:centroids', INPUT=setores)                                    # Centroides


def distancia(hubs, campo):
    d = run('qgis:distancetonearesthubpoints', INPUT=cent, HUBS=hubs, FIELD='tipo', UNIT=0)  # Distância ao hub
    d = run('native:fieldcalculator', INPUT=d, FIELD_NAME=campo, FIELD_TYPE=0, FIELD_PRECISION=1, FORMULA='"HubDist"')
    return run('native:retainfields', INPUT=d, FIELDS=['CD_SETOR', campo])


for hubs, campo in [(saude, 'd_saude'), (lazer, 'd_lazer')]:
    setores = run('native:joinattributestable', INPUT=setores, FIELD='CD_SETOR', INPUT_2=distancia(hubs, campo),
                  FIELD_2='CD_SETOR', FIELDS_TO_COPY=[campo], METHOD=1)          # Unir atributos pelo campo

print('6/7 Classes de distância')
setores = run('native:fieldcalculator', INPUT=setores, FIELD_NAME='c_saude', FIELD_TYPE=2, FIELD_LENGTH=12, FORMULA=
              "CASE WHEN \"d_saude\" <= 500 THEN '0-500 m' WHEN \"d_saude\" <= 1000 THEN '500-1000 m' "
              "WHEN \"d_saude\" <= 2000 THEN '1000-2000 m' ELSE '>2000 m' END")
setores = run('native:fieldcalculator', INPUT=setores, FIELD_NAME='c_lazer', FIELD_TYPE=2, FIELD_LENGTH=12, FORMULA=
              "CASE WHEN \"d_lazer\" <= 400 THEN '0-400 m' WHEN \"d_lazer\" <= 800 THEN '400-800 m' "
              "WHEN \"d_lazer\" <= 1600 THEN '800-1600 m' ELSE '>1600 m' END")
setores = salvar(setores, 'setores')
buf = {}
for hubs, nome, raios in [(saude, 'saude', [500, 1000]), (lazer, 'lazer', [400, 800])]:
    for r in raios:
        buf[(nome, r)] = salvar(run('native:buffer', INPUT=hubs, DISTANCE=r, DISSOLVE=True, SEGMENTS=24), f'buffer_{nome}_{r}')

POP = sum(f['pop'] for f in setores.getFeatures())
AREA = sum(f['AREA_KM2'] for f in setores.getFeatures())


def soma(campo, classes):
    t = {c: 0 for c in classes}
    for f in setores.getFeatures(): t[f[campo]] += f['pop']
    return t


CL_S = ['0-500 m', '500-1000 m', '1000-2000 m', '>2000 m']
CL_L = ['0-400 m', '400-800 m', '800-1600 m', '>1600 m']
TS, TL = soma('c_saude', CL_S), soma('c_lazer', CL_L)
pct = lambda t, ks: sum(t[k] for k in ks) / POP * 100
br = lambda x, d=1: f'{x:,.{d}f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
print(f'   população: {POP} | densidade média: {POP/AREA:.0f} hab./km²')
print('   saúde:', {k: round(v / POP * 100, 1) for k, v in TS.items()})
print('   lazer:', {k: round(v / POP * 100, 1) for k, v in TL.items()})

# ---------------------------------------------------------------- estilos
INK, PAPEL, MAG = '#13242e', '#fbfbf2', '#d6127e'
DENS = ['#f6ecd9', '#e9c99a', '#d89a5c', '#b8642a', '#7a3510']
ACC = ['#1f8a5b', '#9fd09a', '#f2b366', '#d6453a']


def fill(cor, borda='#ffffff', w=0.15):
    return QgsFillSymbol.createSimple({'color': cor, 'outline_color': borda, 'outline_width': str(w)})


def copia(lyr, nome):
    c = QgsVectorLayer(lyr.source(), nome, 'ogr'); proj.addMapLayer(c, False); return c


def estilo_dens(l):
    lim = [(0, 1000, 'até 1.000'), (1000, 2000, '1.000 – 2.000'), (2000, 3500, '2.000 – 3.500'),
           (3500, 6000, '3.500 – 6.000'), (6000, 1e9, 'acima de 6.000')]
    l.setRenderer(QgsGraduatedSymbolRenderer('dens', [QgsRendererRange(a, b, fill(c), t) for (a, b, t), c in zip(lim, DENS)]))


def estilo_cls(l, campo, classes):
    l.setRenderer(QgsCategorizedSymbolRenderer(campo, [QgsRendererCategory(c, fill(k), c.replace('-', ' – ').replace('>', 'mais de ')) for c, k in zip(classes, ACC)]))


def simples(l, sym):
    l.setRenderer(QgsSingleSymbolRenderer(sym)); return l


def contexto(sufixo):
    """Camadas de fundo de cada mapa: município, área urbana excluída e vias."""
    m = simples(copia(limite, f'Município ({sufixo})'), fill('#f1efe3', '#c9c5b4', .3))
    e = copia(excl, 'Área urbana fora do estudo')
    lp = QgsFillSymbol.createSimple({'color': '#e4e1d3', 'outline_style': 'no'})
    from qgis.core import QgsLinePatternFillSymbolLayer
    pat = QgsLinePatternFillSymbolLayer(); pat.setLineAngle(45); pat.setDistance(1.2); pat.setColor(QColor('#b0ab98'))
    lp.appendSymbolLayer(pat); e.setRenderer(QgsSingleSymbolRenderer(lp))
    v = copia(vias, f'Vias ({sufixo})')
    v.setRenderer(QgsSingleSymbolRenderer(QgsLineSymbol.createSimple({'color': '#9aa3a4', 'width': '0.15'})))
    return [m, e, v]


def pontos(lyr, nome, forma, cor):
    l = copia(lyr, nome)
    return simples(l, QgsMarkerSymbol.createSimple({'name': forma, 'color': cor, 'outline_color': '#ffffff', 'outline_width': '0.5', 'size': '3.6'}))


def anel(lyr, nome, tracejado):
    l = copia(lyr, nome)
    return simples(l, QgsFillSymbol.createSimple({'style': 'no', 'outline_color': INK, 'outline_width': '0.35',
                                                  'outline_style': 'dash' if tracejado else 'solid'}))


# ---------------------------------------------------------------- layouts
def fmt_txt(tam, cor=INK, negrito=False):
    f = QgsTextFormat(); fn = QFont(FONTE); fn.setBold(negrito); f.setFont(fn); f.setSize(tam); f.setColor(QColor(cor)); return f


def rotulo(lay, txt, x, y, w, h, tam, cor=INK, negrito=False):
    i = QgsLayoutItemLabel(lay); i.setText(txt); i.setTextFormat(fmt_txt(tam, cor, negrito))
    i.attemptMove(QgsLayoutPoint(x, y, QgsUnitTypes.LayoutMillimeters)); i.attemptResize(QgsLayoutSize(w, h, QgsUnitTypes.LayoutMillimeters))
    lay.addLayoutItem(i); return i


def retangulo(lay, x, y, w, h, cor):
    r = QgsLayoutItemShape(lay); r.setShapeType(QgsLayoutItemShape.Rectangle)
    r.setSymbol(QgsFillSymbol.createSimple({'color': cor, 'outline_style': 'no'}))
    r.attemptMove(QgsLayoutPoint(x, y, QgsUnitTypes.LayoutMillimeters)); r.attemptResize(QgsLayoutSize(w, h, QgsUnitTypes.LayoutMillimeters))
    lay.addLayoutItem(r); return r


def extensao():
    r = mancha.extent(); r.grow(500)
    alvo = 187 / 172                                          # proporção do quadro do mapa (L/A)
    w, h = r.width(), r.height(); cx, cy = r.center().x(), r.center().y()
    if w / h < alvo: w = h * alvo
    else: h = w / alvo
    return QgsRectangle(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)


def layout(nome, titulo, camadas, legenda_titulo, destaque, destaque_txt, cor_destaque, tabela, nota, na_legenda):
    lay = QgsPrintLayout(proj); lay.initializeDefaults(); lay.setName(nome)
    lay.pageCollection().page(0).setPageSize('A4', QgsLayoutItemPage.Portrait)
    retangulo(lay, 0, 0, 210, 28, INK); retangulo(lay, 0, 28, 210, 1.6, MAG)
    rotulo(lay, 'ODS 11 · CIDADES E COMUNIDADES SUSTENTÁVEIS', 12, 5, 186, 6, 7.5, '#ff8fc4', True)
    rotulo(lay, titulo, 12, 10, 186, 11, 21, '#ffffff', True)
    rotulo(lay, 'Campo Largo (PR) · mancha urbana contínua da sede · Censo 2022', 12, 21, 186, 6, 9, '#c6d3d8')
    # mapa principal
    mp = QgsLayoutItemMap(lay); mp.attemptMove(QgsLayoutPoint(12, 34)); mp.attemptResize(QgsLayoutSize(187, 172))
    mp.setLayers(camadas); mp.setCrs(QgsCoordinateReferenceSystem(CRS)); mp.setExtent(extensao())
    mp.setBackgroundColor(QColor(PAPEL)); mp.setFrameEnabled(True); mp.setFrameStrokeColor(QColor(INK))
    mp.setFrameStrokeWidth(QgsLayoutMeasurement(0.35))
    lay.addLayoutItem(mp)
    g = QgsLayoutItemMapGrid('Grade UTM', mp); g.setIntervalX(2000); g.setIntervalY(2000)
    g.setStyle(QgsLayoutItemMapGrid.Cross); g.setCrossLength(1.5); g.setAnnotationEnabled(True)
    g.setAnnotationFormat(QgsLayoutItemMapGrid.Decimal); g.setAnnotationPrecision(0)
    g.setAnnotationTextFormat(fmt_txt(5.5, '#7c8a90'))
    g.setGridLineColor(QColor('#c9c5b4')); mp.grids().addGrid(g)
    # norte e escala
    na = QgsLayoutItemPicture(lay); na.setPicturePath(QgsSymbolLayerUtils.svgSymbolNameToPath('arrows/NorthArrow_11.svg', proj.pathResolver()))
    na.attemptMove(QgsLayoutPoint(184, 38)); na.attemptResize(QgsLayoutSize(11, 15)); na.setLinkedMap(mp); lay.addLayoutItem(na)
    sb = QgsLayoutItemScaleBar(lay); sb.setStyle('Single Box'); sb.setLinkedMap(mp); sb.applyDefaultSize()
    sb.setUnits(QgsUnitTypes.DistanceKilometers); sb.setUnitLabel('km'); sb.setUnitsPerSegment(0.5); sb.setNumberOfSegments(4)
    sb.setNumberOfSegmentsLeft(0); sb.setTextFormat(fmt_txt(6.5)); sb.setBackgroundEnabled(True); sb.setBackgroundColor(QColor(255, 255, 255, 220))
    sb.attemptMove(QgsLayoutPoint(16, 194)); lay.addLayoutItem(sb)
    # número em destaque
    rotulo(lay, destaque, 12, 210, 90, 12, 22, cor_destaque, True)
    import textwrap
    rotulo(lay, textwrap.fill(destaque_txt, 52), 12, 223, 80, 10, 7.5)
    # legenda
    lg = QgsLayoutItemLegend(lay); lg.setLinkedMap(mp); lg.setAutoUpdateModel(False); lg.setTitle(legenda_titulo)
    root = lg.model().rootGroup(); root.removeAllChildren()
    for c in na_legenda:
        n = root.addLayer(c)
        if not isinstance(c.renderer(), QgsSingleSymbolRenderer):     # classes: o título geral já explica
            QgsLegendRenderer.setNodeLegendStyle(n, QgsLegendStyle.Hidden)
    for st in [QgsLegendStyle.Title, QgsLegendStyle.Subgroup, QgsLegendStyle.SymbolLabel]:
        lg.rstyle(st).setTextFormat(fmt_txt(8 if st == QgsLegendStyle.Title else 6.8, negrito=st != QgsLegendStyle.SymbolLabel))
    lg.setSymbolHeight(2.8); lg.setSymbolWidth(5); lg.setBackgroundEnabled(False)
    lg.setColumnCount(2); lg.setSplitLayer(False); lg.setEqualColumnWidth(False)
    lg.attemptMove(QgsLayoutPoint(12, 234)); lay.addLayoutItem(lg)
    # tabela de população por classe
    rotulo(lay, tabela[0], 96, 210, 60, 5, 7.5, negrito=True)
    rotulo(lay, '\n'.join(tabela[1]), 96, 216, 62, 40, 7)
    # localização
    rotulo(lay, 'Localização no Paraná', 160, 210, 40, 5, 7, negrito=True)
    loc = QgsLayoutItemMap(lay); loc.attemptMove(QgsLayoutPoint(160, 216)); loc.attemptResize(QgsLayoutSize(38, 28))
    loc.setCrs(pr_l.crs()); loc.setLayers([pr_cl, pr_l]); loc.setExtent(pr_l.extent()); loc.setBackgroundEnabled(False); lay.addLayoutItem(loc)
    rotulo(lay, 'Em rosa: Campo Largo', 160, 245, 40, 5, 6, '#7c8a90')
    # rodapé
    retangulo(lay, 12, 270, 186, .2, '#d9d6c6')
    rotulo(lay, 'Fontes: IBGE, Censo Demográfico 2022 (setores com atributos) e Malha Municipal 2024; '
           '© colaboradores do OpenStreetMap (ODbL).\nProjeção: SIRGAS 2000 / UTM zona 22S (EPSG:31982). '
           'Elaborado no QGIS por João Victor Rodrigues Bueno, 2026. GA222 · UFPR.\n' + nota, 12, 272, 186, 16, 5.8, '#44545c')
    proj.layoutManager().addLayout(lay)
    pdf = os.path.join(SAIDA, nome + '.pdf')
    QgsLayoutExporter(lay).exportToPdf(pdf, QgsLayoutExporter.PdfExportSettings())
    return pdf


print('7/7 Layouts e PDFs')
pr = QgsVectorLayer(os.path.join(DADOS, 'PR_Municipios_2024.shp'), 'Paraná', 'ogr')
pr = salvar(run('native:simplifygeometries', INPUT=pr, TOLERANCE=0.003), 'parana'); pr.setName('Paraná')
pr_l = simples(pr, fill('#e8e5d6', '#ffffff', .05)); proj.addMapLayer(pr_l, False)
pr_cl = salvar(run('native:extractbyexpression', INPUT=pr, EXPRESSION='"CD_MUN" = \'4104204\''), 'campo_largo_pr')
pr_cl.setName('Campo Largo'); simples(pr_cl, fill(MAG, MAG, .1)); proj.addMapLayer(pr_cl, False)

linhas = lambda t, cls: [f'{c.replace("-", " – "):<14} {br(t[c] / POP * 100)}%   ({br(t[c], 0)} hab.)' for c in cls]
NOTA = 'Distância euclidiana do centroide do setor ao equipamento mais próximo. Equipamentos do OSM, que pode estar incompleto.'

# mapa 1
d = copia(setores, 'Densidade'); estilo_dens(d)
LB = ['até 1.000', '1.000 – 2.000', '2.000 – 3.500', '3.500 – 6.000', 'acima de 6.000']
td = {k: 0 for k in LB}
for f in setores.getFeatures():
    x = f['dens']; td[LB[sum(x >= b for b in [1000, 2000, 3500, 6000])]] += f['pop']
ctx1 = contexto('mapa 1')
pdfs = [layout('mapa1_densidade', 'Densidade demográfica', [d, ctx1[1], ctx1[2], ctx1[0]],
               'Habitantes por km²', br(POP / AREA, 0) + ' hab./km²',
               f'densidade média da mancha urbana ({br(POP, 0)} habitantes em {setores.featureCount()} setores)', '#a8551b',
               ('População por classe de densidade', [f'{k:<16} {br(v / POP * 100)}%' for k, v in td.items()]),
               'Classes por quantis aproximados (arredondados). Densidade = população residente (v0001) ÷ área do setor.',
               [d, ctx1[1]])]

# mapa 2
s2 = copia(setores, 'Distância à saúde'); estilo_cls(s2, 'c_saude', CL_S); c2 = contexto('mapa 2')
p2 = pontos(saude, 'Clínica ou hospital (OSM)', 'cross_fill', MAG)
b2a, b2b = anel(buf[('saude', 500)], 'Buffer de 500 m', False), anel(buf[('saude', 1000)], 'Buffer de 1.000 m', True)
pdfs.append(layout('mapa2_acesso_saude', 'Acesso a unidades de saúde',
                   [p2, b2a, b2b, s2, c2[1], c2[2], c2[0]],
                   'Distância do setor à unidade mais próxima', br(pct(TS, CL_S[:2])) + '%',
                   'da população mora a até 1 km de uma clínica ou hospital', MAG,
                   ('População por faixa de distância', linhas(TS, CL_S)), NOTA, [s2, p2, b2a, b2b, c2[1]]))

# mapa 3
s3 = copia(setores, 'Distância ao lazer'); estilo_cls(s3, 'c_lazer', CL_L); c3 = contexto('mapa 3')
p3 = pontos(lazer, 'Parque, playground ou quadra (OSM)', 'triangle', INK)
b3a, b3b = anel(buf[('lazer', 400)], 'Buffer de 400 m', False), anel(buf[('lazer', 800)], 'Buffer de 800 m', True)
pdfs.append(layout('mapa3_acesso_lazer', 'Acesso a áreas verdes e de lazer',
                   [p3, b3a, b3b, s3, c3[1], c3[2], c3[0]],
                   'Distância do setor ao equipamento mais próximo', br(pct(TL, CL_L[:2])) + '%',
                   'da população mora a até 800 m de um parque, playground ou quadra', '#1f8a5b',
                   ('População por faixa de distância', linhas(TL, CL_L)), NOTA, [s3, p3, b3a, b3b, c3[1]]))

# camadas principais visíveis no painel de camadas
root = proj.layerTreeRoot()
for l in [setores, mancha, saude, lazer, vias, excl, limite] + list(buf.values()):
    proj.addMapLayer(l)
proj.writeEntryBool('Paths', '/Absolute', False)          # caminhos relativos: a pasta pode ser movida
proj.write(os.path.join(SAIDA, 'ods11_campo_largo.qgz'))
print('Pronto:', *pdfs, sep='\n  ')
