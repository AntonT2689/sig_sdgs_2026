var wms_layers = [];

var format_Metros_de_ciclovia_por_mil_habitantes_0 = new ol.format.GeoJSON();
var features_Metros_de_ciclovia_por_mil_habitantes_0 = format_Metros_de_ciclovia_por_mil_habitantes_0.readFeatures(json_Metros_de_ciclovia_por_mil_habitantes_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Metros_de_ciclovia_por_mil_habitantes_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Metros_de_ciclovia_por_mil_habitantes_0.addFeatures(features_Metros_de_ciclovia_por_mil_habitantes_0);
var lyr_Metros_de_ciclovia_por_mil_habitantes_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Metros_de_ciclovia_por_mil_habitantes_0, 
                style: style_Metros_de_ciclovia_por_mil_habitantes_0,
                popuplayertitle: 'Metros_de_ciclovia_por_mil_habitantes',
                interactive: true,
    title: 'Metros_de_ciclovia_por_mil_habitantes<br />\
    <img src="styles/legend/Metros_de_ciclovia_por_mil_habitantes_0_0.png" /> Sem ciclovia<br />\
    <img src="styles/legend/Metros_de_ciclovia_por_mil_habitantes_0_1.png" /> 0 - 44<br />\
    <img src="styles/legend/Metros_de_ciclovia_por_mil_habitantes_0_2.png" /> 44 - 106<br />\
    <img src="styles/legend/Metros_de_ciclovia_por_mil_habitantes_0_3.png" /> 106 - 177<br />\
    <img src="styles/legend/Metros_de_ciclovia_por_mil_habitantes_0_4.png" /> 177 - 304<br />\
    <img src="styles/legend/Metros_de_ciclovia_por_mil_habitantes_0_5.png" /> 304 - 1830<br />' });
var format_Ciclovias_1 = new ol.format.GeoJSON();
var features_Ciclovias_1 = format_Ciclovias_1.readFeatures(json_Ciclovias_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ciclovias_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ciclovias_1.addFeatures(features_Ciclovias_1);
var lyr_Ciclovias_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ciclovias_1, 
                style: style_Ciclovias_1,
                popuplayertitle: 'Ciclovias',
                interactive: false,
                title: '<img src="styles/legend/Ciclovias_1.png" /> Ciclovias'
            });

lyr_Metros_de_ciclovia_por_mil_habitantes_0.setVisible(true);lyr_Ciclovias_1.setVisible(true);
var layersList = [lyr_Metros_de_ciclovia_por_mil_habitantes_0,lyr_Ciclovias_1];
lyr_Metros_de_ciclovia_por_mil_habitantes_0.set('fieldAliases', {'fid': 'fid', 'NM_BAIRRO': 'Bairro:', 'pop': 'População:', 'LENGTH': 'LENGTH', 'COUNT': 'COUNT', 'km_cic': 'km_cic', 'm_1000hab': 'Metros de ciclovia por mil habitantes:', });
lyr_Ciclovias_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CODIGO': 'CODIGO', 'CLASSE': 'CLASSE', 'TIPO': 'TIPO', 'LOCALIZACA': 'LOCALIZACA', 'BAIRRO': 'BAIRRO', 'REGIONAL': 'REGIONAL', 'OBS': 'OBS', 'DATA': 'DATA', 'FONTE': 'FONTE', 'TIPO_2005': 'TIPO_2005', 'PAVIMENTO_': 'PAVIMENTO_', 'SINALIZACA': 'SINALIZACA', 'ILUMINACAO': 'ILUMINACAO', 'LARGURA_20': 'LARGURA_20', 'TIPO_2018': 'TIPO_2018', 'PAVIMENTO1': 'PAVIMENTO1', 'SINALIZA_1': 'SINALIZA_1', 'SINALIZA_2': 'SINALIZA_2', 'ILUMINAC_1': 'ILUMINAC_1', 'SHAPE_LEN': 'SHAPE_LEN', 'comp': 'comp', });
lyr_Metros_de_ciclovia_por_mil_habitantes_0.set('fieldImages', {'fid': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'pop': 'Range', 'LENGTH': 'TextEdit', 'COUNT': 'TextEdit', 'km_cic': 'TextEdit', 'm_1000hab': 'TextEdit', });
lyr_Ciclovias_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'CODIGO': 'TextEdit', 'CLASSE': 'TextEdit', 'TIPO': 'TextEdit', 'LOCALIZACA': 'TextEdit', 'BAIRRO': 'TextEdit', 'REGIONAL': 'TextEdit', 'OBS': 'TextEdit', 'DATA': 'TextEdit', 'FONTE': 'TextEdit', 'TIPO_2005': 'TextEdit', 'PAVIMENTO_': 'TextEdit', 'SINALIZACA': 'TextEdit', 'ILUMINACAO': 'TextEdit', 'LARGURA_20': 'TextEdit', 'TIPO_2018': 'TextEdit', 'PAVIMENTO1': 'TextEdit', 'SINALIZA_1': 'TextEdit', 'SINALIZA_2': 'TextEdit', 'ILUMINAC_1': 'TextEdit', 'SHAPE_LEN': 'TextEdit', 'comp': 'TextEdit', });
lyr_Metros_de_ciclovia_por_mil_habitantes_0.set('fieldLabels', {'fid': 'hidden field', 'NM_BAIRRO': 'inline label - always visible', 'pop': 'inline label - always visible', 'LENGTH': 'hidden field', 'COUNT': 'hidden field', 'km_cic': 'hidden field', 'm_1000hab': 'inline label - always visible', });
lyr_Ciclovias_1.set('fieldLabels', {'OBJECTID': 'no label', 'CODIGO': 'no label', 'CLASSE': 'no label', 'TIPO': 'no label', 'LOCALIZACA': 'no label', 'BAIRRO': 'no label', 'REGIONAL': 'no label', 'OBS': 'no label', 'DATA': 'no label', 'FONTE': 'no label', 'TIPO_2005': 'no label', 'PAVIMENTO_': 'no label', 'SINALIZACA': 'no label', 'ILUMINACAO': 'no label', 'LARGURA_20': 'no label', 'TIPO_2018': 'no label', 'PAVIMENTO1': 'no label', 'SINALIZA_1': 'no label', 'SINALIZA_2': 'no label', 'ILUMINAC_1': 'no label', 'SHAPE_LEN': 'no label', 'comp': 'no label', });
lyr_Ciclovias_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});