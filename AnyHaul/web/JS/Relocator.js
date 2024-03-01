// AnyHaul
//
// Relocator.js
// Creato 26/02/2024
//
// Relocator delle pagine, permette di specificare nelle pagine
// un percorso relativo (es. ../, .../) per riferirsi sempre
// alla directory dell'index.
// Per usare:
// Aggiungere alla pagina un div con id="rloc" e contenuto il percorso relativo.

let Relocator = {
    init: function() {
        // Carico il percorso relativo dal div[id="rloc"]
        var path = Helpers.getScriptPath();

        // Aggiorno tutti i link nella pagina con il percorso relativo
        for(var i of document.getElementsByTagName("a")) {
            var hrefRel = i.getAttribute("href");
            // Modifico solo i link locali, e non quelli http o https
            if(!hrefRel.startsWith("http") || !hrefRel.startsWith("https")) {
                i.href = path + hrefRel;
            } 
        }
    }
};

// Helpers.onLoad(function() {
//     console.log("reloc: init!");
//     Relocator.init();    
// });