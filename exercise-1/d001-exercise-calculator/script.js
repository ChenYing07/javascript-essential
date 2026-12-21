function basicCalculator(firstNumber, secondNumber, operation) {
 if (secondNumber === 0 & operation === "divide"){
   return "Cannot divide by zero";
 }
 if (operation === "add"){
  return (firstNumber + secondNumber);
 }else if (operation === "subtract"){
  return (firstNumber - secondNumber);
 }else if(operation === "multiply"){
  return(firstNumber * secondNumber);
 }else if (operation === "divide"){
  return (firstNumber / secondNumber);
 }else if (operation === "average"){
  return ((firstNumber + secondNumber) / 2);
 }
 
  return "Unknown operation";
}


console.log(basicCalculator(10, 5, "add")); // Expected: 15
console.log(basicCalculator(10, 5, "subtract")); // Expected: 5
console.log(basicCalculator(10, 5, "multiply")); // Expected: 50
console.log(basicCalculator(10, 5, "divide")); // Expected: 2
console.log(basicCalculator(10, 0, "divide")); // Expected: null
console.log(basicCalculator(10, 5, "power")); // Expected: null
console.log(basicCalculator(10, 5, "average"));
console.log(basicCalculator(10, 0, "average"));
console.log(basicCalculator(10, 0, "divide"));
console.log(basicCalculator(10, 5, "power"));
console.log(basicCalculator(10, 5, "Add"));


let price = 20;
let oldPrice = price;
price = price - 5;
oldPrice = price + 1;
console.log(oldPrice);