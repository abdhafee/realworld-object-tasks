
console.log('==================== 7. Cinema Ticket Reservation ======================');

const readline = require('readline-sync');

console.log('');

let ticketDetails = {
    id1: { movieName: 'OM', seats: 20, bookingSeats: 12, price: 800, showTime: 15 },
    id2: { movieName: 'GENIE', seats: 30, bookingSeats: 27, price: 1200, showTime: 18 },
    id3: { movieName: 'PURUSHAN', seats: 25, bookingSeats: 25, price: 1000, showTime: 14 },
    id4: { movieName: 'BAHUBALI', seats: 35, bookingSeats: 35, price: 1500, showTime: 19 },
    id5: { movieName: 'AVATAR', seats: 40, bookingSeats: 12, price: 2000, showTime: 17 }
};

let continueOrder = 'y';

let availableSeats = 0;
let totalPrice = 0;
let discount = 0;

let seats = 0;
let enterMovie = '';

let found = false;

while (continueOrder === 'y') {

    found = false;

    enterMovie = readline.question("Enter Movie Name : ").toUpperCase();

    for (let movie in ticketDetails) {

        if (enterMovie === ticketDetails[movie].movieName) {

            found = true;

            availableSeats = ticketDetails[movie].seats - ticketDetails[movie].bookingSeats;

            console.log('');

                console.log(`Only ${availableSeats} Seats Available!`);

                seats = readline.questionInt('How Many Seats You Need? : ');

                if (seats > 0 && seats <= availableSeats) {

                    totalPrice = ticketDetails[movie].price * seats;

                    discount = 0;

                    if (ticketDetails[movie].showTime < 18) {
                        discount = totalPrice * 0.10;
                    }

                    totalPrice = totalPrice - discount;

                    ticketDetails[movie].bookingSeats = ticketDetails[movie].bookingSeats + seats;

                    availableSeats = ticketDetails[movie].seats - ticketDetails[movie].bookingSeats;

                    console.log('');
                    console.log('=================== Booking Information ===================');

                    console.log(`Movie Name : ${ticketDetails[movie].movieName}`);
                    console.log(`Show Time : ${ticketDetails[movie].showTime}:00`);
                    console.log(`Ticket Price : ${ticketDetails[movie].price}`);
                    console.log(`Booked Seats : ${ticketDetails[movie].bookingSeats}`);
                    console.log(`Remaining Seats : ${availableSeats}`);
                    console.log(`Discount : Rs ${discount}`);
                    console.log(`Total Price : Rs ${totalPrice}`);

                    console.log('');
                    console.log(`Booking Confirmed! ${seats} Seats Reserved!`);

                } else {
                    console.log("Sorry! House Full!");
                }
            break;
        }
    }

    if (found === false) {
        console.log("Movie Name Not Found!");
    }
    console.log('');
    continueOrder = readline.question("Do You Want To Book Any Other Movie? (y/n) : ").toLowerCase();

    console.log('');
}