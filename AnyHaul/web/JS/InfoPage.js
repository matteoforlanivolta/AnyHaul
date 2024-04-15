let InfoPage = {
    init: function() {
        LeafletMap.turnOffInteractions();
    }
}

Helpers.onLoad(InfoPage.init);