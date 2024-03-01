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
        Helpers.replaceTemplate("Sidebar", "Sidebar", content);
    },
    // Caricamento dei dati della fermata, precedentemente passati da JSP
    fillData: function(trip) {
        console.log(trip);
        var tripname = document.getElementById("tripname");
        tripname.innerText = trip["name"];
    },
    // Inizializzazione della view
    load: function(trip) {
        console.log("sidebar: load trip!");
        // Lettura del file del template
        Helpers.readFile("/Templates/TripSidebar.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {
                // alert(res);
                // Controllo stato della sidebar su mobile
                var reOpen = Gestures.getIsOpen();
                console.log("opn check: " + Gestures.getIsOpen());

                // Deinizializzo le gesture e carico il template
                Gestures.destroy();
                TripSidebar.init(res);
                // Ricarico le icone
                IconLoader.load();
                // Carico i dati passati da JSP
                TripSidebar.fillData(trip);
                // Reinizializzo le gesture e carico il template
                Gestures.init("Sidebar", ["Sidebar", "sidebar-title"]);
                // Riaprire la sidebar su mobile se era precedentemente aperta
                if(reOpen) {
                    console.log("opn: " + Gestures.getIsOpen());
                    Gestures.closeSidebar();
                    Gestures.openSidebar();

                    console.log("opn: " + Gestures.getIsOpen());
                }
            }
        });
    }
};