const list = document.querySelector("#cart-list");
const shelfTitle = document.querySelector("#shelf-title")

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const message = document.createElement("li");
    message.textContent = "Your cart is empty";
    list.append(message);
    return;
  }

  cart.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price;
    if (item.price <= 10) {
      line.classList.add("bargain");
    }
    list.append(line);
  });
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

const bargainList = document.querySelector("#shelf")

function showShelf(cart,maxPrice){
   bargainList.replaceChildren();

   let bargainAmount = 0;
 
   for(let index = 0; index < cart.length; index += 1){
    if(cart[index].price <= maxPrice){
     bargainAmount += 1;
    }
   }

   shelfTitle.textContent = "Bargain (" + bargainAmount + ")";

  cart.forEach(function(item){
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price;

    if (item.price <= maxPrice)
    bargainList.append(line);
  })
  
  if (bargainAmount === 0){
    const emptyListLine = document.createElement("li");
    emptyListLine.textContent = "No bargains today";
    bargainList.append(emptyListLine);
  }
  
}



showCart(cart);
// showCart([{ name: "ruler", price: 3 }]);

// showCart(cart);
// showCart(cart);
showShelf(cart, 12)
showShelf(cart, 4)