function determineGrade(score) {
  if (score < 0){
    return null;
  }else if (score > 100){
    return null;
  } 
  if (typeof score !== "number"){
    return null;
  }
  
  if (score >= 95){
   return "Score" + score + ": A+";
  }else if (score >= 90){
    return "Score" + score + ": A";
  }else if(score >= 80){
    return "Score" + score + ": B";
  }else if(score >= 70){
    return "Score" + score + ": C";
  }else if(score >= 60){
    return "Score" + score + ": D";
  }else if (score < 60){
    return "Score" + score + ": F";
  }
   
  return null;
}

const testScores = [90, 89, 80, 79, 70, 69, 60, 59, -1, 101, "eighty"];

// for (const index = 0; index < testScores.length; index += 1) {
//   console.log(testScores[index] + "Score:" + determineGrade(testScores));
// }

console.log(determineGrade(95));
console.log(determineGrade(94.5));
console.log(determineGrade(89.5));
console.log(determineGrade(59.5));
console.log(determineGrade(100.5));
console.log(determineGrade("85"));
