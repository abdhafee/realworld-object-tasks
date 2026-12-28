console.log('=============== 10. Internet Service Plan Management ===============');
console.log('');

let customerDetails = {
    customer1: { name: 'Ruban', data: 15, usage: 12, subscriptionFee: 1200 },
    customer2: { name: 'Suresh', data: 25, usage: 20, subscriptionFee: 2000 },
    customer3: { name: 'Karthi', data: 30, usage: 32, subscriptionFee: 2500 },
    customer4: { name: 'Prabhu', data: 50, usage: 55, subscriptionFee: 4000 },
    customer5: { name: 'Hari', data: 100, usage: 90, subscriptionFee: 7000 }
};

for (details in customerDetails) {

    let customer = customerDetails[details];
    let remainingData = Math.max(0, customer.data - customer.usage);
    let status = 'Within Limit';
    let exceededData = 0;
    let extraCharge = 0;
    let totalBill = 0;

    if (customer.data <= customer.usage) {
        status = 'Your  Data Limit Reached!';

        if (customer.data < customer.usage) {
            exceededData = customer.data - customer.usage;
            extraCharge = exceededData * 100;
        }

    } else if (customer.data > customer.usage * 0.9) {
        status = 'Data Limit Almost Reached';
    }

    totalBill = customer.subscriptionFee + extraCharge;

    console.log(`--------------- Final Bill ---------------`);
    console.log('');
    console.log(`Customer Name : ${customer.name}`);
    console.log(`Data Plan : ${customer.data}GB`);
    console.log(`Data Usage : ${customer.usage}GB`);
    console.log(`Remaining Data : ${remainingData}GB`);
    console.log(`Exceeded Data : ${exceededData}GB`);
    console.log(`Extra Charge : Rs.${extraCharge}/=`);
    console.log(`Status : ${status}`);
    console.log(`Total Bill : Rs.${totalBill}/=`);
    console.log('');
}