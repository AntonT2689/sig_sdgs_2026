var wms_layers = [];

var format_Distribuicao_pelos_bairros_0 = new ol.format.GeoJSON();
var features_Distribuicao_pelos_bairros_0 = format_Distribuicao_pelos_bairros_0.readFeatures(json_Distribuicao_pelos_bairros_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distribuicao_pelos_bairros_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distribuicao_pelos_bairros_0.addFeatures(features_Distribuicao_pelos_bairros_0);
var lyr_Distribuicao_pelos_bairros_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distribuicao_pelos_bairros_0, 
                style: style_Distribuicao_pelos_bairros_0,
                popuplayertitle: 'Distribuicao_pelos_bairros',
                interactive: true,
    title: 'Distribuicao_pelos_bairros<br />\
    <img src="styles/legend/Distribuicao_pelos_bairros_0_0.png" /> <br />\
    <img src="styles/legend/Distribuicao_pelos_bairros_0_1.png" /> <br />\
    <img src="styles/legend/Distribuicao_pelos_bairros_0_2.png" /> <br />\
    <img src="styles/legend/Distribuicao_pelos_bairros_0_3.png" /> <br />\
    <img src="styles/legend/Distribuicao_pelos_bairros_0_4.png" /> <br />' });
var format_Area_interseccao_1 = new ol.format.GeoJSON();
var features_Area_interseccao_1 = format_Area_interseccao_1.readFeatures(json_Area_interseccao_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Area_interseccao_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Area_interseccao_1.addFeatures(features_Area_interseccao_1);
var lyr_Area_interseccao_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Area_interseccao_1, 
                style: style_Area_interseccao_1,
                popuplayertitle: 'Area_interseccao',
                interactive: false,
                title: '<img src="styles/legend/Area_interseccao_1.png" /> Area_interseccao'
            });
var format_Pontos_de_onibus_2 = new ol.format.GeoJSON();
var features_Pontos_de_onibus_2 = format_Pontos_de_onibus_2.readFeatures(json_Pontos_de_onibus_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pontos_de_onibus_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pontos_de_onibus_2.addFeatures(features_Pontos_de_onibus_2);
var lyr_Pontos_de_onibus_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pontos_de_onibus_2, 
                style: style_Pontos_de_onibus_2,
                popuplayertitle: 'Pontos_de_onibus',
                interactive: true,
                title: '<img src="styles/legend/Pontos_de_onibus_2.png" /> Pontos_de_onibus'
            });

lyr_Distribuicao_pelos_bairros_0.setVisible(true);lyr_Area_interseccao_1.setVisible(true);lyr_Pontos_de_onibus_2.setVisible(true);
var layersList = [lyr_Distribuicao_pelos_bairros_0,lyr_Area_interseccao_1,lyr_Pontos_de_onibus_2];
lyr_Distribuicao_pelos_bairros_0.set('fieldAliases', {'fid': 'fid', 'NM_BAIRRO': 'Bairro:', 'pop': 'População:', 'cob_fid': 'cob_fid', 'cob_NM_BAIRRO': 'cob_NM_BAIRRO', 'cob_count': 'cob_count', 'cob_unique': 'cob_unique', 'cob_min': 'cob_min', 'cob_max': 'cob_max', 'cob_range': 'cob_range', 'cob_sum': 'cob_sum', 'cob_mean': 'cob_mean', 'cob_median': 'cob_median', 'cob_stddev': 'cob_stddev', 'cob_minority': 'cob_minority', 'cob_majority': 'cob_majority', 'cob_q1': 'cob_q1', 'cob_q3': 'cob_q3', 'cob_iqr': 'cob_iqr', 'pct_500': 'Percentual até 500m de um ponto:', });
lyr_Area_interseccao_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'osm_id': 'osm_id', 'name': 'name', 'barrier': 'barrier', 'highway': 'highway', 'ref': 'ref', 'address': 'address', 'is_in': 'is_in', 'place': 'place', 'man_made': 'man_made', 'other_tags': 'other_tags', });
lyr_Pontos_de_onibus_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'osm_id': 'ID OSM:', 'name': 'Nome:', 'barrier': 'barrier', 'highway': 'highway', 'ref': 'ref', 'address': 'address', 'is_in': 'is_in', 'place': 'place', 'man_made': 'man_made', 'other_tags': 'other_tags', });
lyr_Distribuicao_pelos_bairros_0.set('fieldImages', {'fid': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'pop': 'Range', 'cob_fid': 'TextEdit', 'cob_NM_BAIRRO': 'TextEdit', 'cob_count': 'Range', 'cob_unique': 'Range', 'cob_min': 'TextEdit', 'cob_max': 'TextEdit', 'cob_range': 'TextEdit', 'cob_sum': 'TextEdit', 'cob_mean': 'TextEdit', 'cob_median': 'TextEdit', 'cob_stddev': 'TextEdit', 'cob_minority': 'TextEdit', 'cob_majority': 'TextEdit', 'cob_q1': 'TextEdit', 'cob_q3': 'TextEdit', 'cob_iqr': 'TextEdit', 'pct_500': 'TextEdit', });
lyr_Area_interseccao_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'osm_id': 'TextEdit', 'name': 'TextEdit', 'barrier': 'TextEdit', 'highway': 'TextEdit', 'ref': 'TextEdit', 'address': 'TextEdit', 'is_in': 'TextEdit', 'place': 'TextEdit', 'man_made': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Pontos_de_onibus_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'osm_id': 'TextEdit', 'name': 'TextEdit', 'barrier': 'TextEdit', 'highway': 'TextEdit', 'ref': 'TextEdit', 'address': 'TextEdit', 'is_in': 'TextEdit', 'place': 'TextEdit', 'man_made': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Distribuicao_pelos_bairros_0.set('fieldLabels', {'fid': 'hidden field', 'NM_BAIRRO': 'inline label - visible with data', 'pop': 'hidden field', 'cob_fid': 'hidden field', 'cob_NM_BAIRRO': 'hidden field', 'cob_count': 'hidden field', 'cob_unique': 'hidden field', 'cob_min': 'hidden field', 'cob_max': 'hidden field', 'cob_range': 'hidden field', 'cob_sum': 'hidden field', 'cob_mean': 'hidden field', 'cob_median': 'hidden field', 'cob_stddev': 'hidden field', 'cob_minority': 'hidden field', 'cob_majority': 'hidden field', 'cob_q1': 'hidden field', 'cob_q3': 'hidden field', 'cob_iqr': 'hidden field', 'pct_500': 'inline label - always visible', });
lyr_Area_interseccao_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'osm_id': 'no label', 'name': 'no label', 'barrier': 'no label', 'highway': 'no label', 'ref': 'no label', 'address': 'no label', 'is_in': 'no label', 'place': 'no label', 'man_made': 'no label', 'other_tags': 'no label', });
lyr_Pontos_de_onibus_2.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'osm_id': 'inline label - visible with data', 'name': 'inline label - always visible', 'barrier': 'hidden field', 'highway': 'hidden field', 'ref': 'hidden field', 'address': 'hidden field', 'is_in': 'hidden field', 'place': 'hidden field', 'man_made': 'hidden field', 'other_tags': 'hidden field', });
lyr_Pontos_de_onibus_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});