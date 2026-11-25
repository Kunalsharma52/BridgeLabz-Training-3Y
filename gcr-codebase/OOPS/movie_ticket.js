
class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

// Adding method to MovieTicket prototype
MovieTicket.prototype.printTicket = function() {
    console.log("Movie:", this.movieName);
    console.log("Seat Number:", this.seatNo);
    console.log("Ticket Price:", this.price);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

let ticket1 = new OnlineTicket("Avengers", "A10", 250, 30);
let ticket2 = new OnlineTicket("Avatar", "B12", 300, 40);

console.log("Ticket 1:");
ticket1.printTicket();
console.log("Convenience Fee:", ticket1.convenienceFee);
console.log("Total Amount:", ticket1.getTotalAmount());

console.log("----------------");

console.log("Ticket 2:");
ticket2.printTicket();
console.log("Convenience Fee:", ticket2.convenienceFee);
console.log("Total Amount:", ticket2.getTotalAmount());
