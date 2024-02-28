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
        Helpers.loadTemplate("sidebar", "Sidebar", content);
    }
};

Helpers.onLoad(function() {
    console.log("sidebar: init!");
    Helpers.readFile("/Templates/Sidebar.html", function(res) {
        if(res != undefined) {
            // alert(res);
            Sidebar.init(res);
            Gestures.init();
            IconLoader.load();
        }
    });
});