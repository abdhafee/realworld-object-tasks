
console.log("==================== 2. E-commerce Product Stock Alert ====================");
console.log('');

const readline = require('readline-sync');

let stocks = {
    product1: {
        name: "laptop",
        price: 150000,
        stock: 5,
        lowStockThreshold: 5
    },

    product2: {
        name: "mouse",
        price: 2500,
        stock: 12,
        lowStockThreshold: 5
    },

    product3: {
        name: "keyboard",
        price: 4500,
        stock: 15,
        lowStockThreshold: 5
    },

    product4: {
        name: "monitor",
        price: 32000,
        stock: 3,
        lowStockThreshold: 5
    },

    product5: {
        name: "headphone",
        price: 3500,
        stock: 1,
        lowStockThreshold: 5
    },

    product6: {
        name: "webcam",
        price: 2000,
        stock: 0,
        lowStockThreshold: 5
    }
};

let continueOrder = 'y';

let orderTotal = 0;
let totalProductsOrdered = 0;
let totalAmount = 0;
let productsOrdered = [];

let items = "";
let qty = 0;
let productStock = 0;
let threshold = 0;
let found = false;
let amount = 0;

while (continueOrder === 'y') {

    for (let stock in stocks) {
        console.log(`Product Name : ${stocks[stock].name}`);
        console.log(`Product Price : ${stocks[stock].price}`);
        console.log(`Product Stock : ${stocks[stock].stock}`);
        console.log('-----------------------------------------');
        console.log('');
    }

    items = readline.question("Enter Product Name : ").toLowerCase();
    qty = parseInt(readline.question("Enter Quantity : "));

    found = false;

    for (let stock in stocks) {

        productStock = stocks[stock].stock;
        threshold = stocks[stock].lowStockThreshold;

        if (items === stocks[stock].name) {

            found = true;

            if (productStock <= 0) {

                console.log('Product is Out of Stock');

            } else if (qty <= 0 || isNaN(qty)) {

                console.log('Invalid Quantity');

            } else if (qty > productStock) {

                console.log(`Only ${productStock} Items Available!`);

            } else {

                amount = stocks[stock].price * qty;

                orderTotal = orderTotal + amount;
                totalAmount = totalAmount + amount;
                totalProductsOrdered = totalProductsOrdered + qty;

                stocks[stock].stock = stocks[stock].stock - qty;
                productStock = stocks[stock].stock;

                productsOrdered.push({
                    productName: stocks[stock].name,
                    productQty: qty,
                    amount: amount,
                    availableStock: productStock
                });

                console.log(`Product Name : ${stocks[stock].name}`);
                console.log(`Total Amount : ${amount}`);
                console.log(`Only ${productStock} Items Left!`);

                if (productStock <= threshold) {
                    console.log(`Critical Stock Threshold : ${threshold}`);
                    console.log('Low Stock Alert!');
                }
            }

            break;

        }
    }

    if (found === false) {
        console.log(`${items}. This Item is not available in this shop!`);
    }

    continueOrder = readline.question("Do You Want To get Any Other Products? (y/n) : ").toLowerCase();
}

if (productsOrdered.length > 0) {

    console.log('================== Order Report ===================');
    console.log('');

    for (let item of productsOrdered) {
        console.log(`Product Name : ${item.productName}`);
        console.log(`Quantity : ${item.productQty}`);
        console.log(`Amount : ${item.amount}`);
        console.log(`Available Stock : ${item.availableStock}`);
        console.log('');
    }

    console.log('================== Final Summary ==================');
    console.log(`Total Products Ordered : ${totalProductsOrdered}`);
    console.log(`Total Amount : ${totalAmount}`);
}

console.log("Thank You! Please Visit Again!");