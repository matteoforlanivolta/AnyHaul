var scrolledElement;
var header;

var startX = 0;
var startY = 0;

var endX = 0;
var endY = 0;

var isOpen = false;

let Gestures = {
    getTouch: function(event) {
        return event.changedTouches[0];
    },
    handle: function(event) {
        console.log(event.target);

        var comp = window.getComputedStyle(scrolledElement);
        var currentHeight = parseFloat(comp.getPropertyValue("height"), 10);
        var currentTop = parseFloat(comp.getPropertyValue("top"), 10);

        var headerComp = window.getComputedStyle(header);
        var headerHeight = parseFloat(headerComp.getPropertyValue("height"), 10);
        
        if(event.target.id == "Sidebar" || event.target.id == "sidebar-title") {
            if(endY < startY && !isOpen) {
                currentTop -= currentHeight - headerHeight;
                console.log(currentTop);
                console.log(scrolledElement);
                scrolledElement.style.top = currentTop + "px";
                isOpen = true;
            } else if(endY > startY && isOpen) {
                currentTop += currentHeight - headerHeight;
                scrolledElement.style.top = currentTop + "px";
                isOpen = false;
            }
        }
    },
    touchStarted: function(event) {
        console.log("gesture: start");
        startX = Gestures.getTouch(event).screenX;
        startY = Gestures.getTouch(event).screenY;
    },
    touchEnded: function(event) {
        console.log("gesture: end");
        console.log(event);
        endX = Gestures.getTouch(event).screenX;
        endY = Gestures.getTouch(event).screenY;
        console.log("end " + endY);
        console.log("start " + startY);
        Gestures.handle(event);
    },
    resizeHandler: function() {
        if(Helpers.isMobile()) {
            console.log("isMobile");
            scrolledElement.addEventListener('touchstart', Gestures.touchStarted);
            scrolledElement.addEventListener('touchend', Gestures.touchEnded);
        } else {
            console.log("isDesktop");
            scrolledElement.removeEventListener('touchstart', Gestures.touchStarted, false);
            scrolledElement.removeEventListener('touchend', Gestures.touchEnded, false);
        }
    },
    init: function() {
        console.log("gestures: init!");
        scrolledElement = document.getElementById("Sidebar");
        header = document.getElementById("Header");
        Gestures.resizeHandler();
        window.onresize = Gestures.resizeHandler;
    }
};