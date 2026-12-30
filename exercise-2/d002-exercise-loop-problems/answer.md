# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?

sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])   result:55 

sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])  result:30 

concatenateStrings(["Hello", "World", "in", "JavaScript"])  result:HelloWorldinJavaScript 

countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a")  result:3 



## 2. What was the output of the nine calls in "Extra rules"?

console.log(sumArray([1, "2", 3])); output: 4

console.log(sumArray(["a", "b"])); output: 0

console.log(sumEvenNumbers([2, "4", 6])); output: 8

console.log(sumEvenNumbers([-4, 3, "8"])); output: -4

console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"])); output: Hello World in JavaScript

console.log(concatenateStrings(["one"])); output: one

console.log(concatenateStrings([])); output: empty

console.log(countSpecificLetterFrequency(["a", "b", "a"], 1)); output: null

console.log(countSpecificLetterFrequency([], "a")); output: 0

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```

It prints ```NaN```. It goes wrong on the 4th iteration. The final iteration index equals to 3 but there's only 3 items in the array which makes ```number[3]``` is ```undefined```, so ```total + undefined``` becomes ```NaN```. To fix it the classmate should change the second iteration from ```index <= numbers.length;``` to ```index < numbers.length;```.

## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```
It returns an error because ```count``` is not defined when it tries to ```return count;```. To fix it the classmate should move the ```let count = 0;``` to be above of the loop.

the fixed version would be like:

```js
function countSpecificLetterFrequency(letters, specificLetter) {
   let count = 0;

  for (let index = 0; index < letters.length; index += 1) {
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```