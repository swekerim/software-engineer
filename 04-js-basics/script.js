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