// create a shopping cart and add 3 items to it
const shoppingCart = [
    { title: "Glasses", price: 25, quantity: 3 },
    { title: "Glove", price: 40, quantity: 2 },
    { title: "Hat", price: 35, quantity: 1 }
];
// add a fourth product using `.push()`
shoppingCart.push({ title: "Shoe", price: 80, quantity: 5 });
// customer changes glasses quantity to 1
shoppingCart[0].quantity = 1;
// takes an item, returns price x quantity
function getLineTotal(item) {
    return item.price * item.quantity;
}
// get the total for the shopping cart
let shoppingCartTotal = 0;
// print the cart, calculate the line total using a loop
for (const item of shoppingCart) {
    // calculate this item's total once
    const lineTotal = getLineTotal(item);
    console.log(`${item.title} x ${item.quantity} x ${item.price} = ${lineTotal.toFixed(2)}`);
    shoppingCartTotal += lineTotal;
}
// print cart total after the loop is finished
console.log(`Cart total: ${shoppingCartTotal.toFixed(2)}`);
// calculate shipping for the cart total
const cartShippingCost = getShipping(shoppingCartTotal);
// print shipping cost
console.log(`Shipping: ${cartShippingCost}`);