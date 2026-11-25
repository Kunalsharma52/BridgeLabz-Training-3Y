
class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined ||
            this.distance === null ||
            this.distance < 0) {
            throw new Error("Invalid trip distance");
        }

        let fare = this.distance * 10;
        return fare;
    }
}

let driver = new Driver("Amit", 4.8, "Car");

console.log("Driver:", driver.name);
console.log("Rating:", driver.rating);
console.log("Vehicle:", driver.vehicle);

try {
    let trip = new Trip("Mathura", "Agra", 60);
    console.log("Fare: Rs.", trip.calculateFare());
} catch (error) {
    console.log("Error:", error.message);
}

try {
    let trip = new Trip("Mathura", "Agra", -10);
    console.log("Fare: Rs.", trip.calculateFare());
} catch (error) {
    console.log("Error:", error.message);
}
