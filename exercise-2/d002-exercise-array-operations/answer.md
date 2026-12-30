# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

Answer this question before you start the extra rules.

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | --- | --- | --- |
| push | Yes | 6 | [ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream', 'laksa' ] |
| pop | Yes | 'laksa' | [ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ] |
| shift | Yes | 'pizza' | [ 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ] |
| unshift | Yes | 5 | [ 'cendol', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ] |
| splice | Yes | [ 'sushi' ] | [ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ] |
| slice | No | [ 'cendol', 'nasi lemak', 'roti canai' ] | [ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ] |

## 2. What was the output of the lines in "Extra rules"?

console.log(snacks.pop()) output: 'kuih'

console.log(snacks.shift()); output: 'satay'

console.log(snacks.pop()); output: undefined

printItems(snacks) output: No items

console.log(drinks.splice(1, 2)); output: [ 'kopi', 'sirap' ]

printItems(drinks) output:
1. teh tarik 
2. milo

console.log(drinks.slice(0, 5)); output: [ 'teh tarik', 'milo' ]

## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```
The output:

[ 'pizza', 'sushi' ]

[ 'laksa', 'cendol' ]

It went wrong because of it uses 'splice'. 'splice' mutate the original array. To fix it replace 'splice' with 'slice' instead like ```const firstTwo = foods.slice(0, 2);```.

## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```

1st line: Declares ```const foods``` is an array with 2 items "pizza" and "sushi".

2nd line: ```foods.push("laksa");``` added a new item "laksa" in "foods"

3rd line: prints ["pizza", "sushi", "laksa"].

4th line: This line doesn't work it returns a ```TypeError: Assignment to constant variable```.

5th line: This line doesn't run because the 4th line doesn't run.

The 4th line doesn't work because ```const``` in the 1st line prevent it to change.