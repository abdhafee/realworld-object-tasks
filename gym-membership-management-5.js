
console.log('=================== 5. Gym Membership Management ===================');
console.log('');

let members = {
    member1: {
        name: "Abdul",
        membershipType: "Premium",
        monthlyFee: 5000,
        expiryDays: 15
    },

    member2: {
        name: "Ahmed",
        membershipType: "Basic",
        monthlyFee: 2500,
        expiryDays: 0
    },

    member3: {
        name: "Rizwan",
        membershipType: "Standard",
        monthlyFee: 3500,
        expiryDays: 5
    },

    member4: {
        name: "Nimal",
        membershipType: "Premium",
        monthlyFee: 5000,
        expiryDays: 30
    },

    member5: {
        name: "Fathima",
        membershipType: "Basic",
        monthlyFee: 2500,
        expiryDays: -2
    }
};

let totalIncome = 0;

for (let member in members) {

    console.log(`Member Name : ${members[member].name}`);
    console.log(`Membership Type : ${members[member].membershipType}`);
    console.log(`Monthly Fee : Rs.${members[member].monthlyFee}`);
    console.log(`Expiry Days : ${members[member].expiryDays}`);

    if (members[member].expiryDays <= 0) {

        console.log('Membership Expired');

    } else if (members[member].expiryDays < 7) {

        console.log('Membership Expiring Soon');

    } else {

        console.log('Membership Active');
    }

    totalIncome = totalIncome + members[member].monthlyFee;

    console.log('------------------------------------------');
    console.log('');
}

console.log('=================== Monthly Income ===================');
console.log('');
console.log(`Total Monthly Membership Income : Rs.${totalIncome}`);