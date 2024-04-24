// AnyHaul
//
// TripEnd.js
// Creato 07/03/2024
//
// Schermata finale con riepilogo della corsa.

let TripEnd = {
    end: function() {
        location.href = "./mapview.jsp";
    },
    init: function(trip, currentStop, dist, aborted) {
        var endStops = document.getElementById("EndStops");
        var endDist = document.getElementById("EndDist");
        var endTitle = document.getElementById("EndTitle");

        var endLangFAB = document.getElementById("LanguageFAB"); //assegna LanguageFAB ad una variabile, e poi la nasconde
        endLangFAB.style.display = "none";

        if(aborted) {
            var endEmoji = document.getElementById("EndEmoji");
            endEmoji.innerHTML = "&#x1F6A7";

            Localization.waitForLocale((ls, lv) => {
                endTitle.innerText = Localization.getString(StringKeys.Aborted);
                endStops.innerText = Localization.getString(StringKeys.NoData);
                endDist.innerText = Localization.getString(StringKeys.NoData);
            });
        } else {
            Localization.waitForLocale((ls, lv) => {
                console.log(currentStop);
                endTitle.innerText = Localization.getString(StringKeys.TripEnd);
                endStops.innerText = (currentStop-1) + " " + Localization.getString(StringKeys.Stops);
            });
            endDist.innerText = dist.toFixed(2) + " km";
        }

        Helpers.replaceLocaleStrings();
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