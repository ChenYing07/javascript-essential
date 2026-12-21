# Simple calculator: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Numbers | Button | Result |
| --- | --- | --- |
| `10` and `5` | Add | 15 |
| `10` and `5` | Subtract | 5 |
| `10` and `5` | Multiply | 50 |
| `10` and `5` | Divide | 2 |
| `1.5` and `2` | Multiply | 3 |
| `-4` and `3` | Add | -1 |
| (empty) and `5` | Add | Enter both numbers |
| `abc` and `5` | Subtract | Enter both numbers |
| `8` and `0` | Divide | Cannot divide by Zero. |
| `0` and `8` | Divide | 0 |

## 2. What did the boxes and the result paragraph show after each of the six actions in "Extra rules"?

1. Press Enter in "Second number" box: "First number" box: 7, "Second number" box: 2, result: 9
2. Click Divide: "First number" box: 7, "Second number" box: 2, result: 3.5
3. Click Clear: "First number" box: empty, "Second number" box: empty, result: empty
4. Click Multiply: "First number" box: empty, "Second number" box: empty, result: Enter both numbers
5. Press Enter in "First number" box: "First number" box: 6, "Second number" box: empty, result: Enter both numbers
6. Pres: "First number" box: 6, "Second number" box: 3, result: 9

## 3. A classmate's Add button shows `105` for `10` and `5`. What is wrong? What do they change?

```js
addButton.addEventListener("click", function () {
  const sum = add(firstNumberInput.value, secondNumberInput.value);
  result.textContent = sum;
});
```
The input value is in string. They should make it convert into number

## 4. A classmate checks the input with the line below, after they convert both boxes with `Number()`. Which tests of Part 1 give a wrong result with their check? What do those tests show, and why?

```js
if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
  result.textContent = "Enter two numbers.";
  return;
}
```

The 'an empty first box and 5, Add' test is going to give wrong result. The result is going to be '5' instead of "Enter two numbers.". The reason is '5' is a number.