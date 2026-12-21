const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const result = document.querySelector("#result");
const addButton = document.querySelector("#add");
const subtractButton = document.querySelector("#subtract");
const multiplyButton = document.querySelector("#multiply");
const divideButton = document.querySelector("#divide");
const clearButton = document.querySelector("#clear");

function add(firstNumber, secondNumber) {
  const plus = firstNumber + secondNumber;
  result.textContent = plus;
  return plus;
}
addButton.addEventListener("click", function () {
  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (firstValue === "" || secondValue === "" || Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    result.textContent = "Enter both numbers";
  } else {
    add(firstNumber, secondNumber);
  }
  });

 secondNumberInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addButton.click();
  }
});

function subtract(firstNumber, secondNumber) {
  const minus = firstNumber - secondNumber;
  result.textContent = minus;
  return minus;
}

subtractButton.addEventListener("click", function () {
  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (firstValue === "" || secondValue === "" || Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    result.textContent = "Enter both numbers";
    return;
  } else {
    subtract(firstNumber, secondNumber);
  }
});

function multiply(firstNumber, secondNumber) {
  const times = firstNumber * secondNumber;
  result.textContent = times;
  return times;
}

multiplyButton.addEventListener("click", function () {
  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (firstValue === "" || secondValue === "" || Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    result.textContent = "Enter both numbers";
    return;
  } else {
    multiply(firstNumber, secondNumber);
  }
});

function divide(firstNumber, secondNumber) {
  if (secondNumber === 0) {
    result.textContent = "Cannot divide by Zero.";
    return null;
  }
  const dividing = firstNumber / secondNumber;
  result.textContent = dividing;
  return dividing;
}

divideButton.addEventListener("click", function () {
  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (firstValue === "" || secondValue === "" || Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    result.textContent = "Enter both numbers";
    return;
  } else if (secondNumber === 0) {
    result.textContent = "Cannot divide by Zero.";
    return;
  } else {
    divide(firstNumber, secondNumber);
  }
});

clearButton.addEventListener("click", function () {
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  result.textContent = "";
});

secondNumberInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addButton.click();
  }
});