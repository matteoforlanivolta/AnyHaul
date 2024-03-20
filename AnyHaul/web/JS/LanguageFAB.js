// AnyHaul
//
// LanguageFAB.js
// Creato 20/03/2024
//
// Tasto "fluttuante" per cambiare lingua

let LanguageFAB = {
    showPopup: function() {
        // Da implementare:
        // Calcolare spazio sopra e sotto al tasto,
        // in base a questo "spawnare" il popup
        // in posizione popup + padding + altezza popup (da definire in css)

        // :D gonna kms
    },
    init: function() {
        Helpers.readFile("/Templates/LanguageFAB.html", function(res) {
            document.body.innerHTML += res;
            IconLoader.load();
        });
    }
};

Helpers.onLoad(LanguageFAB.init);