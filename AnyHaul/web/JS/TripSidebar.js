// AnyHaul
//
// TripSidebar.js
// Creato 28/02/2024
//
// Implementazione standard e riutilizzabile della sidebar, vista "anteprima"
// Questo script non dovrebbe essere inizializzato direttamente, ma dallo script Sidebar esistente

// Namespace con le funzioni della view sidebar, durante l'anteprima di un viaggio
let TripSidebar = {
    // Caricamento del template in id=Sidebar
    init: function(content) {
        var sidebarElem = document.getElementById("Sidebar");

        sidebarElem.innerHTML = content;
    },
    // Caricamento dei dati della fermata, precedentemente passati da JSP
    fillData: function(trip) {
        var tripStruct = new CoordTrip(trip["name"], []);
        for(var i = 0; i < trip["stops"].length; i++) {
            var currentStop = new CoordStop(trip["stops"][i]["name"], trip["stops"][i]["lat"], trip["stops"][i]["long"], trip["stops"][i]["done"]);
            console.log(currentStop);
            tripStruct.stops.push(currentStop);
        }

        console.log(tripStruct);
        var tripname = document.getElementById("tripname");
        tripname.innerText = trip["name"];
        var tripsfill = document.getElementById("tripsfill");

        var sidebarElem = document.getElementById("Sidebar");

        var mapPoly = [];

        LeafletMap.setCurrentTrip(tripStruct);

        tripStruct.stops.forEach((stop) => {
            var stopContainer = document.createElement("div");
            stopContainer.className = "ContieniFermata";

            sidebarElem.appendChild(stopContainer);

            var checkIcon = document.createElement("span");
            checkIcon.innerHTML = (stop.done) ? "check" : "distance";
            checkIcon.classList.add("material-symbols-outlined");
            checkIcon.classList.add("size-32");

            stopContainer.appendChild(checkIcon);

            var textContainer = document.createElement("div");
            stopContainer.appendChild(textContainer);

            var stopTitle = document.createElement("h3");
            stopTitle.innerText = stop.name;

            textContainer.appendChild(stopTitle);

            var stopStatus = document.createElement("p");
            stopStatus.innerText = (stop.done) ? "Completata" : "Non Completata";

            textContainer.appendChild(stopStatus);

            mapPoly.push(L.latLng(stop.lat, stop.lon));
        });

        Helpers.readFile("/Templates/SidebarButtons.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {                
                sidebarElem.innerHTML += res;
                IconLoader.load();
            }
        });

        var getMap = LeafletMap.getMap();
        L.Routing.control({
            waypoints: mapPoly,
            lineOptions: {
                styles: [{color: "#4b9cfe"}]
            }
        }).addTo(getMap);

        LeafletMap.setUserPos(tripStruct, 0);
    },
    // Inizializzazione della view
    load: function(trip) {
        console.log("sidebar: load trip!");
        // Lettura del file del template
        Helpers.readFile("/Templates/TripSidebar.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {                
                // Carico il template
                TripSidebar.init(res);
                // Ricarico le icone
                IconLoader.load();
                // Carico i dati passati da JSP
                TripSidebar.fillData(trip);
            }
        });
    }
};