# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?

for (const score of testScores) {console.log(determineGrade(score));} output A, B, B, C, C, D, D, F, null, null, null.

## 2. What was the output of the six calls in "Extra rules"?

console.log(determineGrade(95)); output Score95: A+

console.log(determineGrade(94.5)); output Score94.5: A

console.log(determineGrade(89.5)); output Score89.5: B

console.log(determineGrade(59.5)); output Score59.5: F

console.log(determineGrade(100.5)); output null

console.log(determineGrade("85")); output null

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
This function can only return D and F. 99 is a score that would get wrong grade in this function. The reason it would get the wrong grade is becaue it met the condition on the first line(if(score >= 60)) which makes it return "D".