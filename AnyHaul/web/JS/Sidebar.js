// AnyHaul
//
// Sidebar.js
// Creato 13/02/2024
//
// Implementazione standard e riutilizzabile della sidebar
// Per aggiungere la sidebar ad una pagina aggiungere questo script alla pagina
// ed inserire un tag sidebar vuoto nel body

let Sidebar = {
    init: function(content) {
        Localization.load(Localization.getStoredLang());
        // Carico il template della Sidebar
        Helpers.loadTemplate("sidebar", "Sidebar", content);
        Helpers.replaceLocaleStrings();
    }
};

// Esecuzione al caricamento della pagina 
Helpers.onLoad(function() {
    console.log("sidebar: innit bruv!");
    // Lettura del file template
    Helpers.readFile("/Templates/Sidebar.html", function(res) {
        if(res != undefined) {
            // alert(res);
            Sidebar.init(res);
            // Inizializzo le gesture per mobile
            Gestures.init();
            // Carico le icone
            IconLoader.load();
        }
    });
});