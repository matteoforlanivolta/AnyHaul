// AnyHaul
//
// LanguageFAB.js
// Creato 20/03/2024
//
// Tasto "fluttuante" per cambiare lingua

var fabelem;
var isfabopen = false;

let LanguageFAB = {
    isOpen: function() {
        return isfabopen;
    },
    getElement: function() {
        return fabelem;
    },
    close: function() {
        if(isfabopen) {
            var popup = document.getElementById("LangPopup");
            popup.remove();
        }
        isfabopen = false;
    },
    showPopup: function() {
        // Da implementare:
        // Calcolare spazio sopra e sotto al tasto,
        // in base a questo "spawnare" il popup
        // in posizione popup + padding + altezza popup (da definire in css)

        // :D gonna kms
        if(!isfabopen) {
            var style = getComputedStyle(fabelem);

            console.log("fab top: " + style.top + "\n100vh/2: " + Helpers.getVh(100)/2);
    
            var popup = document.createElement("div");
            popup.id = "LangPopup";

            //Ordine
            var Ordine = ["it","en","es","fr","ru","ar","el"];
            
            var i = 0;
            var y = 0;
            for(const Figlio of Ordine) {
                console.log(Figlio);
                console.log(y);
                y = y +1 ;
                var langElem = document.createElement("div");
                langElem.className = "LangElem";
                langElem.id = "Lang_" + Figlio;
                langElem.setAttribute("lang", Figlio);

                var bandiera = document.createElement("img");
                bandiera.className = "Bandiera";
                bandiera.src ="Bandiere/" + Figlio + ".svg";
                   
                var languageText = document.createTextNode(Figlio);
                
                popup.appendChild(langElem);
                langElem.appendChild(bandiera);
                langElem.appendChild(languageText);


                if(Figlio == Localization.getLoadedLocaleString()) {
                    var spacer = document.createElement("div");
                    spacer.classList.add("Spacer");
                    langElem.appendChild(spacer);

                    var checkIcon = document.createElement("span");
                    checkIcon.classList.add("material-symbols-outlined");
                    langElem.classList.add("ActiveLang");
                    checkIcon.innerText = "check";
                    langElem.appendChild(checkIcon);
                }

                langElem.onclick = ((e) => {
                    Localization.changeLang(e.target.getAttribute("lang"));
                    LanguageFAB.close();
                });

                i++;
            }
    
            popup.style.right = style.right;
            document.body.appendChild(popup);

            var popupStyle = getComputedStyle(popup);

            console.log("popup h: " + popupStyle.height);

            if(parseFloat(style.top, 10) > Helpers.getVh(100)/2) {
                popup.style.top = parseFloat(style.top, 10) - (parseFloat(style.height, 10)/2) - parseFloat(popupStyle.height, 10) + 'px';
            } else {
                popup.style.top = parseFloat(style.top, 10) + parseFloat(style.height, 10) + 10 + 'px';
            }
        } else {
            var popup = document.getElementById("LangPopup");
            popup.remove();
        }
       
        isfabopen = !isfabopen;
    },
    init: function() {
        fabelem = document.getElementById("LanguageFAB");
    }
};

Helpers.onLoad(LanguageFAB.init);