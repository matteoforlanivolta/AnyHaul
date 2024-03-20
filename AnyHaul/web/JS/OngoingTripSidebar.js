// AnyHaul
//
// OngoingTripSidebar.js
// Creato 06/03/2024
//
// Implementazione standard e riutilizzabile della sidebar, vista "in corso"
// Questo script non dovrebbe essere inizializzato direttamente, ma dallo script TripSidebar esistente

let OngoingTripSidebar = {
    init: function(trip) {
        LeafletMap.removeRoute();
        LeafletMap.setRoute(trip);
        LeafletMap.setUserPos(trip, 0);

        var tripname = document.getElementById("tripname");
        tripname.innerText = trip["name"];

        var sidebarElem = document.getElementById("Sidebar");

        Helpers.readFile("/Templates/SidebarButtons.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {                
                sidebarElem.innerHTML += res;
                IconLoader.load();
                Helpers.replaceLocaleStrings();
            }
        });
        console.log(trip);

        LeafletMap.fillSidebar();


        //Gestures.init();
    },
    load: function(trip) {
        var sidebarElem = document.getElementById("Sidebar");

        Helpers.readFile("/Templates/OngoingSidebar.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {                
                Helpers.replaceTemplate("Sidebar", "Sidebar", res);
                Gestures.init(); // Le gestures vanno ricaricate perche' sostituiamo la Sidebar
                IconLoader.load();
                OngoingTripSidebar.init(trip);
            }
        });
    }
};