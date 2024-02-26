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
    init: function(contents) {
        for(var i of document.getElementsByTagName("header")) {
            var header = document.createElement("div");
            header.innerHTML = i.innerHTML;
            for(var a of i.attributes) {
                header.setAttribute(a.name, a.value);
            }

            header.setAttribute("id", "Header");

            header.innerHTML = contents;

            i.replaceWith(header);
        }
    }
};

Helpers.onLoad(function() {
    console.log("header: init!");
    Helpers.readFile("/Templates/Header.html", function(res) {
        if(res != undefined) {
            Header.init(res);
            IconLoader.load();
            Relocator.init();
        }
    });
});