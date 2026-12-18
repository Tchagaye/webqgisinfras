var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_Infrastructureseducatives_1 = new ol.format.GeoJSON();
var features_Infrastructureseducatives_1 = format_Infrastructureseducatives_1.readFeatures(json_Infrastructureseducatives_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Infrastructureseducatives_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Infrastructureseducatives_1.addFeatures(features_Infrastructureseducatives_1);
var lyr_Infrastructureseducatives_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Infrastructureseducatives_1, 
                style: style_Infrastructureseducatives_1,
                popuplayertitle: 'Infrastructures educatives',
                interactive: true,
    title: 'Infrastructures educatives<br />\
    <img src="styles/legend/Infrastructureseducatives_1_0.png" /> CEBNF/CPAF<br />\
    <img src="styles/legend/Infrastructureseducatives_1_1.png" /> CEG<br />\
    <img src="styles/legend/Infrastructureseducatives_1_2.png" /> Centre de formation<br />\
    <img src="styles/legend/Infrastructureseducatives_1_3.png" /> Complexe scolaire<br />\
    <img src="styles/legend/Infrastructureseducatives_1_4.png" /> Ecole franco-arabe/m�dersa<br />\
    <img src="styles/legend/Infrastructureseducatives_1_5.png" /> Ecole primaire<br />\
    <img src="styles/legend/Infrastructureseducatives_1_6.png" /> Institut ou �cole sup�rieure<br />\
    <img src="styles/legend/Infrastructureseducatives_1_7.png" /> Lyc�e d�enseignement g�n�ral<br />\
    <img src="styles/legend/Infrastructureseducatives_1_8.png" /> Lyc�e technique/professionnel<br />\
    <img src="styles/legend/Infrastructureseducatives_1_9.png" /> Pr�scolaire<br />\
    <img src="styles/legend/Infrastructureseducatives_1_10.png" /> <br />' });

lyr_communes_bf_0.setVisible(true);lyr_Infrastructureseducatives_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_Infrastructureseducatives_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', 'ind_nb_points_eau': 'ind_nb_points_eau', 'ind_menages_2025_fictif': 'ind_menages_2025_fictif', });
lyr_Infrastructureseducatives_1.set('fieldAliases', {'R�gion': 'R�gion', 'province': 'province', 'R�gion_1': 'R�gion_1', 'Commune': 'Commune', 'Arrondissement': 'Arrondissement', 'Villages': 'Villages', 'Nom de Infrastructures': 'Nom de Infrastructures', 'Nom complet de l\'infrastructure': 'Nom complet de l\'infrastructure', 'Categorie Infrastructure': 'Categorie Infrastructure', 'Etat infrastructure': 'Etat infrastructure', 'Accessibilite physique': 'Accessibilite physique', 'Fonctionnalite': 'Fonctionnalite', 'Materiaux_construction': 'Materiaux_construction', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Pr�cision': 'Pr�cision', 'Sources financement': 'Sources financement', 'Disponibilit� �lectricit�': 'Disponibilit� �lectricit�', 'Disponibilit� eau potable': 'Disponibilit� eau potable', });
lyr_communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', 'ind_nb_points_eau': 'Range', 'ind_menages_2025_fictif': 'Range', });
lyr_Infrastructureseducatives_1.set('fieldImages', {'R�gion': 'TextEdit', 'province': 'TextEdit', 'R�gion_1': 'TextEdit', 'Commune': 'TextEdit', 'Arrondissement': 'TextEdit', 'Villages': 'TextEdit', 'Nom de Infrastructures': 'TextEdit', 'Nom complet de l\'infrastructure': 'TextEdit', 'Categorie Infrastructure': 'TextEdit', 'Etat infrastructure': 'TextEdit', 'Accessibilite physique': 'TextEdit', 'Fonctionnalite': 'TextEdit', 'Materiaux_construction': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Altitude': 'TextEdit', 'Pr�cision': 'TextEdit', 'Sources financement': 'TextEdit', 'Disponibilit� �lectricit�': 'TextEdit', 'Disponibilit� eau potable': 'TextEdit', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'hidden field', 'code_com': 'inline label - always visible', 'nom': 'inline label - always visible', 'province': 'inline label - always visible', 'ind_nb_points_eau': 'inline label - always visible', 'ind_menages_2025_fictif': 'inline label - always visible', });
lyr_Infrastructureseducatives_1.set('fieldLabels', {'R�gion': 'inline label - always visible', 'province': 'inline label - always visible', 'R�gion_1': 'inline label - always visible', 'Commune': 'inline label - always visible', 'Arrondissement': 'inline label - always visible', 'Villages': 'inline label - always visible', 'Nom de Infrastructures': 'inline label - always visible', 'Nom complet de l\'infrastructure': 'inline label - always visible', 'Categorie Infrastructure': 'inline label - always visible', 'Etat infrastructure': 'inline label - always visible', 'Accessibilite physique': 'inline label - always visible', 'Fonctionnalite': 'inline label - always visible', 'Materiaux_construction': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Altitude': 'inline label - always visible', 'Pr�cision': 'inline label - always visible', 'Sources financement': 'inline label - always visible', 'Disponibilit� �lectricit�': 'inline label - always visible', 'Disponibilit� eau potable': 'inline label - always visible', });
lyr_Infrastructureseducatives_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});