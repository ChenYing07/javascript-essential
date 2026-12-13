# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?

console.log(basicCalculator(10, 5, "add")); output 15

console.log(basicCalculator(10, 5, "subtract")); output 5

console.log(basicCalculator(10, 5, "multiply")); output 50

console.log(basicCalculator(10, 5, "divide")); output 2

console.log(basicCalculator(10, 0, "divide")); output null

console.log(basicCalculator(10, 5, "power")); output null

## 2. What was the output of the five calls in "Extra rules"?

console.log(basicCalculator(10, 5, "average")); output 12.5

console.log(basicCalculator(10, 0, "average")); output 10

console.log(basicCalculator(10, 0, "divide")); output Cannot divide by zero

console.log(basicCalculator(10, 5, "power")); output Unknown operation

console.log(basicCalculator(10, 5, "Add")); output Unknown operation

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```

It return null. It is wrong. The check for zero should add another condition where the operation is "divide".