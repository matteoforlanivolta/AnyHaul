// AnyHaul
//
// Header.js
// Creato 13/02/2024
//
// Implementazione standard e riutilizzabile dell'header
// Per avere un header alla pagina aggiungere questo script alla pagina
// ed inserire un tag header vuoto nel body

// Valore costante con i contenuti dell'header
// Per comodita' editare separatamente in un editor html

let Header = {
    init: function(content) {
        // Caricamento del template
        Helpers.loadTemplate("header", "Header", content);
    }
};

Helpers.onLoad(function() {
    console.log("header: init!");
    // Leggo il file del template
    Helpers.readFile("/Templates/Header.html", function(res) {
        if(res != undefined) {
            Header.init(res);
            IconLoader.init();
            IconLoader.load();
            // Carico il relocator per i link
            // Per più info leggere Relocator.js
            Relocator.init();
        }
    });
});