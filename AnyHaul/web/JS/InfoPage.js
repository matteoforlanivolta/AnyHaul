// AnyHaul
//
// InfoPage.js
// Creato 21/04/2024
//
// Script per gestire la pagina "Chi Siamo"

var startY; 
var endY;

var paneContent;

var isPaneShown = false;

let InfoPage = {
    loadPane: function() {
        var overlay = document.getElementById("ChiSiamoOverlay");
        var content = document.getElementById("ChiSiamoContainer");
        
        if(!isPaneShown && document.getElementById("InfoPaneContainer") == undefined) {
            overlay.style.transform = "translateY(-100%)";
            content.style.transform = "translateY(-100vh)";
            setTimeout(() => {
                if(!isPaneShown) {
                    document.body.innerHTML += paneContent;
                    isPaneShown = true;
                    Helpers.reloadCSS();
                }
            }, 250);
        }
    },
    closePane: function() {
        var overlay = document.getElementById("ChiSiamoOverlay");
        var content = document.getElementById("ChiSiamoContainer");

        if(isPaneShown) {
            var pane = document.getElementById("InfoPaneContainer");
            pane.style.transform = "translateY(100%)";

            console.log("gone!");
            setTimeout(() => {
                if(isPaneShown) {
                    overlay.style.transform = "translateY(0)";
                    content.style.transform = "translateY(0)";
                    pane.remove();
                    isPaneShown = false;
                }
            }, 250);
            
        }

    },
    load: function() {
        Helpers.readFile("/Templates/InfoPane.html", function(res) {
            paneContent = res;
            InfoPage.init();
        });
    },
    init: function() {
        LeafletMap.turnOffInteractions();

        var overlay = document.getElementById("ChiSiamoOverlay");
        var content = document.getElementById("ChiSiamoContainer");

        window.ontouchstart = content.ontouchstart = (e) => {
            startY = e.changedTouches[0].screenY;
        }

        window.ontouchend = content.ontouchend = (e) => {
            if(e.changedTouches[0] != undefined) {
                endY = e.changedTouches[0].screenY;
                console.log("end " + endY + " start " + startY);
                if(endY < startY) {
                    InfoPage.loadPane();
                } else {
                    InfoPage.closePane();    
                }
            }
        }

        window.onwheel = (e) => {
            console.log("scroll " + e.deltaY);
            if(e.deltaY > 0) {
                InfoPage.loadPane();
            } else {
                InfoPage.closePane();
            }
        }
    }
}

Helpers.onLoad(InfoPage.load);