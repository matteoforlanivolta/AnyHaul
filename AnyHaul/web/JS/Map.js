// AnyHaul
//
// Sidebar.js
// Creato 14/02/2024
//
// Caricamento ed interazione con la mappa
// usando leaflet-js

let LeaftletMap = {
    // Inizializzazione della mappa
    init: function() {
        // Caricamento standard della mappa
        var map = L.map('map', {
            zoomControl: false
        }).setView([45.301075, 9.4165986], 13);

        // Caricamento delle tile da StadiaMaps (stile osm_bright)
        L.tileLayer('https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.{ext}', {
            minZoom: 0,
            maxZoom: 20,
            attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            ext: 'png'
        }).addTo(map);

        // Spostamento dei controlli zoom in basso a sinistra
        L.control.zoom({
            position: 'bottomleft'
        }).addTo(map);
    }
};

// Caricare la mappa quando la pagina è pronta
Helpers.onLoad(function() {
    console.log("map: init!");
    LeaftletMap.init();
});