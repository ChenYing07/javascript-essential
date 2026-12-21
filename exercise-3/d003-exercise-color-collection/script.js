const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "pink",
  "purple",
  "gray",
  "orange",
  "cyan",
  "white",
  ];
  
  function colorLengthGreaterThanFour(color) {
  // Return true when the color has more than four characters.
  // let 

  
   if (color.length > 4){
   return true;
  }else {
   return false;
  }

  }

// colors.forEach(function (item) {
//   console.log(item);
// });
// Follow Part 1 in README.md, then choose methods for Part 2
// from the result each requirement needs.

// console.log(colorLengthGreaterThanFour(colors));
const splicedColors = colors.slice(0, 10);

for (let index = splicedColors.length - 1; index >= 0; index -= 1) {
  if (colorLengthGreaterThanFour(splicedColors[index])){
    splicedColors.splice(index, 1);
  }
}
// console.log (splicedColors);

const shortColors = colors.filter((color) => color.length <= 4);

console.log(shortColors);
console.log(splicedColors);
console.log(colors);

shortColors.push("black")
console.log(shortColors);

shortColors.unshift("aqua");
console.log(shortColors);

const selectedColors = shortColors.slice(0, 3);
console.log(selectedColors);

selectedColors.forEach(function (color) {
  console.log(color)});

const pinkIndex = shortColors.indexOf("pink")

if(pinkIndex > 0){
  shortColors.splice(pinkIndex, 1);
  shortColors.unshift("pink");
}
console.log(shortColors);

const indexOfGray = shortColors.findIndex(function (color) {
  return color === "gray";
});

console.log(indexOfGray);

const colorExistence = shortColors.some(function(color){
  return color === "black";
});

console.log(colorExistence);

const uppercaseColors = shortColors.map(function(color){
  return color.toUpperCase();
})

console.log(uppercaseColors);

let colorString = selectedColors.join(", ")

console.log(colorString);

function findColor(list, name){
 const items = name.toLowerCase();
 const pair = list.find(function(color){
  return color === items
 })
 
 if(pair === undefined){
  return "not found";
 }

 return pair;
}

function colorsLongerThan(list, length){
  const result = list.filter(function(color){
    return color.length > length;
  })
  return result;
}
  


console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));
