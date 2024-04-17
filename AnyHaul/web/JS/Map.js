// AnyHaul
//
// Map.js
// Creato 14/02/2024
//
// Caricamento ed interazione con la mappa
// usando leaflet-js

var map;
var userPos;
var posIndex = 0;
var currentTrip;
var route;
var tripDistance = 0;

// Velocita' del veicolo per calcolo delle durate
// 60 km/h
const userSpeed = 60;

// Icona della posizione utente
const userIcon = L.icon({
    iconUrl: 'Assets/MapPos.png',
    iconSize:     [38, 38], // size of the icon
    iconAnchor:   [38/2, 38/2], // point of the icon which will correspond to marker's location
});

const pinDone = L.icon({
    iconUrl: "Assets/Pin2Done.png",
    iconSize: [37.49, 43.5],
    iconAnchor: [37.49/2, 43.5]
});

const pinNotDone = L.icon({
    iconUrl: "Assets/Pin2NotDone.png",
    iconSize: [37.49, 43.5],
    iconAnchor: [37.49/2, 43.5]
});

const pinNeutral = L.icon({
    iconUrl: "Assets/Pin2Neutral.png",
    iconSize: [37.49, 43.5],
    iconAnchor: [37.49/2, 43.5]
});

let LeafletMap = {
    routeFound: function(e, triplen) {
        console.log(e);
        var summary = e.routes[e.routes.length-1].summary;
        console.log(summary.totalTime);
        tripDistance = summary.totalDistance/1000;
        var triplen = document.getElementById("triplen");
        triplen.innerText = LeafletMap.getTripLength(summary.totalTime);
    },
    endTrip: function(aborted) {
        currentTrip.stops[posIndex].done = true;
        LeafletMap.removeRoute();
        LeafletMap.setRoute(currentTrip);
        LeafletMap.removeUserPos();
        userPos = L.marker(
            [currentTrip.stops[posIndex].lat, currentTrip.stops[posIndex].lon],
            { icon: userIcon }
        ).addTo(map);

        TripEnd.load(currentTrip, currentTrip.stops.length, tripDistance, aborted);
    },
    // Ritorna l'istanza della mappa
    getMap: function() {
        return map;
    },
    // Rimuove il marker posizione dalla mappa
    removeUserPos: function() {
        if(userPos != undefined) {
            map.removeLayer(userPos);
        }
    },
    removeRoute: function() {
        map.eachLayer((layer) => {
            console.log(layer);
        });
        
        if(route != undefined) {
            map.removeLayer(route);
            route = null;
            map.eachLayer((layer) => {
                if(layer.options.waypoints && layer.options.waypoints.length) {
                    map.removeLayer(layer);
                }
                if(layer.options.path) {
                    map.removeLayer(layer);
                }
            });
        }
    },
    // Imposta la posizione dell'utente 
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
            LeafletMap.endTrip(false);
        }

        map.panTo(new L.LatLng(trip.stops[pos].lat, trip.stops[pos].lon));
    },
    fillSidebar: function() {
        var sidebarElem = document.getElementById("Sidebar");

        var stops = document.getElementById("Stops");
        if(stops == undefined) {
            stops = document.createElement("div");
            stops.id = "Stops";
            sidebarElem.appendChild(stops);
        }

        stops.innerHTML = "";

        var stopIndex = 0;
        var compIndex = 0;
        currentTrip.stops.forEach((stop) => {
            var stopContainer = document.createElement("div");
            stopContainer.className = "ContieniFermata";

            if(stop.name != "Hauler") {
                stops.appendChild(stopContainer);
            } else { 
                
            }

            var checkIcon = document.createElement("span");
            checkIcon.innerHTML = "distance";
            checkIcon.classList.add("material-symbols-outlined");
            checkIcon.classList.add("size-32");
            checkIcon.classList.add("SidebarFermata");

            if(stop.done && checkIcon.innerHTML != "check") {
                console.log(checkIcon);
                checkIcon.innerHTML = "check";
                checkIcon.classList.remove("anim");
                checkIcon.classList.add("anim");
                compIndex++;
            }

            stopContainer.appendChild(checkIcon);

            var textContainer = document.createElement("div");
            stopContainer.appendChild(textContainer);

            var stopTitle = document.createElement("h3");
            stopTitle.innerText = stop.name;

            textContainer.appendChild(stopTitle);

            var stopStatus = document.createElement("p");
            stopStatus.innerText = (stop.done) ? "Completata" : "Non Completata";
            stopStatus.setAttribute("locs", (stop.done) ? "Done" : "NotDone")

            textContainer.appendChild(stopStatus);

            stopIndex++;
        });

        Helpers.replaceLocaleStrings();
    },
    turnOffInteractions: function() {
        map.dragging.disable();
        map.touchZoom.disable();
        map.doubleClickZoom.disable();
        map.scrollWheelZoom.disable();
        map.boxZoom.disable();
        map.keyboard.disable();
        if (map.tap) map.tap.disable();
    },
    // Sposta la posizione utente avanti di una fermata
    proceedUserPos: function() {
        if(posIndex < currentTrip.stops.length-1) {
            currentTrip.stops[posIndex].done = true;
            LeafletMap.removeRoute();
            LeafletMap.setRoute(currentTrip);
            posIndex++;
            LeafletMap.removeUserPos();
            userPos = L.marker(
                [currentTrip.stops[posIndex].lat, currentTrip.stops[posIndex].lon],
                { icon: userIcon }
            ).addTo(map);

            OngoingTripSidebar.checkHasProducts();

        } else {
            // Gestire termine corsa
            LeafletMap.endTrip(false);
        }  

        map.panTo(new L.LatLng(currentTrip.stops[posIndex].lat, currentTrip.stops[posIndex].lon));
        LeafletMap.fillSidebar();
    },
    // Ritorna la posizione attuale
    getPosIndex: function() {
        return posIndex;
    },
    // Imposta il percorso da seguire sulla mappa
    setCurrentTrip: function(trip) {
        currentTrip = trip;
    },
    setRouteAllNeutral: function(trip) {
        console.log("routing");
        var mapPoly = [];
        trip.stops.forEach((stop) => {
            mapPoly.push(L.latLng(stop.lat, stop.lon));
        });

        route = L.Routing.control({
            waypoints: mapPoly,
            lineOptions: {
                styles: [{color: "#4b9cfe"}]
            },
            show: false,
            createMarker: function(i, w, n) {
                return L.marker(w.latLng, {
                    icon: pinNeutral,
                    draggable: false
                });
            }
        }).addTo(map);

        if(document.getElementById("triplen") != undefined) {
            route.on('routesfound', function(e) {
                LeafletMap.routeFound(e, document.getElementById("triplen"));
            });
        }
    },
    setRoute: function(trip) {
        console.log("routing +");
        var mapPoly = [];
        trip.stops.forEach((stop) => {
            mapPoly.push(L.latLng(stop.lat, stop.lon));
        });

        route = L.Routing.control({
            waypoints: mapPoly,
            lineOptions: {
                styles: [{color: "#4b9cfe"}]
            },
            createMarker: function(i, w, n) {
                console.log(i);
                var marker;
                if(trip.stops[i].done) {
                    marker = L.marker(w.latLng, {
                        icon: pinDone,
                        draggable: false
                    });
                } else {
                    marker = L.marker(w.latLng, {
                        icon: pinNotDone,
                        draggable: false
                    });
                }

                if(trip.stops[i].name == "Hauler") {
                    return undefined;
                }
                
                return marker;
            },
            show: false
        }).addTo(map);

        if(document.getElementById("triplen") != undefined) {
            route.on('routesfound', function(e) {
                LeafletMap.routeFound(e, document.getElementById("triplen"));
            });
        }
    },
    getTripLength: function(len) {
        var durataInSecondi = len;

        var h = Math.floor(durataInSecondi / 3600);
        var m = Math.floor((durataInSecondi % 3600) / 60);
        var s = Math.floor(durataInSecondi % 60);

        var risultato = "";
        if(h > 0) {
            risultato += h + "h ";
        }
        if(m > 0) {
            risultato += m + "m ";
        }
        if(s > 0) {
            risultato += s + "s ";
        }

        return risultato;
    },
    // Inizializzazione della mappa
    init: function() {
        L.Marker.prototype.options.icon = pinNeutral;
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