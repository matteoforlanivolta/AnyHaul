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
    isMobile: function() {
        if(window.matchMedia("(max-width: 800px)").matches) {
            return true;
        }

        return false;
    },
    // Da https://gist.github.com/Razoxane/5952ecdab0c5ce976e230750306c5d78
    reloadCSS: function() {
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
    }
}
