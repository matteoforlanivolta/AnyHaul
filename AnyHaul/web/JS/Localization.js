// AnyHaul
//
// Localization.js
// Creato 20/03/2024
//
// Caricamento e inserimento
// delle stringhe localizzate

const allowedLocales = [
    "it",
    "en",
    "es",
    "fr",
    "ru",
    "ar",
    "el",
];

const localeStrings = [
    "Italiano",
    "English",
    "Español",
    "Français",
    "Română",
    "عربي",
    "Ελληνικά"
];

var currentLocaleString = "it";
var currentLocale;

const StringKeys = {
    AvailStops: "AvailStops",
    Hello: "Hello",
    UserName: "UserName",
    Hauler: "Hauler",
    Since: "Since",
    History: "History",
    Stats: "Stats",
    Hours: "Hours",
    Minutes: "Minutes",
    Seconds: "Seconds",
    NotDone: "NotDone",
    Done: "Done",
    Start: "Start",
    End: "End",
    Next: "Next",
    Pay: "Pay",
    Aborted: "Aborted",
    Return: "Return",
    NoData: "NoData",
    TripEnd: "TripEnd",
    Stops: "Stops",
    Preview: "Preview",
    Ongoing: "Ongoing",
    Checkout: "Checkout",
    Cart: "Cart",
    Slogan: "Slogan",
    SignUp: "SignUp",
    Login: "Login"
};

Object.freeze(StringKeys);

var localeReady = false;

let Localization = {
    getStoredLang: function() {
        const storedLang = localStorage.getItem("lang");
        if(storedLang == undefined) {
            return "it";
        } else {
            return storedLang;
        }
    },
    storeLang: function() {
        localStorage.setItem("lang", currentLocaleString);
    },
    getLocaleStrings: function() {
        return localeStrings;
    },
    getLocaleIds: function() {
        return allowedLocales;
    },
    isReady: function() {
        return localeReady;
    },
    getString: function(key) {
        return currentLocale[key];
    },
    getLoadedLocale: function() {
        console.log(currentLocale);
        return currentLocale;
    },
    getLoadedLocaleString: function() {
        return currentLocaleString;
    },
    init: function(lang, res) {
        currentLocaleString = lang;
        currentLocale = JSON.parse(res);
        localeReady = true;

        console.log(currentLocale);

        Helpers.replaceLocaleStrings();

        Localization.storeLang(currentLocaleString);
    },
    waitForLocale: function(cbk) {
        if(!localeReady) {
            window.setTimeout(() => {
                Localization.waitForLocale(cbk);
            }, 10);
        } else {
            cbk(currentLocaleString, currentLocale);
        }
    },
    load: function(lang) {
        if(lang == undefined || !allowedLocales.includes(lang)) {
            lang = "it";
        }

        Helpers.readFile("/Lang/" + lang + ".json", function(res) {
            console.log("loaded locale " + lang + " successfully.");
            Localization.init(lang, res);
        });
    },
    changeLang: function(lang) {
        Localization.load(lang);
    }
};