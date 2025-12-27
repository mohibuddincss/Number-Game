const input = document.querySelector("#input");
const result = documnet.querySelector("#result");

function palygame(){
 let uservalue = input.value;
 input.value = "";
 let randomNumber = Math.ceil(Math.random(input.value)*10);
 if(uservalue === -1 || uservalue === +1 ){
  result.innerHTML = "You are near to win";
 }
 else if (uservalue === randomNumber){
  result.innerHTML = "You win the match!"
 }
 else{
  result.innerHTML = "Please enter number between 1 to 10";
 }
}