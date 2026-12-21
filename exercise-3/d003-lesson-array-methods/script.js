function makeSaleCart(cart, discount) {

 
  return result;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
  ];

console.log(makeSaleCart(cart, 6));
console.log(cart);
console.log(makeSaleCart(cart, 1));
console.log(makeSaleCart(cart, 0));
console.log(makeSaleCart([], 6));




// function makeSaleCart(cart, discount) {
//   const result = cart.map(function (item){
//     return ("name: " + item.name + ", " + "price: " + (Math.max(0, item.price - discount)));
//   });
 
//   return result;
// }



//  for (let index = 0; index < saleCart.length; index += 1) {
//     item.price - discount;
//   }