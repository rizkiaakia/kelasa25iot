var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_building_1 = new ol.format.GeoJSON();
var features_building_1 = format_building_1.readFeatures(json_building_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_1.addFeatures(features_building_1);
var lyr_building_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_1, 
                style: style_building_1,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_1.png" /> building'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_building_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_building_1];
lyr_building_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'descriptio': 'descriptio', 'addr_stree': 'addr_stree', 'nohousenum': 'nohousenum', 'operator_t': 'operator_t', 'capacity_1': 'capacity_1', 'building_s': 'building_s', 'building_f': 'building_f', 'building_c': 'building_c', 'addr_full': 'addr_full', 'addr_city': 'addr_city', });
lyr_building_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'descriptio': '', 'addr_stree': '', 'nohousenum': '', 'operator_t': '', 'capacity_1': '', 'building_s': '', 'building_f': '', 'building_c': '', 'addr_full': '', 'addr_city': '', });
lyr_building_1.set('fieldLabels', {'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'inline label - visible with data', 'building': 'inline label - visible with data', 'descriptio': 'inline label - visible with data', 'addr_stree': 'header label - visible with data', 'nohousenum': 'inline label - visible with data', 'operator_t': 'inline label - visible with data', 'capacity_1': 'inline label - visible with data', 'building_s': 'inline label - visible with data', 'building_f': 'inline label - visible with data', 'building_c': 'inline label - visible with data', 'addr_full': 'inline label - visible with data', 'addr_city': 'inline label - visible with data', });
lyr_building_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});