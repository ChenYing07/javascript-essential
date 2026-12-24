const list = document.querySelector("#cart-list");
const message = document.querySelector("#message");
const nameInput = document.querySelector("#item-name");
const priceInput = document.querySelector("#item-price");
const addButton = document.querySelector("#add-item");
const checkoutButton = document.querySelector("#checkout");
const undoButton = document.querySelector("#undo");

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty";
    list.append(empty);
    return;
  }

  cart.forEach(function (item, index) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price + " ";
    if (item.price <= 10) {
      line.classList.add("bargain");
    }

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", function () {
    const [removedItem] = cart.splice(index, 1);
     removedItemCart.push(removedItem);
      showCart(cart);
      message.textContent = item.name + " removed.";
      if(removedItemCart.length > 1){
   removedItemCart.splice(0, 1);
  }
      console.log(removedItem);
      console.log(removedItemCart);
    });
    line.append(removeButton);

    list.append(line);
  });
}

const removedItemCart = [];
if(removedItemCart.length > 1){
   removedItemCart.splice(1, 1);
  }
undoButton.addEventListener("click", function (){
  if(removedItemCart.length > 1){
   removedItemCart.splice(1, 1);
  }
  if(removedItemCart.length === 0){
    message.textContent = "Nothing to undo.";
    return;
  }else{
  const [undoItem] = removedItemCart.splice(0, 1);
  cart.push(undoItem);
  showCart(cart);
  message.textContent = undoItem.name + " is back.";
  console.log(cart);
  console.log(removedItemCart);
  console.log(undoItem);
  }
})

function addItem() {
  const name = nameInput.value.trim();
  const priceText = priceInput.value.trim();
  const price = Number(priceText);

  if (name === "" || priceText === "" || Number.isNaN(price)) {
    message.textContent = "Enter a name and a price.";
    return;
  }

  const inCart = cart.some(function (item) {
    return item.name === name;
  });
  if (inCart) {
    message.textContent = name + " is already in your cart.";
    return;
  }

  cart.push({ name: name, price: price });
  showCart(cart);
  message.textContent = name + " added.";
  nameInput.value = "";
  priceInput.value = "";
}

function showCheckoutMessage() {
  message.textContent = "Checkout opens next week.";
}

addButton.addEventListener("click", addItem);

priceInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

checkoutButton.addEventListener("click", showCheckoutMessage);

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

showCart(cart);