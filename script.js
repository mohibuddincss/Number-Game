const input = document.querySelector("#input");
const result = document.querySelector("#result");

function inputBtn(){
 let uservalue = Number(input.value);

 // validation
 if(input.value > 10 || input.value < 1 && !(input.value) ){
  alert("Please enter number between 1 to 10");
 }
 input.value = "";
 let randomNumber = Math.ceil(Math.random()*10);
 console.log(randomNumber);
 
 if(randomNumber === uservalue -1 || randomNumber === uservalue +1){
  result.innerHTML = '⚠️You are near to win ';
 }
 else if (uservalue === randomNumber ){
  result.innerHTML = "🎉You Win the Match";
 }
 else{
  // alert("Please Try again you failed");
  result.innerHTML = " ❌Please Try again you failed";
 }
}


// const input = document.querySelector("#input");
// const result = document.querySelector("#result");

// function playGame(){
//  let uservalue = input.value;
//  input.value = "";
//  let randomNumber = Math.ceil(Math.random()*10);
//  console.log(randomNumber);
 
//  if(uservalue === -1 || uservalue === +1 ){
//   result.innerHTML = "You are near to win";
//  }
//  else if (uservalue === randomNumber){
//   result.innerHTML = "You win the match!"
//  }
//  else{
//   result.innerHTML = "Please enter number between 1 to 10";
//  }
// }