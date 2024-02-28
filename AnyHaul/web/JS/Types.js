class CoordStop {
    constructor(name, lat, lon, done) {
        this.name = name;
        this.lat = lat;
        this.lon = lon;
        this.done = done;
    }
}

class CoordTrip {
    constructor(name, stops) {
        this.name = name;
        this.stops = stops;
    }
}