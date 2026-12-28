console.log('=================== 4. Flight Ticket Booking ====================');
console.log('');

const readline = require('readline-sync');

let flightBooking = {
    id1: { flightNo: "FN-001", flightName: "air-lanka", from: "Colombo", to: "Tokyo", date: "2022-05-30", price: 50000, seats: 20 },

    id2: { flightNo: "FN-002", flightName: "singapore-airlines", from: "Colombo", to: "London", date: "2022-06-01", price: 80000, seats: 30 },

    id3: { flightNo: "FN-003", flightName: "emirates", from: "Colombo", to: "Sydney", date: "2022-06-05", price: 90000, seats: 15 },

    id4: { flightNo: "FN-004", flightName: "thai-airlines", from: "Colombo", to: "Toronto", date: "2022-06-10", price: 100000, seats: 10 },

    id5: { flightNo: "FN-005", flightName: "qatar-airways", from: "Colombo", to: "Frankfurt", date: "2022-06-15", price: 120000, seats: 5 }
};

let passengerName
let telNo = 0;
let bookingAirName = '';
let passengerSeats = 0;
let passengerPrice = 0;

let totalPrice = 0;
let availableSeats = 0;
let balance = 0;

let passengerDetails = [];
let found = false;

continueBooking = 'y';

while (continueBooking === 'y') {

    for (let flight in flightBooking) {
        console.log(`Flight No : ${flightBooking[flight].flightNo}`);
        console.log(`Flight Name : ${flightBooking[flight].flightName}`);
        console.log(`Flight Destination : ${flightBooking[flight].from} - to - ${flightBooking[flight].to}`);
        console.log(`Flight Booking Date : ${flightBooking[flight].date}`);
        console.log(`Flight Price : ${flightBooking[flight].price}`);
        console.log(`Flight Seats : ${flightBooking[flight].seats}`);

        console.log('-------------------------------------------------------------');
        console.log('');
    };

    passengerName = readline.question('Enter Passenger Name : ');
    telNo = parseFloat(readline.question('Enter Phone Number : +94'));

    bookingAirName = readline.question('Enter Air Line Name : ').toLowerCase();
    passengerPrice = parseInt(readline.question('Enter Your Budget : Rs. '));
    passengerSeats = parseInt(readline.question('Enter No Of Seats Required : '));

    for (let flight in flightBooking) {

        if (bookingAirName === flightBooking[flight].flightName) {

            found = true;

            if (passengerSeats > flightBooking[flight].seats) {

                console.log(`Required Seats : ${passengerSeats}`);
                console.log('Flight Fully Booked!');
                break;

            } else {
                totalPrice = flightBooking[flight].price * passengerSeats;

                if (passengerPrice >= flightBooking[flight].price) {

                    balance = passengerPrice - totalPrice;
                    availableSeats = flightBooking[flight].seats - passengerSeats;
                    flightBooking[flight].seats = availableSeats;

                    passengerDetails.push({
                        passengerName: passengerName,
                        tel: telNo,
                        flightNo: flightBooking[flight].flightNo,
                        flightName: flightBooking[flight].flightName,
                        from: flightBooking[flight].from,
                        to: flightBooking[flight].to,
                        date: flightBooking[flight].date,
                        price: flightBooking[flight].price,
                        seats: passengerSeats,
                        totalPrice: totalPrice,
                        balance: balance,
                        availableSeats: availableSeats
                    });

                    console.log('Flight Booking Successfully Completed!');
                    console.log('');

                } else {

                    console.log('Insufficient Balance!');
                    console.log(`Required Amount : Rs.${totalPrice}`);
                }
            }
            break;
        }
    }
    continueBooking = readline.question('Do You Want To Continue Booking? (y/n) : ').toLowerCase();

    if (continueBooking !== 'y' && continueBooking === 'n') {
        break;
    }

    if (found === false) {
        console.log('Flight Not Available!');
    }
}

if (passengerDetails.length > 0) {

    for (passenger in passengerDetails) {
        console.log('');
        console.log(`=============== Flight Ticket Details ==============`);
        console.log(`Passenger Name : ${passengerDetails[passenger].passengerName}`);
        console.log(`Phone No : ${passengerDetails[passenger].tel}`);
        console.log(`Ticket No : ${passenger + 1}`);
        console.log(`Flight No : ${passengerDetails[passenger].flightNo}`)
        console.log(`Flight Name : ${passengerDetails[passenger].flightName}`);
        console.log(`Flight Destination : From : ${passengerDetails[passenger].from} - to : ${passengerDetails[passenger].to}.`);
        console.log(`Flight Date : ${passengerDetails[passenger].date}.`);
        console.log(`Price For A Seat : ${passengerDetails[passenger].price}.`);
        console.log(`No Of Seats Booked : ${passengerDetails[passenger].seats}.`);
        console.log('')

        console.log('=================== Total Price ==================');
        console.log(`Total Price For ${passengerDetails[passenger].seats} Seats : ${passengerDetails[passenger].totalPrice}.`);
        console.log(`Balance Amount : ${passengerDetails[passenger].balance}.`);
        console.log(`Available Seats : ${passengerDetails[passenger].availableSeats}.`);

        console.log('--------------------------------------------------');
    }
}