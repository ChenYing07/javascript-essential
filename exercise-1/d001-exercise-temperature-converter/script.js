// function temperatureConverter(temperature, unit) {
//  let result;
//  if (typeof temperature !== "number"){
//   return null
//  }

//   if ((unit === "C" || unit === "c") && temperature < -273.15){
//   return null;
//  }
 
//  if ((unit === "F" || unit === "f") && temperature < -459.67 ){
//   return null;
//  }

//  if (unit === "C" || unit === "c"){
//   result = (temperature * 9 / 5) + 32;
//  }else if (unit === "F" || unit === "f"){
//   result = (temperature - 32) * 5 / 9;
//  }else {
//      return null;
//  }
 
//   return (Math.round(result * 100) / 100);
// }

// console.log(temperatureConverter(30, "C")); 
// console.log(temperatureConverter(90, "F")); 
// console.log(temperatureConverter(0, "C")); 
// console.log(temperatureConverter(10, "K")); 
// console.log(temperatureConverter(100, "c"));
// console.log(temperatureConverter(-40, "f"));
// console.log(temperatureConverter(-273.15, "C"));
// console.log(temperatureConverter(-273.16, "C"));
// console.log(temperatureConverter(-460, "F"));
// console.log(temperatureConverter("30", "C"));

function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}

console.log(temperatureConverter(30, "C")); 
console.log(temperatureConverter(90, "F")); 
