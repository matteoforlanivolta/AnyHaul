// AnyHaul
//
// OngoingTripSidebar.js
// Creato 06/03/2024
//
// Implementazione standard e riutilizzabile della sidebar, vista "in corso"
// Questo script non dovrebbe essere inizializzato direttamente, ma dallo script TripSidebar esistente

var setTrip;
var storedView;
var isOTSReady = false;

let OngoingTripSidebar = {
    isReady: function() {
        return isOTSReady;
    },
    checkHasProducts: function() {
        var payButton = document.getElementById("PayButton");
        if(currentTrip.stops[posIndex].products.length == 0) {
            payButton.disabled = true;
        } else {
            payButton.disabled = false;
        }
    },
    reload: function() {
        var sidebarElem = document.getElementById("Sidebar");
        sidebarElem.innerHTML = storedView;
    },
    checkout: function() {
        var sidebarElem = document.getElementById("Sidebar");
        storedView = sidebarElem.innerHTML;
        sidebarElem.innerHTML = ""; // Svuotare la view

        Helpers.readFile("/Templates/SidebarBack.html", function(res) {
            if(res != undefined) {
                sidebarElem.innerHTML += res;

                var thisStop = setTrip.stops[LeafletMap.getPosIndex()];
                console.log(thisStop);

                for(var i = 0; i < thisStop.products.length; i++) {
                    var productContainer = document.createElement("div");
                    productContainer.className = "BackContainer";

                    var barcodeButton = document.createElement("div");
                    barcodeButton.id = "Barcode";

                    var barcodeIcon = document.createElement("span");
                    barcodeIcon.className = "material-symbols-outlined";
                    barcodeIcon.innerHTML = "barcode_scanner";

                    barcodeButton.appendChild(barcodeIcon);

                    var productText = document.createElement("h3");
                    productText.innerText = thisStop.products[i];

                    productContainer.appendChild(barcodeButton);
                    productContainer.appendChild(productText);

                    sidebarElem.appendChild(productContainer);
                }

                Helpers.readFile("/Templates/SidebarPay.html", function(res) {
                    if(res != undefined) {
                        sidebarElem.innerHTML += res;
                        IconLoader.load();
                        Helpers.replaceLocaleStrings();
                    }
                });
            }
        });        
    },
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
                LeafletMap.fillSidebar();            
                sidebarElem.innerHTML += res;

                OngoingTripSidebar.checkHasProducts();

                IconLoader.load();
                Helpers.replaceLocaleStrings();

                isOTSReady = true;
            }
        });
        console.log(trip);

        setTrip = trip;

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