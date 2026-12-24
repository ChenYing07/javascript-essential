# Quiz application: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Test | Result |
| --- | --- |
| no answer chosen | Select an answer. |
| Earth | Incorrect. |
| Venus | Incorrect. |
| Mercury | Correct! |
| Mars | Incorrect. |
| Earth, then Mercury | first:Incorrect. , then:Correct! |

## 2. What did the result paragraph show after each of the six actions in "Extra rules"?

1. Click Submit with no answer chosen. (no done yet)
2. Choose Mars, and click Submit.
3. Choose Earth, and click Submit.
4. Click Submit again, with Earth still chosen.
5. Choose Jupiter, and click Submit.
6. Choose Venus, and click Submit.

## 3. A classmate's Submit listener is below. It works when an answer is chosen. What happens when the user clicks Submit with no answer chosen? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');
  result.textContent = checkAnswer(chosen.value);
});
```



## 4. A classmate counts the tries with the code below. The user chooses Earth and clicks Submit, then chooses Venus and clicks Submit. What does the result paragraph show after each click? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  let tries = 0;
  const chosen = document.querySelector('input[name="answer"]:checked');
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }
  tries = tries + 1;
  result.textContent = checkAnswer(chosen.value) + " Tries: " + tries;
});
```

