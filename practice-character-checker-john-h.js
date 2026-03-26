//npm install readline-sync;
const readline = require('readline-sync');
let characterString = readline.question("Give me some characters: ");
let indexNumber = readline.question("Give me the number of a characters in that string of characters: ");
console.log("The character is: " + characterString[indexNumber-1] );