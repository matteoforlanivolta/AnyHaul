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
            var currentStop = new CoordStop(trip["stops"][i]["name"], trip["stops"][i]["lat"], trip["stops"][i]["long"], trip["stops"][i]["done"], trip["stops"][i]["products"]);
            console.log(currentStop);
            tripStruct.stops.push(currentStop);
        }

        console.log(tripStruct);
        var tripname = document.getElementById("tripname");
        tripname.innerText = trip["name"];

        var sidebarElem = document.getElementById("Sidebar");

        LeafletMap.setCurrentTrip(tripStruct);

        LeafletMap.fillSidebar();

        //Helpers.readFile("/Templates/SidebarButtons.html", function(res) {
        //    // Continuare solo se non ci sono errori
        //    if(res != undefined) {                
        //        sidebarElem.innerHTML += res;
        //        IconLoader.load();
        //    }
        //});
        
        LeafletMap.setRouteAllNeutral(tripStruct);

        Helpers.readFile("/Templates/SidebarPreviewButtons.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {                
                sidebarElem.innerHTML += res;
                var startButton = document.getElementById("StartButton");
                startButton.onclick = function() {
                    OngoingTripSidebar.load(tripStruct);
                };
                IconLoader.load();
                Helpers.replaceLocaleStrings();
            }
        });

        //LeafletMap.setUserPos(tripStruct, 0);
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