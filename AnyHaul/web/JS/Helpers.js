// AnyHaul
//
// Helpers.js
// Creato 13/02/2024
//
// Serie di funzioni generiche da usare nel codice JS

let Helpers = {
    // Aggiunge una funzione alla lista di eventi "onload"
    // Utile se si hanno piu' script in una pagina
    // che devono fare qualcosa appena il sito si carica
    // Parametri:
    // fun: La funzione chiamata alla fine del caricamento della pagina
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
    // Lettura di un file. Se presente, utilizza il percorso relativo indicato.
    // Parametri di chiamata:
    // path: Stringa con il percorso del file da leggere
    // cbk: funzione di callback, eseguita quando i contenuti del file vengono caricati
    // La funzione di callback deve accettare un solo parametro, che verrà
    // "riempito" con una stringa contentente il testo del file.
    readFile: function(path, cbk) {
        var realPath = Helpers.getScriptPath() + path;

        var client = new XMLHttpRequest();
        client.open('GET', realPath);
        client.onreadystatechange = function() {
            if(client.readyState == 4 && client.status == 200
                && client.responseText) {
                cbk(client.responseText);
            }
        }
        client.send();
    },
    // Controlla se la pagina è in esecuzione su un PC o su un telefono.
    isMobile: function() {
        if(window.matchMedia("(max-width: 800px)").matches) {
            return true;
        }

        return false;
    },
    // Da https://gist.github.com/Razoxane/5952ecdab0c5ce976e230750306c5d78
    // Ricarica il file css locale "Main.css".
    reloadCSS: function() {
        console.log("CSS reloading!!!!");
        const links = document.getElementsByTagName('link');
            
        // Filtro i tag link nella pagina per trovare tutti gli stylesheet
        Array.from(links)
          .filter(link => link.rel.toLowerCase() === 'stylesheet' && link.href.includes("Main.css"))
          .forEach(link => {
            // Forzo il reload della risorsa via HTTP
            const url = new URL(link.href, location.href);
            url.searchParams.set('forceReload', Date.now());
            link.href = url.href;
        });
    },
    // Ritorna il percorso relativo se indicato nella pagina.
    // Per maggiori info controllare il file Relocator.js
    getScriptPath: function() {
        var attr = document.getElementById("rloc");
        console.log(attr);
        var ret;
        if(attr == undefined) {
            ret = "./";
        } else {
            ret = attr.innerText;
        }

        return ret;
    },
    // Caricamento di un template nel DOM.
    // Parametri:
    // replace: Tag dell'elemento da rimpiazzare con i contenuti del template
    // id: ID del nuovo contenitore div
    // content: Contenuti del template. Quasi sempre caricati da Helpers.readFile()
    loadTemplate: function(replace, id, content) {
        for(var i of document.getElementsByTagName(replace)) {
            var newView = document.createElement("div");
            newView.innerHTML = i.innerHTML;
            for(var a of i.attributes) {
                newView.setAttribute(a.name, a.value);
            }

            newView.setAttribute("id", id);

            newView.innerHTML = content + newView.innerHTML;

            i.replaceWith(newView);
        }
    },
    // Sostiuire un template già caricato con un altro.
    // Parametri:
    // id: ID del contenitore div da sostituire
    // newid: Nuovo ID del contenitore div
    // content: Contenuti del template. Quasi sempre caricati da Helpers.readFile()
    replaceTemplate: function(id, newid, content) {
        var i = document.getElementById(id);

        var newView = document.createElement("div");
        newView.innerHTML = i.innerHTML;
        for(var a of i.attributes) {
            newView.setAttribute(a.name, a.value);
        }

        newView.setAttribute("id", newid);

        newView.innerHTML = content;

        i.replaceWith(newView);
    },
    replaceLocaleStrings: function() {
        console.log("reload lang");
        for(var e of document.getElementsByTagName("*")) {
            if(e.hasAttribute("locs")) {
                var locs = e.getAttribute("locs");
                var te = e;
                Localization.waitForLocale((ls, lv) => {
                    te.innerText = Localization.getString(locs);
                });
            }
        }
    },
    // Ritorna il valore in pixel di un unita' di viewport height (vh)
    getVh: function(vh) {
        return Math.round(window.innerHeight / (100 / vh));
    }
}
