# Temperature converter: my answers

## 1. What was the output of the required tests, before the extra rules?

console.log(temperatureConverter(30, "C")); output 86

console.log(temperatureConverter(90, "F")); output 32.22222222222

console.log(temperatureConverter(0, "C"));  output 32

console.log(temperatureConverter(10, "K"));  output null

## 2. What was the output of the six calls in "Extra rules"?

console.log(temperatureConverter(100, "c")); output: 212

console.log(temperatureConverter(-40, "f")); output: -40

console.log(temperatureConverter(-273.15, "C")); output: -459.67

console.log(temperatureConverter(-273.16, "C")); output: null

console.log(temperatureConverter(-460, "F")); output: null

console.log(temperatureConverter("30", "C")); output: null

## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?

```js
function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}
```

The `temperatureConverter(90, "F")` return 72.22222222222223, the return temperature - 32 * 5 / 9; is wrong because doesnt have bracket on "temperature - 32" which makes it does the multiply and divide first. The first formula is correct without brackets because it was in the correct order of calculation.

## 4. Why is 0 a valid input for your function, but not for the shop function below?

Your function accepts a temperature of 0: `temperatureConverter(0, "C")` returns 32.

The function below calculates what a customer pays in an online shop. `unitPrice` is the price
of one item, and `quantity` is the number of items in the order. Delivery costs RM5, and it is
free when the order is RM50 or more. For a quantity of 0, the function returns `null`, not a
price.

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

Both functions get the number 0. Explain why 0 is a real input for one function, and why the
other function rejects it.
