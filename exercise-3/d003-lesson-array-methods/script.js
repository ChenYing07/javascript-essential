function makeSaleCart(cart, discount) {
  return cart.map((item) => ({
    ...item,
    price: item.price - discount,
  }));
}




 const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
  ];

console.log(makeSaleCart(cart, 6));
console.log(cart);