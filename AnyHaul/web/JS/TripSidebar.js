let TripSidebar = {
    init: function(content) {
        Helpers.replaceTemplate("Sidebar", "Sidebar", content);
    },
    fillData: function(trip) {
        console.log(trip);
        var tripname = document.getElementById("tripname");
        tripname.innerText = trip["name"];
    },
    load: function(trip) {
        console.log("sidebar: load trip!");
        Helpers.readFile("/Templates/TripSidebar.html", function(res) {
            if(res != undefined) {
                // alert(res);
                var reOpen = Gestures.getIsOpen();
                console.log("opn check: " + Gestures.getIsOpen());

                Gestures.destroy();
                TripSidebar.init(res);
                IconLoader.load();
                TripSidebar.fillData(trip);
                Gestures.init("Sidebar", ["Sidebar", "sidebar-title"]);
                if(reOpen) {
                    console.log("opn: " + Gestures.getIsOpen());
                    Gestures.closeSidebar();
                    Gestures.openSidebar();

                    console.log("opn: " + Gestures.getIsOpen());
                }
            }
        });
    }
};