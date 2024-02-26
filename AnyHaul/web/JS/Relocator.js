let Relocator = {
    init: function() {
        var path = Helpers.getScriptPath();

        for(var i of document.getElementsByTagName("a")) {
            var hrefRel = i.getAttribute("href");
            i.href = path + hrefRel;
        }
    }
};

// Helpers.onLoad(function() {
//     console.log("reloc: init!");
//     Relocator.init();    
// });