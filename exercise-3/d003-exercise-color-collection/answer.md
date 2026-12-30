# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | I used indexOf to get the pink index then remove it from the array using splice and put it at the first with shift | [ 'pink',  'aqua', 'red',   'blue', 'gray',  'cyan', 'black'] |
| 2. gray | i used findIndex | 4 |
| 3. black | I used some | true |
| 4. uppercase | I used map and toUpperCase | [  'PINK',  'AQUA',  'RED',   'BLUE',  'GRAY',  'CYAN', 'BLACK'] |
| 5. one string | I used join() | aqua, red, blue |

## 2. What was the output of the seven calls in "Extra rules"?

console.log(findColor(shortColors, "pink")); output: pink

console.log(findColor(shortColors, "Pink")); output: pink

console.log(findColor(shortColors, "brown")); output:not found

console.log(findColor([], "red")); output: not found

console.log(colorsLongerThan(colors, 5)); output: ['yellow', 'purple', 'orange']

console.log(colorsLongerThan(colors, 6)); output: []

console.log(colorsLongerThan(shortColors, 4)); output: ['black']


## 3. A classmate must remove every size with more than four characters from `sizes`. What does this code print? Which size is wrong, and why? Give two ways to fix it.

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```
This code print: [ 'large', 'tiny' ]

The 'large' is wrong. 'large' were skipped because ```splice(index, 1)``` removes 'small' at index 0 and 'large' become index 0 after 'small' got removed.

Here's the solutions:

1st solution Loop backwards:
```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = sizes.length -1; index >= 0; index -= 1){
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```
2nd solution filter:
```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```

## 4. A classmate wants to print "Black is in the palette" when the palette has the color black. What does this code print? Why? Which method must they use?

```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```
It prints "No black". filter() returns an array ```["black"]``` it wasn't a boolean which make this ```if (hasBlack === true)``` condition was never met. They should use ```.some()``` instead.