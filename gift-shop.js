const shopName = "Gift Shop";
const toyPrice = 20;
const cardPrice = 5;

let total = 0;
let itemsCount = 0;
let isPaid = false;

total = total + toyPrice;
itemsCount = itemsCount + 1;

total = total + cardPrice;
itemsCount = itemsCount + 1;

console.log(shopName);
console.log("Items: " + itemsCount);
console.log("Total: " + total);
console.log("Paid: " + isPaid);
console.log("Total type: " + typeof total);