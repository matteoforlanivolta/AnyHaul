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
const headerContents = `<button class="HeaderButton">
<icon class="HeaderIcon">history</icon>
</button>
<button class="HeaderButton">
<icon class="HeaderIcon">manage_accounts</icon>
</button>
<div class="HeaderSpacer">&nbsp;</div>
<h1 class="HeaderTitle">Any<span class="HeaderTitleHaul">Haul</span></h1>`;

let Header = {
    init: function() {
        for(var i of document.getElementsByTagName("header")) {
            var header = document.createElement("div");
            header.innerHTML = i.innerHTML;
            for(var a of i.attributes) {
                header.setAttribute(a.name, a.value);
            }

            header.setAttribute("id", "Header");

            header.innerHTML = headerContents;

            i.replaceWith(header);
        }
    }
};

Helpers.onLoad(function() {
    console.log("header: init!");
    Header.init();
});