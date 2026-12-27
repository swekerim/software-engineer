/* product name, price and stock status */
const productName = "T-shirt";
const productPrice = 19.99;
const isInStock = true;

/* count can change so let */
let productCount = 2;

/* total changes with count so let */
let productTotal = productPrice * productCount;

/* print first total */
console.log(`${productName} x ${productCount} = ${productTotal}`);

/* customer adds one more item */
productCount = 3;

/* recalculate total with the new count */
productTotal = productPrice * productCount;

/* print updated total */
console.log(`${productName} x ${productCount} = ${productTotal}`);

/* is the product in stock  */
if (isInStock) {
    console.log("Added to cart");
} else {
    console.log("Out of stock");
}
/* free shipping from 50 */
if (productTotal >= 50) {
    console.log("Free shipping");
} else {
    console.log("Shipping: 4.99");
}

/* discount variable */
let discount;

/* 20% for 5+, 10% for 3+, otherwise 0 */
if (productCount >= 5) {
    discount = 20;
} else if (productCount >= 3) {
    discount = 10;
} else {
    discount = 0;
}

/* discount result output */
console.log(`Discount: ${discount}%`);

/* the product is in stock and the quantity is greater than 0 */
if (isInStock && productCount > 0) {
    console.log("Ready to checkout");
}