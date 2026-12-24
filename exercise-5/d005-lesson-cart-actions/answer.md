# Responding to user actions: my answers

## 1. A classmate wants a "Thank you" message when the customer clicks Checkout. The page has `<button id="checkout">` and `<p id="message">`.

```js
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");

function showThanks() {
  message.textContent = "Thank you!";
}

checkoutButton.addEventListener("click", showThanks());
```

(a) Describe what the page shows after the reload, before any click.

The page shows "Thank you!" before doing anything.

(b) Describe what happens on a click.

Click does nothing because the page already shows "Thank you!".

(c) Explain why the page shows these results.

The '()' makes the function run immediatly on page reload.

(d) Write the wrong line and the corrected line.

wrong line:
checkoutButton.addEventListener("click", showThanks());

corrected line:
checkoutButton.addEventListener("click", showThanks);

## 2. A classmate wants a search: the customer types a name in `<input id="item-name">` and clicks `<button id="add-item">`, and the message shows `Searching for ` and the name. The customer types `ruler` and clicks.

```js
const nameInput = document.querySelector("#item-name");
const addButton = document.querySelector("#add-item");
const message = document.querySelector("#message");
const searchText = nameInput.value.trim();

addButton.addEventListener("click", function () {
  message.textContent = "Searching for " + searchText;
});
```

(a) State what the message shows.

The message shows "Searching for".

(b) Explain why the message does not show `ruler`.



(c) Write the corrected code.


## 3. A classmate wants to show the price with RM2 of delivery. The customer types `5` in `<input id="item-price">`, and clicks outside the box.

```js
const priceInput = document.querySelector("#item-price");
const message = document.querySelector("#message");

priceInput.addEventListener("change", function () {
  const total = priceInput.value + 2;
  message.textContent = "With delivery: RM" + total;
});
```

(a) State what the message shows.

(b) Explain why the message does not show `RM7`.

(c) Write the wrong line and the corrected line.


## 4. "Add to cart" must refuse an item when the name is empty, or the price is empty, or the price is not a number. A classmate writes the check below.

```js
const name = nameInput.value.trim();
const priceText = priceInput.value.trim();
const price = Number(priceText);

if (name === "" && priceText === "") {
  message.textContent = "Enter a name and a price.";
  return;
}
```

| Item | Price (RM) |
| --- | --- |
| `ruler` | `3` |
| (empty) | `3` |
| `eraser` | (empty) |
| (empty) | (empty) |

(a) Identify the inputs in the table that get into the cart with the classmate's check, but must be refused.

(b) Explain why the classmate's check lets these inputs in.


## 5. A classmate shows each item of a wishlist with a "Remove" button. The wishlist is `["pen", "bag", "ruler"]`, and the page shows the three lines. The customer clicks "Remove" on the bag, and then "Remove" on the ruler.

```js
const list = document.querySelector("#cart-list");
const wishlist = ["pen", "bag", "ruler"];

wishlist.forEach(function (name, index) {
  const line = document.createElement("li");
  line.textContent = name + " ";
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    wishlist.splice(index, 1);
  });
  line.append(removeButton);
  list.append(line);
});
```

(a) Describe what the page shows after each click.

(b) State what is in `wishlist` after the two clicks.

(c) Explain these results.


## 6. A classmate's "Add to cart" listener appends a new line to the list, and does not change the cart. The cart starts with notebook, pen, bag and pencil, and every "Remove" button calls `showCart(cart)` after `splice`, as in the lesson. The customer adds `ruler` with a price of `3`, and then clicks "Remove" on the bag.

```js
addButton.addEventListener("click", function () {
  const line = document.createElement("li");
  line.textContent = nameInput.value + " RM" + priceInput.value;
  list.append(line);
});
```

(a) Describe what the cart page shows after each of the two actions.

(b) Explain these results.


## 7. In the challenge, "Undo" puts the last removed item back into the cart, at the same place where it was. A classmate's "Undo" puts the item back with `cart.push(lastRemoved);`.

The cart starts with notebook, pen, bag and pencil. Each test starts from a reload.

| Actions | The cart shows |
| --- | --- |
| Remove the pen, Undo | notebook, pen, bag, pencil |
| Remove the pencil, Undo | notebook, pen, bag, pencil |
| Remove all four items, Undo | pencil |

(a) Identify the test in the table that gives a wrong result with the classmate's version.

(b) State what the cart shows with the classmate's version.