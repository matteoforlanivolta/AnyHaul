let LeaftletMap = {
    init: function() {
        var map = L.map('map', {
            zoomControl: false
        }).setView([45.3097228, 9.503716], 13);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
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