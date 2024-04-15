// AnyHaul
//
// Types.js
// Creato 28/02/2024
//
// File contenente classi e strutture utili

// Classe per le tappe dei viaggi 
// Membri:
// Nome della tappa
// Coordinate
// Stato (fatto/non fatto)
class CoordStop {
    constructor(name, lat, lon, done, products) {
        this.name = name;
        this.lat = lat;
        this.lon = lon;
        this.done = done;
        this.products = products;
    }
}

// Classe per i percorsi
// Membri:
// Nome del percorso
// Array delle tappe membro
class CoordTrip {
    constructor(name, stops) {
        this.name = name;
        this.stops = stops;
    }
}