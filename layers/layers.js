ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:20137").setExtent([473244.952321, 1573145.275157, 501658.160626, 1588500.157464]);
var wms_layers = [];


        var lyr_Terrain_0 = new ol.layer.Tile({
            'title': 'Terrain ',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_SatelliteImgery_1 = new ol.layer.Tile({
            'title': 'Satellite Imgery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LSA_2 = new ol.format.GeoJSON();
var features_LSA_2 = format_LSA_2.readFeatures(json_LSA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:20137'});
var jsonSource_LSA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LSA_2.addFeatures(features_LSA_2);
var lyr_LSA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LSA_2, 
                style: style_LSA_2,
                popuplayertitle: 'LSA',
                interactive: true,
    title: 'LSA<br />\
    <img src="styles/legend/LSA_2_0.png" /> Area closure on communal degraded land<br />\
    <img src="styles/legend/LSA_2_1.png" /> Biological SWC on Farmland and CSA<br />\
    <img src="styles/legend/LSA_2_2.png" /> Existing Community Forest Management<br />\
    <img src="styles/legend/LSA_2_3.png" /> Physical SWC measures on communal/degraded land<br />\
    <img src="styles/legend/LSA_2_4.png" /> Physical SWC on Farmland<br />\
    <img src="styles/legend/LSA_2_5.png" /> Physical Treatment of Gully<br />' });
var format_MhtsabAzmatiMajorWatershed_3 = new ol.format.GeoJSON();
var features_MhtsabAzmatiMajorWatershed_3 = format_MhtsabAzmatiMajorWatershed_3.readFeatures(json_MhtsabAzmatiMajorWatershed_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:20137'});
var jsonSource_MhtsabAzmatiMajorWatershed_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MhtsabAzmatiMajorWatershed_3.addFeatures(features_MhtsabAzmatiMajorWatershed_3);
var lyr_MhtsabAzmatiMajorWatershed_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MhtsabAzmatiMajorWatershed_3, 
                style: style_MhtsabAzmatiMajorWatershed_3,
                popuplayertitle: 'Mhtsab Azmati Major Watershed',
                interactive: false,
                title: '<img src="styles/legend/MhtsabAzmatiMajorWatershed_3.png" /> Mhtsab Azmati Major Watershed'
            });
var format_Photo_point_4 = new ol.format.GeoJSON();
var features_Photo_point_4 = format_Photo_point_4.readFeatures(json_Photo_point_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:20137'});
var jsonSource_Photo_point_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Photo_point_4.addFeatures(features_Photo_point_4);
var lyr_Photo_point_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Photo_point_4, 
                style: style_Photo_point_4,
                popuplayertitle: 'Photo_point',
                interactive: true,
                title: '<img src="styles/legend/Photo_point_4.png" /> Photo_point'
            });

lyr_Terrain_0.setVisible(true);lyr_SatelliteImgery_1.setVisible(true);lyr_LSA_2.setVisible(true);lyr_MhtsabAzmatiMajorWatershed_3.setVisible(true);lyr_Photo_point_4.setVisible(true);
var layersList = [lyr_Terrain_0,lyr_SatelliteImgery_1,lyr_LSA_2,lyr_MhtsabAzmatiMajorWatershed_3,lyr_Photo_point_4];
lyr_LSA_2.set('fieldAliases', {'Woreda_Nam': 'Woreda_Nam', 'Major_WS': 'Major_WS', 'Micro_WS': 'Micro_WS', 'LSN': 'LSN', 'LULC': 'LULC', 'Area_Ha': 'Area_Ha', 'Year_EC': 'Year_EC', 'Major_Acti': 'Major_Acti', });
lyr_MhtsabAzmatiMajorWatershed_3.set('fieldAliases', {'W_NAME': 'W_NAME', 'Major_W': 'Major_W', 'Z_NAME': 'Z_NAME', 'Micro_W': 'Micro_W', 'R_NAME': 'R_NAME', 'Basin_Name': 'Basin_Name', 'Project_Ph': 'Project_Ph', 'Area_ha': 'Area_ha', 'Area': 'Area', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'ImplStart': 'ImplStart', });
lyr_Photo_point_4.set('fieldAliases', {'ID': 'ID', 'Long': 'Long', 'Lati': 'Lati', 'Intrventio': 'Intrventio', });
lyr_LSA_2.set('fieldImages', {'Woreda_Nam': 'TextEdit', 'Major_WS': 'TextEdit', 'Micro_WS': 'TextEdit', 'LSN': 'TextEdit', 'LULC': 'TextEdit', 'Area_Ha': 'TextEdit', 'Year_EC': 'TextEdit', 'Major_Acti': 'TextEdit', });
lyr_MhtsabAzmatiMajorWatershed_3.set('fieldImages', {'W_NAME': 'TextEdit', 'Major_W': 'TextEdit', 'Z_NAME': 'TextEdit', 'Micro_W': 'TextEdit', 'R_NAME': 'TextEdit', 'Basin_Name': 'TextEdit', 'Project_Ph': 'TextEdit', 'Area_ha': 'TextEdit', 'Area': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'ImplStart': 'DateTime', });
lyr_Photo_point_4.set('fieldImages', {'ID': 'TextEdit', 'Long': 'TextEdit', 'Lati': 'TextEdit', 'Intrventio': 'ExternalResource', });
lyr_LSA_2.set('fieldLabels', {'Woreda_Nam': 'inline label - visible with data', 'Major_WS': 'inline label - visible with data', 'Micro_WS': 'inline label - visible with data', 'LSN': 'inline label - visible with data', 'LULC': 'inline label - visible with data', 'Area_Ha': 'inline label - visible with data', 'Year_EC': 'inline label - visible with data', 'Major_Acti': 'inline label - visible with data', });
lyr_MhtsabAzmatiMajorWatershed_3.set('fieldLabels', {'W_NAME': 'hidden field', 'Major_W': 'hidden field', 'Z_NAME': 'hidden field', 'Micro_W': 'inline label - visible with data', 'R_NAME': 'hidden field', 'Basin_Name': 'inline label - visible with data', 'Project_Ph': 'inline label - visible with data', 'Area_ha': 'inline label - visible with data', 'Area': 'hidden field', 'Longitude': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'ImplStart': 'inline label - visible with data', });
lyr_Photo_point_4.set('fieldLabels', {'ID': 'hidden field', 'Long': 'hidden field', 'Lati': 'hidden field', 'Intrventio': 'inline label - visible with data', });
lyr_Photo_point_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});