let LeaftletMap = {
    init: function() {
        var map = L.map('map', {
            zoomControl: false
        }).setView([45.3097228, 9.503716], 13);

        L.tileLayer('https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.{ext}', {
            minZoom: 0,
            maxZoom: 20,
            attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            ext: 'png'
        }).addTo(map);

        
        L.control.zoom({
            position: 'bottomleft'
        }).addTo(map);
    }
};

Helpers.onLoad(function() {
    console.log("map: init!");
    LeaftletMap.init();
});