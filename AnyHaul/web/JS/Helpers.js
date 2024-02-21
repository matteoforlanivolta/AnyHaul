// AnyHaul
//
// Helpers.js
// Creato 13/02/2024
//
// Serie di utility generiche da usare nel codice JS

let Helpers = {
    // Aggiunge una funzione alla lista di eventi "onload"
    // Utile se si hanno piu' script in una pagina
    // che devono fare qualcosa appena il sito si carica
    onLoad: function(fun) {
        // W3C standard
        if (window.addEventListener) {
            window.addEventListener('load', fun, false); // NB **not** 'onload'
        } 
        // Microsoft
        else if (window.attachEvent) {
          window.attachEvent('onload', fun);
        }
    },
    readFile: function(path, cbk) {
        var result;

        var client = new XMLHttpRequest();
        client.open('GET', path);
        client.onreadystatechange = function() {
            if(client.readyState == 4 && client.status == 200
                && client.responseText) {
                cbk(client.responseText);
            }
        }
        client.send();
    },
    isMobile: function() {
        if(window.matchMedia("(max-width: 800px)").matches) {
            return true;
        }

        return false;
    }
}
