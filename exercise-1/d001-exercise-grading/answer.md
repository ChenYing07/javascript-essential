# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?


## 2. What was the output of the six calls in "Extra rules"?


## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why.

```js
function determineGrade(score) {
  if (score >= 60) {
    return "D";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 90) {
    return "A";
  }
  return "F";
}
```
This function can only return D and F.