# JavaScript foundations: my answers

## 1. After this code, what does each name point to? Explain each line with the wire picture.

In the wire picture, a variable is a wire from a name to a value. `=` moves the wire of a name
to a new value.

```js
let price = 20;
let oldPrice = price;
price = price - 5;
oldPrice = price + 1;
```
The 'price' value is 20, the 'oldPrice' value is equal to price. After this code "price = price - 5;" the 'price' is now 15 and the 'oldPrice' is 15 as well. Going to next, after this code "oldPrice = price + 1;" The 'price' still remain the same value but the 'oldPrice' is now 16.

## 2. What are the two lines of output? Why is `total` not 41?

```js
function getFee(subtotal) {
  if (subtotal < 50) {
    console.log(5);
  } else {
    console.log(0);
  }
}

const total = 36 + getFee(36);
console.log(total);
```
The output is ```5``` and ```NaN```. This function does not have return statement so it returns ```undefined``` and ```total``` is 36 + ```undefined``` which it turns into ```NaN```.

## 3. The shop changes its rule to "free delivery for more than 50". What do you change in this function? Which of these calls change their result?

The function calculates what a customer pays. `unitPrice` is the price of one item, and
`quantity` is the number of items. Delivery costs RM5, and it is free when the order is RM50 or
more. For a quantity of 0 or less, the function returns `null`.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }
    return subtotal + 5;
  }
```
The calls: `calculateOrderTotal(10, 5)`, `calculateOrderTotal(49, 1)`,
`calculateOrderTotal(51, 1)` and `calculateOrderTotal(25, 2)`.

I would change the condition for "if (subtotal >= 50)" to "if (subtotal > 50)" 
After the change the call result is going to change from:

`calculateOrderTotal(10, 5)` output: 50 => 55

`calculateOrderTotal(49, 1)` output: 54 remain the same.

`calculateOrderTotal(51, 1)` output: 51 remain the same.

`calculateOrderTotal(25, 2)` output: 50 => 55

## 4. A classmate moves the guard below the free-delivery check. For a unit price of 0 or more, does any call now give a wrong result? Give the call, or explain why no such call exists.

This is the original function. It calculates what a customer pays: delivery costs RM5, and it is
free when the order is RM50 or more. The first `if` is the guard: it returns `null` for a quantity
of 0 or less, because that is not an order.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

This is the classmate's version:

```js
function calculateOrderTotal(unitPrice, quantity) {
  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  if (quantity <= 0) {
    return null;
  }

  return subtotal + 5;
}
```
No such call exists. If unitPrice >= 0 and quantity <= 0, then subtotal (unitPrice * quantity) is always 0 or negative. It will never be >= 50, so the code always skips the free-delivery if block, reaches the guard if (quantity <= 0), and correctly returns null.

## 5. What happens when you call `calculateOrderTotal(12, 3)` with this version? How do you fix it?

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity > 0) {
    const subtotal = unitPrice * quantity;
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```
It would be an error. I would fix it by moving out the ```const subtotal = unitPrice * quantity;``` and put it below the ``` if (quantity > 0) {}```. After that i would add ```return null;``` inside the ``` if (quantity > 0) {}```.

## 6. The shop changes delivery: below RM30 it costs RM8, from RM30 to RM49 it costs RM5, from RM50 it is free. Write the smallest list of subtotals that tests every boundary, with the delivery fee that you expect for each.

29 => RM8

30 => RM5

49 => RM5

50 => RM0

## 7. A classmate puts the member check before the guard. Which call in the table gives a wrong result? What does it return, and why?

In the challenge, you wrote `calculateMemberTotal(unitPrice, quantity, isMember)` with these
rules:

- Members always get free delivery. Other customers pay RM5 for delivery, and it is free
  when the order is RM50 or more.
- For an order of 10 items or more, each item costs RM1 less.
- The limit for free delivery (RM50) applies to the subtotal after that discount.
- A quantity of 0 or less is not an order, also for a member. The function returns `null`.

The guard is the check that returns `null` for a quantity of 0 or less. The member check is the
check that returns the subtotal, with no delivery, when `isMember` is `true`.

| Call | Result |
| --- | --- |
| `calculateMemberTotal(12, 3, false)` | 41 |
| `calculateMemberTotal(12, 3, true)` | 36 |
| `calculateMemberTotal(12, 0, true)` | `null` |
| `calculateMemberTotal(6, 9, false)` | 54 |
| `calculateMemberTotal(6, 10, false)` | 50 |
| `calculateMemberTotal(5, 10, false)` | 45 |
| `calculateMemberTotal(5, 10, true)` | 40 |
