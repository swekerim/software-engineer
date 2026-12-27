// takes price and count, returns the total
function calculateTotal(price, count) {
    return price * count;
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

const count1 = 1;
const total1 = calculateTotal(19.99, count1);
const discountPercent1 = getDiscount(count1);
const shipping1 = getShipping(total1);

console.log(`${productName} x ${count1} = ${total1} | Discount: ${discountPercent1}% | Shipping: ${shipping1}`);

const count3 = 3;
const total3 = calculateTotal(19.99, count3);
const discountPercent3 = getDiscount(count3);
const shipping3 = getShipping(total3);

console.log(`${productName} x ${count3} = ${total3} | Discount: ${discountPercent3}% | Shipping: ${shipping3}`);

const count5 = 5;
const total5 = calculateTotal(19.99, count5);
const discountPercent5 = getDiscount(count5);
const shipping5 = getShipping(total5);

console.log(`${productName} x ${count5} = ${total5} | Discount: ${discountPercent5}% | Shipping: ${shipping5}`);
