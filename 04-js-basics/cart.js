// takes unit price and count, returns the total
function calculateTotal(unitPrice, count) {
    return unitPrice * count;
}

// takes count, returns the discount percent
function getDiscount(count) {
    if (count >= 5) {
        return 20;
    } else if (count >= 3) {
        return 10;
    } else {
        return 0;
    }
}

// takes the total amount and returns the shipping cost
function getShipping(total) {
    if (total >= 50) {
        return 0;
    } else {
        return 4.99;
    }
}

// product counts
const counts = [1, 3, 5];

// unit price of the products
const unitPrice = 19.99;

// result inside the loop
for (const count of counts) {
    // total: price and quantity
    const total = calculateTotal(unitPrice, count);

    // discount: specify quantity
    const discountPercent = getDiscount(count);

    // shipping: depends on the total
    const shipping = getShipping(total);

    // print the result
    console.log(`${productName} x ${count} = ${total.toFixed(2)} | Discount: ${discountPercent}% | Shipping: ${shipping}`);
}

// price range of the products
const cartPrices = [19.99, 5.5, 12, 30];
// add a bag (35) to the cart
cartPrices.push(35);

// it starts from 0 because it will hold the total
let cartTotal = 0;

for (const cartPrice of cartPrices) {
    // print the price
    console.log(`Item: ${cartPrice.toFixed(2)}`);
    // add price to total
    cartTotal += cartPrice;
}
// print the result output
console.log(`Cart total: ${cartTotal.toFixed(2)}`);
// bring the shipping
const cartShipping = getShipping(cartTotal);
// shipping output
console.log(`Shipping: ${cartShipping}`);