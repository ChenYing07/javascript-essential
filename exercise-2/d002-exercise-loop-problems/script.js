function sumArray(numbers) {

 const validnum = numbers.filter((item) => typeof item === "number")
  
 let total = 0;

 for (let num of validnum){
   total += num;
 }

  return total;
}


function sumEvenNumbers(numbers) {

  const validnum = numbers.filter((item) => typeof item === "number")

  let evennum = [];
  let sum = 0;

  for (let num of validnum){
    if(num % 2 === 0){
      evennum.push (num);
    }
  }

  for (evennum of evennum){
    sum += evennum;
  }

  return sum;
}

function concatenateStrings(strings) {
 let strng = [];

 for(strings of strings){
  strng.push (strings)
 }
 
 let concat = strng.join(" ");

 return concat;
  // Return one string containing every item in order.
}

function countSpecificLetterFrequency(letters, specificLetter) {
const lttr = [];

 if(typeof specificLetter !== "string"){
  return null;
 }

  for(let letter of letters){
    if (letter === specificLetter){
      lttr.push (letter = specificLetter);
    }
  }

const amounts = lttr.length;
  return amounts;
  // Return the number of exact matches.
}

// console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
// console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 30
// console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));// HelloWorldinJavaScript
// console.log(concatenateStrings(["one"]));
// console.log(
//   countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a"),
// );
// console.log(sumArray([]));
// console.log(sumEvenNumbers([1, 3, 5]));
// console.log(concatenateStrings([]));
// console.log(countSpecificLetterFrequency(["b", "c"], "a"));
// console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
// console.log(countSpecificLetterFrequency([], "a"));
// console.log(sumArray([1, "2", 3]));
// console.log(sumArray(["a", "b"]));
// console.log(sumEvenNumbers([2, "4", 6]));
// console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));
