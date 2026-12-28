console.log('=================== 6. Courier Delivery Tracking =====================');

const readline = require('readline-sync');

console.log('');

let deliveryDetails = {
    delivery1: {
        trackingID: 'SPX4001',
        sender: "Abdul",
        recipient: "Ahmed",
        weight: 2.5,
        destination: "Colombo",
        status: "In Transit"
    },

    delivery2: {
        trackingID: 'SPX4002',
        sender: "Rizwan",
        recipient: "Nimal",
        weight: 1.0,
        destination: "Kandy",
        status: "Delivered"
    },

    delivery3: {
        trackingID: 'SPX4003',
        sender: "Fathima",
        recipient: "Saman",
        weight: 3.2,
        destination: "Colombo",
        status: "Pending"
    },

    delivery4: {
        trackingID: 'SPX4004',
        sender: "Ayesha",
        recipient: "Bashir",
        weight: 5.0,
        destination: "Colombo",
        status: "Delivered"
    },

    delivery5: {
        trackingID: 'SPX4005',
        sender: "Umar",
        recipient: "Zainab",
        weight: 0.5,
        destination: "Mathara",
        status: "In Transit"
    }
};

let outOfColombo = 100;
let perKg = 250;

let continueTracking = 'y';

let found = false;

while (continueTracking === 'y') {

    let trackingID = readline.question("Enter Tracking ID : ").toLocaleUpperCase();
    found = true;

    for (let delivery in deliveryDetails) {

        if (trackingID === deliveryDetails[delivery].trackingID) {

            deliveryCharge = 0;


            if (deliveryDetails[delivery].weight <= 1) {

                deliveryCharge = perKg;

            } else if (deliveryDetails[delivery].weight > 1 && deliveryDetails[delivery].weight <= 5) {

                deliveryCharge = (perKg + 250);

            } else if (deliveryDetails[delivery].weight > 5) {
                deliveryCharge = (perKg + 750);
            }

            if (deliveryDetails[delivery].destination !== "Colombo") {
                deliveryCharge = outOfColombo + deliveryCharge;
            }

            console.log('=================== Delivery Details ===================');
            console.log('')
            console.log(`Tacking ID : ${deliveryDetails[delivery].trackingID}`);
            console.log(`Sender Name : ${deliveryDetails[delivery].sender}`);
            console.log(`Recipient Name : ${deliveryDetails[delivery].recipient}`);
            console.log(`Weight : ${deliveryDetails[delivery].weight} kg`);;
            console.log(`Destination : ${deliveryDetails[delivery].destination}`);
            console.log(`Delivery Charge : Rs ${deliveryCharge} /=`);
            console.log(`Status : ${deliveryDetails[delivery].status}`);
            console.log('');

            break;

        }
    }

    if
        (found === false) {
        console.log("Tracking ID Not Found!");
        console.log('');
    }

    continueTracking = readline.question("Do You Want To Track Any Other Package? (y/n) : ").toLowerCase();

    if (continueTracking !== 'y') {
        break;
    }
}