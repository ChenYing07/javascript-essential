const cart = ["notebook", "pen", "bag"];
const prices = [12, 5, 30];

cart.splice(1, 1);
const item = { name: "pen", price: 5 };

console.log(item.name); 
console.log(item.price); 
console.log(item.name + " RM" + item.price); 

console.log(cart[1] + " RM" + prices[1]); 