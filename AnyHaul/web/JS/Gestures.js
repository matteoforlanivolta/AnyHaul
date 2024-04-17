// AnyHaul
//
// Gestures.js
// Creato 21/02/2024
//
// Sistema di gesture mobile per la sidebar.
// Permette di aprire e chiudere la sidebar con un swipe up/down

// Elemento del DOM da spostare
var scrolledElement;
// Elemento DOM dell'header
var header;

// Posizione X e Y iniziale
var startX = 0;
var startY = 0;

// Posizione X e Y finale
var endX = 0;
var endY = 0;

// Boolean per verificare se la sidebar è aperta o chiusa
var isOpen = false;

var targets;

var prevHeight;

let Gestures = {
    // Per riportare ad altri script lo stato dell'apertura della sidebar
    getIsOpen: function() {
        return isOpen;
    },
    setIsOpen: function(val) {
        isOpen = val;
    },
    // Ottiene lo stato del tocco touchscreen "osservato"
    getTouch: function(event) {
        return event.changedTouches[0];
    },
    // Aprire la sidebar
    openSidebar: function() {
        // AVVISO: Magheggieria CSS strana
        if(!isOpen) {
            // Otteniamo lo stile calcolato dal CSS
            var comp = window.getComputedStyle(scrolledElement);
            var currentHeight = parseFloat(comp.getPropertyValue("height"), 10);
            var currentTop = parseFloat(comp.getPropertyValue("top"), 10);
    
            // Otteniamo lo stile calcolato dell'header
            header = document.getElementById("Header");

            var headerComp = window.getComputedStyle(header);
            var headerHeight = parseFloat(headerComp.getPropertyValue("height"), 10);
    
            prevHeight = currentHeight;

            // Scrollare la sidebar in base all'altezza dell'header e l'altezza della sidebar
            currentTop -= currentHeight - headerHeight;
            // Aggiungere "px" per rendere felice l'interpete CSS
            scrolledElement.style.top = currentTop + "px";
            // Riportare l'apertura della sidebar
            isOpen = true;
        }
    },
    // Chiudere la sidebar
    // Funziona allo stesso modo di openSidebar()
    // Ovviamente incrementa il valore "top" invece di decrementarlo
    closeSidebar: function() {
        if(isOpen) {
            var comp = window.getComputedStyle(scrolledElement);
            var currentHeight = parseFloat(comp.getPropertyValue("height"), 10);
            var currentTop = parseFloat(comp.getPropertyValue("top"), 10);
    
            var headerComp = window.getComputedStyle(header);
            var headerHeight = parseFloat(headerComp.getPropertyValue("height"), 10);
    
            currentTop += currentHeight - headerHeight;
            scrolledElement.style.top = currentTop + "px";
            isOpen = false;
        }
    },
    // Callback per gli eventi touch
    handle: function(event) {        
        // Controllare la direzione dello scroll
        if(targets.includes(event.target.id)) {
            if(endY < startY) {
                // Scroll up
                Gestures.openSidebar();
            } else if(endY > startY) {
                // Scroll down
                Gestures.closeSidebar();
            }
        }
    },
    // Evento di inizio tocco sul touchscreen
    touchStarted: function(event) {
        console.log("gesture: start");
        startX = Gestures.getTouch(event).screenX;
        startY = Gestures.getTouch(event).screenY;
    },
    // Evento di fine tocco sul touchscreen
    touchEnded: function(event) {
        console.log("gesture: end");
        console.log(event);
        endX = Gestures.getTouch(event).screenX;
        endY = Gestures.getTouch(event).screenY;
        Gestures.handle(event);
    },
    // Callback per gli eventi di ridimensionamento della pagina/finestra
    resizeHandler: function() {
        // Se siamo in dimensione mobile, abilitare le gesture
        LanguageFAB.close();

        var grabber = document.getElementById("Grabber");
        if(grabber != undefined) {
            grabber.remove();
        }

        if(Helpers.isMobile()) {
            grabber = document.createElement("div");
            grabber.id = "Grabber";
            grabber.innerHTML = "&nbsp;";

            scrolledElement.insertBefore(grabber, scrolledElement.firstChild);

            console.log("isMobile");
            scrolledElement.addEventListener('touchstart', Gestures.touchStarted);
            scrolledElement.addEventListener('touchend', Gestures.touchEnded);
        } else {
            // Se siamo in dimensione desktop, disabilitare le gesture
            console.log("isDesktop");
            isOpen = false;
            scrolledElement.removeAttribute("style");
            scrolledElement.removeEventListener('touchstart', Gestures.touchStarted, false);
            scrolledElement.removeEventListener('touchend', Gestures.touchEnded, false);
        }

        // Ricarico il CSS per computare le dimensioni correttamente
        // Reset della sidebar
        //Gestures.closeSidebar();
    },
    resizeEvent: function() {
        Helpers.reloadCSS();
        Gestures.resizeHandler();
    },
    // Inizializzazione delle gesture
    // Parametri:
    // elem: Se non viene passato undefined è il nome dell'elemento nel DOM da scrollare
    // gestureTargets: Se non viene passato undefined è un'array di elementi validi per lo scrolling
    // all'interno dell'elemento.
    init: function(elem, gestureTargets) {
        if(elem == undefined) {
            elem = "Sidebar"
        }
        if(gestureTargets == undefined) {
            targets = ["Sidebar", "sidebar-title"];
        } else {
            targets = gestureTargets;
        }
        console.log(elem);
        console.log(gestureTargets);

        console.log("gestures: init!");
        scrolledElement = document.getElementById(elem);
        header = document.getElementById("Header");
        Gestures.resizeHandler();
        window.onresize = Gestures.resizeEvent;
    },
    // Rimozione delle gesture
    destroy: function() {
        console.log("gestures: destroy!");
        window.onresize = undefined;
        scrolledElement.removeEventListener('touchstart', Gestures.touchStarted, false);
        scrolledElement.removeEventListener('touchend', Gestures.touchEnded, false);
        isOpen = false;
    }
};