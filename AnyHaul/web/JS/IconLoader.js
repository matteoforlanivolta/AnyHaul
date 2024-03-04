// AnyHaul
//
// IconLoader.js
// Creato 12/02/2024
//
// IMPORTANTE: QUESTO SCRIPT DEVE ESSERE
// CARICATO DOPO ALTRI SCRIPT CHE USANO LE ICONE (es. Header.js)
//
// Script per caricare le icone da Google Fonts.
// Per aggiungere un'icona ad una pagina, aggiungere questo script
// nell'head ed aggiungere alla pagina tag
// icon con il nome dell'icona come contenuto.

let IconLoader = {
    // Caricare le icone
    init: function() {
        // Aggiunta del font delle icone
        document.head.innerHTML += '<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />';
    },
    load: function() {
        // Rimpiazzo tutte i tag custom "icon" con span
        for(var i of document.getElementsByTagName("*")) {
            if(i.tagName.toLowerCase() == "icon") {
                var newElem = document.createElement("span");
                newElem.innerHTML = i.innerHTML;
                for(var a of i.attributes) {
                    newElem.setAttribute(a.name, a.value);
                }
                newElem.classList.add("material-symbols-outlined");

                i.replaceWith(newElem);
            }
        }
    }
};

// Helpers.onLoad(function() {
//     console.log("icons: init!");
//     IconLoader.load();
// });