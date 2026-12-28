console.log("================= 08 INSURANCE POLICY MANAGEMENT ====================");
console.log("");

let customers = {
    customer1: { name: "Hafeel", policyType: "Life", premium: 15000, duration: 6 },
    customer2: { name: "Ahmed", policyType: "Health", premium: 10000, duration: 3 },
    customer3: { name: "Rizwan", policyType: "Vehicle", premium: 8000, duration: 0.5 },
    customer4: { name: "Fathima", policyType: "Life", premium: 20000, duration: 8 },
    customer5: { name: "Niyas", policyType: "Health", premium: 12000, duration: 2 }
};

let totalPremium = 0;

for (let key in customers) {

    console.log("Customer Name: " + customers[key].name);
    console.log("Policy Type: " + customers[key].policyType);
    console.log("Premium Amount: Rs." + customers[key].premium);
    console.log("Policy Duration: " + customers[key].duration + " Years");

    if (customers[key].duration < 1) {
        console.log("Policy Status: Short-Term Policy");
    }
    else if (customers[key].duration <= 5) {
        console.log("Policy Status: Standard Policy");
    }
    else {
        console.log("Policy Status: Long-Term Policy");
    }

    totalPremium = totalPremium + customers[key].premium;

    console.log("");
}

console.log("---------------------------------------");
console.log("Total Premium Collected: Rs." + totalPremium);
console.log("---------------------------------------");