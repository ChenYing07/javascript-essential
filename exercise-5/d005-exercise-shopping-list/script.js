// const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];

const nameInput = document.querySelector("#item");

addButton.addEventListener("click", function () {
  const searchText = nameInput.value.trim();
  message.textContent = "Searching for " + searchText;
});
// Attach the Add and Clear click listeners.
