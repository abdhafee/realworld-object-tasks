console.log("====================== 1. Vehicle Rental Management =======================");
console.log("");

const readline = require('readline-sync');

let vehicleRentalDetails = {
    vehicle1: { id: 1, type: "car", regNo: "KL07AB1234", rentalPrice: 3000, quantity: 3 },
    vehicle2: { id: 2, type: "bike", regNo: "KL07CD4567", rentalPrice: 600, quantity: 10 },
    vehicle3: { id: 3, type: "mini-van", regNo: "KL07EF7890", rentalPrice: 1000, quantity: 5 },
    vehicle4: { id: 4, type: "auto", regNo: "KL07HN1234", rentalPrice: 2000, quantity: 8 },
    vehicle5: { id: 5, type: "standard-van", regNo: "KL07JK4567", rentalPrice: 5000, quantity: 4 }
};

let continueOrder = 'y';

let grandTotal = 0;
let totalDiscount = 0;
let totalVehiclesRented = 0;

while (continueOrder === 'y') {

    for (let rent in vehicleRentalDetails) {

        console.log(`Vehicle Type : ${vehicleRentalDetails[rent].type}`);
        console.log(`Registration Number : ${vehicleRentalDetails[rent].regNo}`);
        console.log(`Rental Price : Rs.${vehicleRentalDetails[rent].rentalPrice}/- Per Day`);
        console.log(`Available Quantity : ${vehicleRentalDetails[rent].quantity}`);
        console.log("------------------------------------------");

    }

    let vehicleCount = readline.questionInt("How Many Different Vehicle Types Do You Want? : ");

    let vehicleRentDays = readline.questionInt("Enter Rent Days : ");

    let orderTotal = 0;

    for (let i = 1; i <= vehicleCount; i++) {

        let vehicleType = readline.question("Enter Vehicle Type : ").toLowerCase();

        let vehicleQty = readline.questionInt("Enter Vehicle Quantity : ");

        let price = 0;
        let availableQty = 0;
        let vehicleKey = "";

        if (vehicleType === "car") {

            price = vehicleRentalDetails.vehicle1.rentalPrice;
            availableQty = vehicleRentalDetails.vehicle1.quantity;
            vehicleKey = "vehicle1";

        } else if (vehicleType === "bike") {

            price = vehicleRentalDetails.vehicle2.rentalPrice;
            availableQty = vehicleRentalDetails.vehicle2.quantity;
            vehicleKey = "vehicle2";

        } else if (vehicleType === "mini-van") {

            price = vehicleRentalDetails.vehicle3.rentalPrice;
            availableQty = vehicleRentalDetails.vehicle3.quantity;
            vehicleKey = "vehicle3";

        } else if (vehicleType === "auto") {

            price = vehicleRentalDetails.vehicle4.rentalPrice;
            availableQty = vehicleRentalDetails.vehicle4.quantity;
            vehicleKey = "vehicle4";

        } else if (vehicleType === "standard-van") {

            price = vehicleRentalDetails.vehicle5.rentalPrice;
            availableQty = vehicleRentalDetails.vehicle5.quantity;
            vehicleKey = "vehicle5";

        } else {

            console.log("Invalid Vehicle Type");
            continue;

        }

        if (vehicleQty <= 0) {

            console.log("Invalid Vehicle Quantity");

        } else if (vehicleQty > availableQty) {

            console.log("Vehicle is Not Available at the Moment");
            console.log(`Available Quantity : ${availableQty}`);

        } else {

            let totalRent = price * vehicleQty * vehicleRentDays;
            let discount = 0;

            if (vehicleRentDays > 7) {

                discount = totalRent * 15 / 100;
                totalRent = totalRent - discount;

            }

            console.log("");
            console.log(`Vehicle Type : ${vehicleType}`);
            console.log(`Vehicle Quantity : ${vehicleQty}`);
            console.log(`Rental Price : Rs.${price}/- Per Day`);
            console.log(`Rent Days : ${vehicleRentDays}`);
            console.log(`Discount : Rs.${discount}/-`);
            console.log(`Total Rent : Rs.${totalRent}/-`);
            console.log('');
            console.log('-----------------------------------');

            orderTotal = orderTotal + totalRent;
            totalDiscount = totalDiscount + discount;
            totalVehiclesRented = totalVehiclesRented + vehicleQty;

            vehicleRentalDetails[vehicleKey].quantity -= vehicleQty;

        }

    }

    grandTotal = grandTotal + orderTotal;

    console.log("");
    console.log("================ Current Order Summary ================");
    console.log(`Order Total : Rs.${orderTotal}/-`);

    continueOrder = readline.question("Do You Want To Continue? (y/n) : ").toLowerCase();

    if(continueOrder !== 'y'){    
        console.log("Thank You For Your Order!");
        break;
    }

}

console.log("");
console.log("================= Vehicle Rental Final Report ===================");
console.log(`Total Vehicles Rented : ${totalVehiclesRented}`);
console.log(`Total Discount : Rs.${totalDiscount}/-`);
console.log(`Grand Total : Rs.${grandTotal}/-`);

console.log("");
console.log("================= Remaining Vehicle Stock ===================");

for (let rent in vehicleRentalDetails) {

    console.log(`Vehicle Type : ${vehicleRentalDetails[rent].type}`);
    console.log(`Remaining Quantity : ${vehicleRentalDetails[rent].quantity}`);
    console.log("------------------------------------------");

}