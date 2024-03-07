// AnyHaul
//
// TripEnd.js
// Creato 07/03/2024
//
// Schermata finale con riepilogo della corsa.

let TripEnd = {
    end: function() {
        location.href = "./";
    },
    init: function(trip, currentStop, dist, aborted) {
        var endStops = document.getElementById("EndStops");
        var endDist = document.getElementById("EndDist");

        if(aborted) {
            var endEmoji = document.getElementById("EndEmoji");
            endEmoji.innerHTML = "&#x1F6A7";

            var endTitle = document.getElementById("EndTitle");
            endTitle.innerText = "Corsa annullata";

            endStops.innerText = "Nessun dato";
            endDist.innerText = "Nessun dato";
        } else {
            endStops.innerText = currentStop + " fermate";
            endDist.innerText = dist + " km";
        }
    },
    load: function(trip, currentStop, dist, aborted) {
        Helpers.readFile("/Templates/TripEnd.html", function(res) {
            // Continuare solo se non ci sono errori
            if(res != undefined) {                
                document.body.innerHTML += res;
                TripEnd.init(trip, currentStop, dist, aborted);
                // Ricarico le icone
                IconLoader.load();
            }
        });
    }
};