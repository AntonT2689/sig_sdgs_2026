ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:31982").setExtent([651942.558883, 7156382.763144, 698416.428406, 7193360.056519]);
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
var format_Idosos_por_hectare_1 = new ol.format.GeoJSON();
var features_Idosos_por_hectare_1 = format_Idosos_por_hectare_1.readFeatures(json_Idosos_por_hectare_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Idosos_por_hectare_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Idosos_por_hectare_1.addFeatures(features_Idosos_por_hectare_1);
var lyr_Idosos_por_hectare_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Idosos_por_hectare_1, 
                style: style_Idosos_por_hectare_1,
                popuplayertitle: 'Idosos_por_hectare',
                interactive: true,
    title: 'Idosos_por_hectare<br />\
    <img src="styles/legend/Idosos_por_hectare_1_0.png" /> Sem dados<br />\
    <img src="styles/legend/Idosos_por_hectare_1_1.png" /> 0 - 148<br />\
    <img src="styles/legend/Idosos_por_hectare_1_2.png" /> 148 - 327<br />\
    <img src="styles/legend/Idosos_por_hectare_1_3.png" /> 327 - 538<br />\
    <img src="styles/legend/Idosos_por_hectare_1_4.png" /> 538 - 876<br />\
    <img src="styles/legend/Idosos_por_hectare_1_5.png" /> 876 - 1415<br />\
    <img src="styles/legend/Idosos_por_hectare_1_6.png" /> 1415 - 2136<br />\
    <img src="styles/legend/Idosos_por_hectare_1_7.png" /> 2136 - 3298<br />\
    <img src="styles/legend/Idosos_por_hectare_1_8.png" /> 3298 - 5913<br />' });
var format_Buffer_400m_2 = new ol.format.GeoJSON();
var features_Buffer_400m_2 = format_Buffer_400m_2.readFeatures(json_Buffer_400m_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:31982'});
var jsonSource_Buffer_400m_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffer_400m_2.addFeatures(features_Buffer_400m_2);
var lyr_Buffer_400m_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffer_400m_2, 
                style: style_Buffer_400m_2,
                popuplayertitle: 'Buffer_400m',
                interactive: true,
                title: '<img src="styles/legend/Buffer_400m_2.png" /> Buffer_400m'
            });

lyr_PR_muni_0.setVisible(true);lyr_Idosos_por_hectare_1.setVisible(true);lyr_Buffer_400m_2.setVisible(true);
var layersList = [lyr_PR_muni_0,lyr_Idosos_por_hectare_1,lyr_Buffer_400m_2];
lyr_PR_muni_0.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'NM_DIST', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'NM_BAIRRO', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', });
lyr_Idosos_por_hectare_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'CD_SETOR': 'Setor:', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'Região:', 'CD_UF': 'CD_UF', 'NM_UF': 'Unidade Federativa:', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'Município:', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'Distrito:', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'Bairro:', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'v0001': 'v0001', 'v0002': 'v0002', 'v0003': 'v0003', 'v0004': 'v0004', 'v0005': 'v0005', 'v0006': 'v0006', 'v0007': 'v0007', 'pop': 'População:', 'area_m2': 'area_m2', 'dens': 'dens', 'Agregados_': 'Agregados_', 'pop60': 'População de idosos:', 'dens60': 'Densidade', 'idosos_ha': 'Idosos por hectare:', });
lyr_Buffer_400m_2.set('fieldAliases', {'CODIGO': 'CODIGO', 'CODIGO_SMM': 'CODIGO_SMM', 'TIPO': 'TIPO', 'NOME': 'NOME', 'TEXTO_MAPA': 'TEXTO_MAPA', 'COD_SMMA': 'COD_SMMA', 'layer': 'layer', 'path': 'path', });
lyr_PR_muni_0.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', });
lyr_Idosos_por_hectare_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'v0001': 'TextEdit', 'v0002': 'TextEdit', 'v0003': 'TextEdit', 'v0004': 'TextEdit', 'v0005': 'TextEdit', 'v0006': 'TextEdit', 'v0007': 'TextEdit', 'pop': 'TextEdit', 'area_m2': 'TextEdit', 'dens': 'TextEdit', 'Agregados_': 'TextEdit', 'pop60': 'TextEdit', 'dens60': 'TextEdit', 'idosos_ha': 'TextEdit', });
lyr_Buffer_400m_2.set('fieldImages', {'CODIGO': 'TextEdit', 'CODIGO_SMM': 'TextEdit', 'TIPO': 'TextEdit', 'NOME': 'TextEdit', 'TEXTO_MAPA': 'TextEdit', 'COD_SMMA': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_PR_muni_0.set('fieldLabels', {'CD_SETOR': 'no label', 'SITUACAO': 'no label', 'CD_SIT': 'no label', 'CD_TIPO': 'no label', 'AREA_KM2': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'CD_MUN': 'no label', 'NM_MUN': 'no label', 'CD_DIST': 'no label', 'NM_DIST': 'no label', 'CD_SUBDIST': 'no label', 'NM_SUBDIST': 'no label', 'CD_BAIRRO': 'no label', 'NM_BAIRRO': 'no label', 'CD_NU': 'no label', 'NM_NU': 'no label', 'CD_FCU': 'no label', 'NM_FCU': 'no label', 'CD_AGLOM': 'no label', 'NM_AGLOM': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', });
lyr_Idosos_por_hectare_1.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'CD_SETOR': 'inline label - always visible', 'SITUACAO': 'hidden field', 'CD_SIT': 'hidden field', 'CD_TIPO': 'hidden field', 'AREA_KM2': 'hidden field', 'CD_REGIAO': 'hidden field', 'NM_REGIAO': 'hidden field', 'CD_UF': 'hidden field', 'NM_UF': 'hidden field', 'CD_MUN': 'hidden field', 'NM_MUN': 'hidden field', 'CD_DIST': 'hidden field', 'NM_DIST': 'hidden field', 'CD_SUBDIST': 'hidden field', 'NM_SUBDIST': 'hidden field', 'CD_BAIRRO': 'hidden field', 'NM_BAIRRO': 'inline label - always visible', 'CD_NU': 'hidden field', 'NM_NU': 'hidden field', 'CD_FCU': 'hidden field', 'NM_FCU': 'hidden field', 'CD_AGLOM': 'hidden field', 'NM_AGLOM': 'hidden field', 'CD_RGINT': 'hidden field', 'NM_RGINT': 'hidden field', 'CD_RGI': 'hidden field', 'NM_RGI': 'hidden field', 'CD_CONCURB': 'hidden field', 'NM_CONCURB': 'hidden field', 'v0001': 'hidden field', 'v0002': 'hidden field', 'v0003': 'hidden field', 'v0004': 'hidden field', 'v0005': 'hidden field', 'v0006': 'hidden field', 'v0007': 'hidden field', 'pop': 'hidden field', 'area_m2': 'hidden field', 'dens': 'hidden field', 'Agregados_': 'hidden field', 'pop60': 'inline label - always visible', 'dens60': 'hidden field', 'idosos_ha': 'inline label - always visible', });
lyr_Buffer_400m_2.set('fieldLabels', {'CODIGO': 'hidden field', 'CODIGO_SMM': 'hidden field', 'TIPO': 'hidden field', 'NOME': 'hidden field', 'TEXTO_MAPA': 'hidden field', 'COD_SMMA': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_Buffer_400m_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});