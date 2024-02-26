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
        for(var i of document.getElementsByTagName("sidebar")) {
            var sidebar = document.createElement("div");
            sidebar.innerHTML = i.innerHTML;
            for(var a of i.attributes) {
                sidebar.setAttribute(a.name, a.value);
            }

            sidebar.setAttribute("id", "Sidebar");

            sidebar.innerHTML = content + sidebar.innerHTML;

            i.replaceWith(sidebar);
        }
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