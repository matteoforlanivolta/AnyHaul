// AnyHaul
//
// Sidebar.js
// Creato 14/02/2024
//
// Caricamento ed interazione con la mappa
// usando leaflet-js

var map;
var userPos;
var posIndex = 0;
var currentTrip;

const userIcon = L.icon({
    iconUrl: 'Assets/MapPos.png',
    iconSize:     [38, 38], // size of the icon
    iconAnchor:   [38/2, 38/2], // point of the icon which will correspond to marker's location
});

let LeafletMap = {
    getMap: function() {
        return map;
    },
    removeUserPos: function() {
        if(userPos != undefined) {
            map.removeLayer(userPos);
        }
    },
    setUserPos: function(trip, pos) {
        if(posIndex < trip.stops.length-1) {
            LeafletMap.removeUserPos();
            userPos = L.marker(
                [trip.stops[pos].lat, trip.stops[pos].lon],
                { icon: userIcon }
            ).addTo(map);
            posIndex = pos;
        } else {
            // Gestire termine corsa
        }

        map.panTo(new L.LatLng(trip.stops[pos].lat, trip.stops[pos].lon));
    },
    proceedUserPos: function() {
        if(posIndex < currentTrip.stops.length-1) {
            posIndex++;
            LeafletMap.removeUserPos();
            userPos = L.marker(
                [currentTrip.stops[posIndex].lat, currentTrip.stops[posIndex].lon],
                { icon: userIcon }
            ).addTo(map);
        } else {
            // Gestire termine corsa
        }  

        map.panTo(new L.LatLng(currentTrip.stops[posIndex].lat, currentTrip.stops[posIndex].lon));
    },
    getPosIndex: function() {
        return posIndex;
    },
    setCurrentTrip: function(trip) {
        currentTrip = trip;
    },
    // Inizializzazione della mappa
    init: function() {
        L.Marker.prototype.options.icon = L.icon({
            iconUrl: "Assets/PinDone.png",
            iconSize: [24, 43.5],
            iconAnchor: [24/2, 43.5/2]
        });
        // Caricamento standard della mappa
        map = L.map('map', {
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
    LeafletMap.init();
});