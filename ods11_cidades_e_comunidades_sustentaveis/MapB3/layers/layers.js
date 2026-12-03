ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:31982").setExtent([654108.965317, 7158549.169578, 700582.834839, 7195526.462953]);
var wms_layers = [];

var format_PR_muni_0 = new ol.format.GeoJSON();
var features_PR_muni_0 = format_PR_muni_0.readFeatures(json_PR_muni_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_PR_muni_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_muni_0.addFeatures(features_PR_muni_0);
var lyr_PR_muni_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_muni_0, 
                style: style_PR_muni_0,
                popuplayertitle: 'PR_muni',
                interactive: false,
                title: '<img src="styles/legend/PR_muni_0.png" /> PR_muni'
            });
var format_Ocupaes_em_faixa_de_APP_por_bacia_1 = new ol.format.GeoJSON();
var features_Ocupaes_em_faixa_de_APP_por_bacia_1 = format_Ocupaes_em_faixa_de_APP_por_bacia_1.readFeatures(json_Ocupaes_em_faixa_de_APP_por_bacia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Ocupaes_em_faixa_de_APP_por_bacia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ocupaes_em_faixa_de_APP_por_bacia_1.addFeatures(features_Ocupaes_em_faixa_de_APP_por_bacia_1);
var lyr_Ocupaes_em_faixa_de_APP_por_bacia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ocupaes_em_faixa_de_APP_por_bacia_1, 
                style: style_Ocupaes_em_faixa_de_APP_por_bacia_1,
                popuplayertitle: 'Ocupações_em_faixa_de_APP_por_bacia',
                interactive: false,
    title: 'Ocupações_em_faixa_de_APP_por_bacia<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_0.png" /> 0.0 - 10<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_1.png" /> 10 - 20<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_2.png" /> 20 - 40<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_3.png" /> 40 - 60<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_4.png" /> 60 - 80<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_5.png" /> 80 - 100<br />\
    <img src="styles/legend/Ocupaes_em_faixa_de_APP_por_bacia_1_6.png" /> 100 - 110<br />' });
var format_Ocupao_Irregular_2 = new ol.format.GeoJSON();
var features_Ocupao_Irregular_2 = format_Ocupao_Irregular_2.readFeatures(json_Ocupao_Irregular_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Ocupao_Irregular_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ocupao_Irregular_2.addFeatures(features_Ocupao_Irregular_2);
var lyr_Ocupao_Irregular_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ocupao_Irregular_2, 
                style: style_Ocupao_Irregular_2,
                popuplayertitle: 'Ocupação_Irregular',
                interactive: true,
                title: '<img src="styles/legend/Ocupao_Irregular_2.png" /> Ocupação_Irregular'
            });
var format_APP_30m_3 = new ol.format.GeoJSON();
var features_APP_30m_3 = format_APP_30m_3.readFeatures(json_APP_30m_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_APP_30m_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_APP_30m_3.addFeatures(features_APP_30m_3);
var lyr_APP_30m_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_APP_30m_3, 
                style: style_APP_30m_3,
                popuplayertitle: 'APP_30m',
                interactive: false,
                title: '<img src="styles/legend/APP_30m_3.png" /> APP_30m'
            });
var format_Limite_Curitiba_4 = new ol.format.GeoJSON();
var features_Limite_Curitiba_4 = format_Limite_Curitiba_4.readFeatures(json_Limite_Curitiba_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Limite_Curitiba_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limite_Curitiba_4.addFeatures(features_Limite_Curitiba_4);
var lyr_Limite_Curitiba_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limite_Curitiba_4, 
                style: style_Limite_Curitiba_4,
                popuplayertitle: 'Limite_Curitiba',
                interactive: false,
                title: '<img src="styles/legend/Limite_Curitiba_4.png" /> Limite_Curitiba'
            });

lyr_PR_muni_0.setVisible(true);lyr_Ocupaes_em_faixa_de_APP_por_bacia_1.setVisible(true);lyr_Ocupao_Irregular_2.setVisible(true);lyr_APP_30m_3.setVisible(true);lyr_Limite_Curitiba_4.setVisible(true);
var layersList = [lyr_PR_muni_0,lyr_Ocupaes_em_faixa_de_APP_por_bacia_1,lyr_Ocupao_Irregular_2,lyr_APP_30m_3,lyr_Limite_Curitiba_4];
lyr_PR_muni_0.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'NM_DIST', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'NM_BAIRRO', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', });
lyr_Ocupaes_em_faixa_de_APP_por_bacia_1.set('fieldAliases', {'COD_UH': 'COD_UH', 'NOME_UH': 'NOME_UH', 'COD_BACIA': 'COD_BACIA', 'NOME_BACIA': 'Bacia:', 'NUMPOINTS': 'Ocupações:', });
lyr_Ocupao_Irregular_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CODIGO': 'CODIGO', 'COD_IPPUC': 'COD_IPPUC', 'COD_SISPEH': 'COD_SISPEH', 'NOME': 'Nome:', 'NOME_COMPL': 'NOME_COMPL', 'CATEGORIA': 'Categorial', 'BAIRRO': 'Bairro:', 'REGIONAL': 'Regional:', 'QUADRICULA': 'Quadricula:', 'OBS': 'OBS', 'FONTE': 'Fonte:', 'CATEG_2000': 'CATEG_2000', 'CATEG_2005': 'CATEG_2005', 'CATEG_2010': 'CATEG_2010', 'CATEG_2012': 'CATEG_2012', 'CATEG_2014': 'CATEG_2014', 'INFO_EDIT_': 'INFO_EDIT_', 'CATEG_2016': 'CATEG_2016', 'INFO_EDIT1': 'INFO_EDIT1', 'NOME_ANTER': 'NOME_ANTER', 'SHAPE_AREA': 'Área:', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_APP_30m_3.set('fieldAliases', {'TIPO': 'TIPO', 'NOME': 'NOME', });
lyr_Limite_Curitiba_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'NM_DIST', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'NM_BAIRRO', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'v0001': 'v0001', 'v0002': 'v0002', 'v0003': 'v0003', 'v0004': 'v0004', 'v0005': 'v0005', 'v0006': 'v0006', 'v0007': 'v0007', 'app': 'app', 'area_m2': 'area_m2', 'pop': 'pop', 'dans': 'dans', });
lyr_PR_muni_0.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', });
lyr_Ocupaes_em_faixa_de_APP_por_bacia_1.set('fieldImages', {'COD_UH': 'TextEdit', 'NOME_UH': 'TextEdit', 'COD_BACIA': 'TextEdit', 'NOME_BACIA': 'TextEdit', 'NUMPOINTS': 'TextEdit', });
lyr_Ocupao_Irregular_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'CODIGO': 'TextEdit', 'COD_IPPUC': 'TextEdit', 'COD_SISPEH': 'TextEdit', 'NOME': 'TextEdit', 'NOME_COMPL': 'TextEdit', 'CATEGORIA': 'TextEdit', 'BAIRRO': 'TextEdit', 'REGIONAL': 'TextEdit', 'QUADRICULA': 'TextEdit', 'OBS': 'TextEdit', 'FONTE': 'TextEdit', 'CATEG_2000': 'TextEdit', 'CATEG_2005': 'TextEdit', 'CATEG_2010': 'TextEdit', 'CATEG_2012': 'TextEdit', 'CATEG_2014': 'TextEdit', 'INFO_EDIT_': 'TextEdit', 'CATEG_2016': 'TextEdit', 'INFO_EDIT1': 'TextEdit', 'NOME_ANTER': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LEN': 'TextEdit', });
lyr_APP_30m_3.set('fieldImages', {'TIPO': 'TextEdit', 'NOME': 'TextEdit', });
lyr_Limite_Curitiba_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'v0001': 'TextEdit', 'v0002': 'TextEdit', 'v0003': 'TextEdit', 'v0004': 'TextEdit', 'v0005': 'TextEdit', 'v0006': 'TextEdit', 'v0007': 'TextEdit', 'app': 'TextEdit', 'area_m2': 'TextEdit', 'pop': 'Range', 'dans': 'TextEdit', });
lyr_PR_muni_0.set('fieldLabels', {'CD_SETOR': 'no label', 'SITUACAO': 'no label', 'CD_SIT': 'no label', 'CD_TIPO': 'no label', 'AREA_KM2': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'CD_MUN': 'no label', 'NM_MUN': 'no label', 'CD_DIST': 'no label', 'NM_DIST': 'no label', 'CD_SUBDIST': 'no label', 'NM_SUBDIST': 'no label', 'CD_BAIRRO': 'no label', 'NM_BAIRRO': 'no label', 'CD_NU': 'no label', 'NM_NU': 'no label', 'CD_FCU': 'no label', 'NM_FCU': 'no label', 'CD_AGLOM': 'no label', 'NM_AGLOM': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', });
lyr_Ocupaes_em_faixa_de_APP_por_bacia_1.set('fieldLabels', {'COD_UH': 'hidden field', 'NOME_UH': 'hidden field', 'COD_BACIA': 'hidden field', 'NOME_BACIA': 'inline label - always visible', 'NUMPOINTS': 'inline label - always visible', });
lyr_Ocupao_Irregular_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'CODIGO': 'hidden field', 'COD_IPPUC': 'hidden field', 'COD_SISPEH': 'hidden field', 'NOME': 'inline label - visible with data', 'NOME_COMPL': 'hidden field', 'CATEGORIA': 'inline label - visible with data', 'BAIRRO': 'inline label - visible with data', 'REGIONAL': 'hidden field', 'QUADRICULA': 'hidden field', 'OBS': 'hidden field', 'FONTE': 'inline label - visible with data', 'CATEG_2000': 'hidden field', 'CATEG_2005': 'hidden field', 'CATEG_2010': 'hidden field', 'CATEG_2012': 'hidden field', 'CATEG_2014': 'hidden field', 'INFO_EDIT_': 'hidden field', 'CATEG_2016': 'hidden field', 'INFO_EDIT1': 'hidden field', 'NOME_ANTER': 'hidden field', 'SHAPE_AREA': 'inline label - visible with data', 'SHAPE_LEN': 'hidden field', });
lyr_APP_30m_3.set('fieldLabels', {'TIPO': 'no label', 'NOME': 'no label', });
lyr_Limite_Curitiba_4.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'CD_SETOR': 'hidden field', 'SITUACAO': 'hidden field', 'CD_SIT': 'hidden field', 'CD_TIPO': 'hidden field', 'AREA_KM2': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'CD_MUN': 'no label', 'NM_MUN': 'no label', 'CD_DIST': 'no label', 'NM_DIST': 'no label', 'CD_SUBDIST': 'no label', 'NM_SUBDIST': 'no label', 'CD_BAIRRO': 'no label', 'NM_BAIRRO': 'no label', 'CD_NU': 'no label', 'NM_NU': 'no label', 'CD_FCU': 'no label', 'NM_FCU': 'no label', 'CD_AGLOM': 'no label', 'NM_AGLOM': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'v0001': 'no label', 'v0002': 'no label', 'v0003': 'no label', 'v0004': 'no label', 'v0005': 'no label', 'v0006': 'no label', 'v0007': 'no label', 'app': 'no label', 'area_m2': 'no label', 'pop': 'no label', 'dans': 'no label', });
lyr_Limite_Curitiba_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});