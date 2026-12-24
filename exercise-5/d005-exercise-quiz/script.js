const submitButton = document.querySelector("#submit-answer");
const result = document.querySelector("#result");

let triesCount = 0;
let correctCount = 0;

function checkAnswer(selectedValue){
  if(selectedValue == "D"){
    correctCount = correctCount + 1;
    return "Correct!";
  }else{
    return "Incorrect.";
  }
}

submitButton.addEventListener("click", function(){
  const checkedInput = document.querySelector('input[name="answer"]:checked');
 
if(checkedInput === null){
  result.textContent = "Select an answer."
  return;
}

triesCount = triesCount + 1;

if(correctCount >= 1){
  result.textContent = "The quiz is over.";
  return;
}

 const selectedValue = checkedInput.value;

result.textContent = checkAnswer(selectedValue) + " Tries:" + triesCount;
});

