var startY; 
var endY;

let InfoPage = {
    init: function() {
        LeafletMap.turnOffInteractions();

        var overlay = document.getElementById("ChiSiamoOverlay");
        var content = document.getElementById("ChiSiamoContainer");

        overlay.ontouchstart = content.ontouchstart = (e) => {
            startY = e.changedTouches[0].screenY;
        }

        overlay.ontouchend = content.ontouchend = (e) => {
            if(e.changedTouches[0] != undefined) {
                endY = e.changedTouches[0].screenY;
                console.log("end " + endY + " start " + startY);
                if(endY < startY) {
                    overlay.style.transform = "translateY(-100vh)";
                    content.style.transform = "translateY(-100vh)";
                }
            }
            
        }

        overlay.onwheel = (e) => {
            console.log("scroll " + e.deltaY);
            if(e.deltaY > 0) {
                overlay.style.transform = "translateY(-100vh)";
                content.style.transform = "translateY(-100vh)";
            }
        }
    }
}

Helpers.onLoad(InfoPage.init);