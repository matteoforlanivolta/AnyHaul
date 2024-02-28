var scrolledElement;
var header;

var startX = 0;
var startY = 0;

var endX = 0;
var endY = 0;

var isOpen = false;

var targets;

let Gestures = {
    getIsOpen: function() {
        return isOpen;
    },
    getTouch: function(event) {
        return event.changedTouches[0];
    },
    openSidebar: function() {
        if(!isOpen) {
            var comp = window.getComputedStyle(scrolledElement);
            var currentHeight = parseFloat(comp.getPropertyValue("height"), 10);
            var currentTop = parseFloat(comp.getPropertyValue("top"), 10);
    
            var headerComp = window.getComputedStyle(header);
            var headerHeight = parseFloat(headerComp.getPropertyValue("height"), 10);
    
            currentTop -= currentHeight - headerHeight;
            scrolledElement.style.top = currentTop + "px";
            isOpen = true;
        }
    },
    closeSidebar: function() {
        if(isOpen) {
            var comp = window.getComputedStyle(scrolledElement);
            var currentHeight = parseFloat(comp.getPropertyValue("height"), 10);
            var currentTop = parseFloat(comp.getPropertyValue("top"), 10);
    
            var headerComp = window.getComputedStyle(header);
            var headerHeight = parseFloat(headerComp.getPropertyValue("height"), 10);
    
            currentTop += currentHeight - headerHeight;
            scrolledElement.style.top = currentTop + "px";
            isOpen = false;
        }
    },
    handle: function(event) {        
        if(targets.includes(event.target.id)) {
            if(endY < startY) {
                Gestures.openSidebar();
            } else if(endY > startY) {
                Gestures.closeSidebar();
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
        Helpers.reloadCSS();
        Gestures.closeSidebar();
        scrolledElement.style.top = "";
    },
    init: function(elem, gestureTargets) {
        if(elem == undefined) {
            elem = "Sidebar"
        }
        if(gestureTargets == undefined) {
            targets = ["Sidebar", "sidebar-title"];
        } else {
            targets = gestureTargets;
        }
        console.log(elem);
        console.log(gestureTargets);

        console.log("gestures: init!");
        scrolledElement = document.getElementById(elem);
        header = document.getElementById("Header");
        Gestures.resizeHandler();
        window.onresize = Gestures.resizeHandler;
    },
    destroy: function() {
        console.log("gestures: destroy!");
        window.onresize = undefined;
        scrolledElement.removeEventListener('touchstart', Gestures.touchStarted, false);
        scrolledElement.removeEventListener('touchend', Gestures.touchEnded, false);
        isOpen = false;
    }
};