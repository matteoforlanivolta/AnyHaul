// AnyHaul
//
// Sidebar.js
// Creato 13/02/2024
//
// Implementazione standard e riutilizzabile della sidebar
// Per aggiungere la sidebar ad una pagina aggiungere questo script alla pagina
// ed inserire un tag sidebar vuoto nel body

// Valore costante con i contenuti della sidebar
// Per comodita' editare separatamente in un editor html
// Ovviamente non sono ancora finiti... :p
const sidebarContent = `<h1>Richieste disponibili</h1>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>
<p>Contenuto di prova</p>`;

let Sidebar = {
    init: function() {
        for(var i of document.getElementsByTagName("sidebar")) {
            var header = document.createElement("div");
            header.innerHTML = i.innerHTML;
            for(var a of i.attributes) {
                header.setAttribute(a.name, a.value);
            }

            header.setAttribute("id", "Sidebar");

            header.innerHTML = sidebarContent;

            i.replaceWith(header);
        }
    }
};


Helpers.onLoad(function() {
    console.log("sidebar: init!");
    Sidebar.init();
});