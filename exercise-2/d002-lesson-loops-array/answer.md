# Loops and arrays: my answers

## 1. What does this code print? Why is the last line `undefined`?

```js
const prices = [12, 5];

for (let index = 0; index <= prices.length; index += 1) {
  console.log(index, prices[index]);
}
```
the code prints:
0 12
1 5
2 undefined

The last line is ```undefined```. It gets ```undefined``` because the 2nd iteration ```index <= prices.length;``` makes it keep looping until the ```index``` is equal to 2.

## 2. This function must return the lowest price in the cart. What does `findLowestPrice([12, 5, 30])` return? Why? Which start value for `lowest` works?

```js
function findLowestPrice(prices) {
  let lowest = 0;
  for (let index = 0; index < prices.length; index += 1) {
    if (prices[index] < lowest) {
      lowest = prices[index];
    }
  }
  return lowest;
}
```
It return 0. It returns 0 because of let ```lowest = 0;``` and there's no number in the array met the condition of the ```if (prices[index] < lowest)``` so the ```lowest``` is never changed. To make it work the lowest must be greater or equal number than the 1st number of the array so change the ```let lowest = 0;``` to ```let lowest = prices[0];``` or ```let lowest = Infinity;```.

## 3. The shop wants to show the cart with a free sticker, and keep the original cart for the receipt. What are the two lines of output? Is the original cart kept?

```js
function addFreeGift(items) {
  items.push("sticker");
  return items;
}

const cart = ["notebook", "pen"];
const cartWithGift = addFreeGift(cart);

console.log(cart);
console.log(cartWithGift === cart);
```
The outputs:

[ 'notebook', 'pen', 'sticker' ]
true

No, the original cart aren't kept ```.push``` changed the original array.

## 4. What does each `console.log` show? Write the cart after each line.

```js
const cart = ["pen", "bag", "ruler", "eraser"];

console.log(cart.pop());
console.log(cart.unshift("notebook"));
console.log(cart.splice(1, 2));
console.log(cart);
```
console.log(cart.pop()) output: 'eraser' 

cart: ["pen", "bag", "ruler"].

console.log(cart.unshift("notebook")) output: 4 

cart: ["notebook", "pen", "bag", "ruler"].

console.log(cart.splice(1, 2)) output: [ 'pen', 'bag' ] 

cart:  ["notebook", "ruler"].

console.log(cart) output: [ 'notebook', 'ruler' ].

## 5. The customer's budget is RM47. A cart that costs exactly RM47 fits the budget, so the loop must stop as soon as `total` is 47 or less. What is the output? Write `total` after each iteration. Does the loop remove an item that the customer can keep? Which character do you change to fix it?

```js
const prices = [12, 5, 30, 8];
const budget = 47;

let total = 55;
while (total >= budget) {
  total = total - prices.pop();
}

console.log(prices);
console.log(total);
```
The output:

[ 12, 5 ]
17

start: 55

after 1st prices.pop(): 47 (47 >= 47 is true so it keep going to loop.)

after 2nd prices.pop(): 17 (17 >= 47 is false so it stops here.)

Yes, the loop remove ```30``` after the ```total``` already reached 47.

To fix it the condition should be ```>``` instead of ```>=``` in the while loop ```while (total >= budget)```.

## 6. This function calculates what a customer pays: an empty cart gets `null`, delivery costs RM5, and it is free from RM50. A classmate wrote the guard as `prices === []`. What does `calculateCartTotal([])` return? Why?

```js
function calculateCartTotal(prices) {
  if (prices === []) {
    return null;
  }

  let subtotal = 0;
  for (let index = 0; index < prices.length; index += 1) {
    subtotal = subtotal + prices[index];
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```
```calculateCartTotal([])``` returns 5. ```===``` compares array references, not contents. so it skipped the guard.

## 7. In the challenge, `collectBargains(prices, maxPrice)` returns a new array with every price that is `maxPrice` or less. A classmate's version uses `<` in place of `<=`. Which call in this table gives a wrong result with their version? What does it return?

| Call | Result |
| --- | --- |
| `collectBargains([12, 5, 30, 8], 10)` | `[ 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 12)` | `[ 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 4)` | `[]` |
| `collectBargains([], 10)` | `[]` |