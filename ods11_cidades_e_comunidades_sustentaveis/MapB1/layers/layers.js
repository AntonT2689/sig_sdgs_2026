ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:31982").setExtent([652728.994096, 7157540.158362, 699202.863618, 7194517.451737]);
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
var format_Area_verde_por_habitante_1 = new ol.format.GeoJSON();
var features_Area_verde_por_habitante_1 = format_Area_verde_por_habitante_1.readFeatures(json_Area_verde_por_habitante_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Area_verde_por_habitante_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Area_verde_por_habitante_1.addFeatures(features_Area_verde_por_habitante_1);
var lyr_Area_verde_por_habitante_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Area_verde_por_habitante_1, 
                style: style_Area_verde_por_habitante_1,
                popuplayertitle: 'Area_verde_por_habitante',
                interactive: true,
    title: 'Area_verde_por_habitante<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_0.png" /> 0 - 1.1<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_1.png" /> 1.1 - 2.8<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_2.png" /> 2.8 - 4.8<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_3.png" /> 4.8 - 7.4<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_4.png" /> 7.4 - 10.3<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_5.png" /> 10.3 - 19.1<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_6.png" /> 19.1 - 34.5<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_7.png" /> 34.5 - 45.7<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_8.png" /> 45.7 - 91.1<br />\
    <img src="styles/legend/Area_verde_por_habitante_1_9.png" /> 91.1 - 102.2<br />' });
var format_Areas_verdes_2 = new ol.format.GeoJSON();
var features_Areas_verdes_2 = format_Areas_verdes_2.readFeatures(json_Areas_verdes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Areas_verdes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areas_verdes_2.addFeatures(features_Areas_verdes_2);
var lyr_Areas_verdes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areas_verdes_2, 
                style: style_Areas_verdes_2,
                popuplayertitle: 'Areas_verdes',
                interactive: true,
                title: '<img src="styles/legend/Areas_verdes_2.png" /> Areas_verdes'
            });

lyr_PR_muni_0.setVisible(true);lyr_Area_verde_por_habitante_1.setVisible(true);lyr_Areas_verdes_2.setVisible(true);
var layersList = [lyr_PR_muni_0,lyr_Area_verde_por_habitante_1,lyr_Areas_verdes_2];
lyr_PR_muni_0.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'NM_DIST', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'NM_BAIRRO', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', });
lyr_Area_verde_por_habitante_1.set('fieldAliases', {'fid': 'fid', 'NM_BAIRRO': 'Bairro:', 'pop': 'População:', 'Statistics by category_count': 'Statistics by category_count', 'Statistics by category_unique': 'Statistics by category_unique', 'Statistics by category_min': 'Statistics by category_min', 'Statistics by category_max': 'Statistics by category_max', 'Statistics by category_range': 'Statistics by category_range', 'Statistics by category_sum': 'Statistics by category_sum', 'Statistics by category_mean': 'Statistics by category_mean', 'Statistics by category_median': 'Statistics by category_median', 'Statistics by category_stddev': 'Statistics by category_stddev', 'Statistics by category_minority': 'Statistics by category_minority', 'Statistics by category_majority': 'Statistics by category_majority', 'Statistics by category_q1': 'Statistics by category_q1', 'Statistics by category_q3': 'Statistics by category_q3', 'Statistics by category_iqr': 'Statistics by category_iqr', 'm2_hab': 'm² de área verde por habitante:', });
lyr_Areas_verdes_2.set('fieldAliases', {'CODIGO': 'CODIGO', 'CODIGO_SMM': 'CODIGO_SMM', 'TIPO': 'Tipo', 'NOME': 'NOME', 'TEXTO_MAPA': 'TEXTO_MAPA', 'COD_SMMA': 'COD_SMMA', 'layer': 'layer', 'path': 'path', });
lyr_PR_muni_0.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', });
lyr_Area_verde_por_habitante_1.set('fieldImages', {'fid': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'pop': 'Range', 'Statistics by category_count': 'Range', 'Statistics by category_unique': 'Range', 'Statistics by category_min': 'TextEdit', 'Statistics by category_max': 'TextEdit', 'Statistics by category_range': 'TextEdit', 'Statistics by category_sum': 'TextEdit', 'Statistics by category_mean': 'TextEdit', 'Statistics by category_median': 'TextEdit', 'Statistics by category_stddev': 'TextEdit', 'Statistics by category_minority': 'TextEdit', 'Statistics by category_majority': 'TextEdit', 'Statistics by category_q1': 'TextEdit', 'Statistics by category_q3': 'TextEdit', 'Statistics by category_iqr': 'TextEdit', 'm2_hab': 'TextEdit', });
lyr_Areas_verdes_2.set('fieldImages', {'CODIGO': 'TextEdit', 'CODIGO_SMM': 'TextEdit', 'TIPO': 'TextEdit', 'NOME': 'TextEdit', 'TEXTO_MAPA': 'TextEdit', 'COD_SMMA': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_PR_muni_0.set('fieldLabels', {'CD_SETOR': 'no label', 'SITUACAO': 'no label', 'CD_SIT': 'no label', 'CD_TIPO': 'no label', 'AREA_KM2': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'CD_MUN': 'no label', 'NM_MUN': 'no label', 'CD_DIST': 'no label', 'NM_DIST': 'no label', 'CD_SUBDIST': 'no label', 'NM_SUBDIST': 'no label', 'CD_BAIRRO': 'no label', 'NM_BAIRRO': 'no label', 'CD_NU': 'no label', 'NM_NU': 'no label', 'CD_FCU': 'no label', 'NM_FCU': 'no label', 'CD_AGLOM': 'no label', 'NM_AGLOM': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', });
lyr_Area_verde_por_habitante_1.set('fieldLabels', {'fid': 'hidden field', 'NM_BAIRRO': 'inline label - always visible', 'pop': 'inline label - always visible', 'Statistics by category_count': 'hidden field', 'Statistics by category_unique': 'hidden field', 'Statistics by category_min': 'hidden field', 'Statistics by category_max': 'hidden field', 'Statistics by category_range': 'hidden field', 'Statistics by category_sum': 'hidden field', 'Statistics by category_mean': 'hidden field', 'Statistics by category_median': 'hidden field', 'Statistics by category_stddev': 'hidden field', 'Statistics by category_minority': 'hidden field', 'Statistics by category_majority': 'hidden field', 'Statistics by category_q1': 'hidden field', 'Statistics by category_q3': 'hidden field', 'Statistics by category_iqr': 'hidden field', 'm2_hab': 'inline label - always visible', });
lyr_Areas_verdes_2.set('fieldLabels', {'CODIGO': 'hidden field', 'CODIGO_SMM': 'hidden field', 'TIPO': 'no label', 'NOME': 'no label', 'TEXTO_MAPA': 'hidden field', 'COD_SMMA': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_Areas_verdes_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});