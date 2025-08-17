console.log("JS connected")

// ******************** NUMBER GUESSING GAME ******************

alert("Welcome to the Number Gessing Game")
var guessNumber = +prompt("Guess any number in between 0 to 9")

var randomNumber = Math.floor (Math.random() *10) + 1;

if (guessNumber === randomNumber) {
    console.log("Congratulation You have guess the number")
} else {
    console.log("Wrong! you are loss. the Guess number is " + randomNumber)
}