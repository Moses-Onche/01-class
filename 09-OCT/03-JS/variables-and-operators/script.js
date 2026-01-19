let alphabet = 'm';
let firstName = 'John';
const email = 'example@company.com';
let message = 'This is a javascript file';
let lastName = 'Audu';
let fullName = firstName + ' A. ' + lastName; // Concatenation

// alert(fullName);
console.log('Concatenation');
console.log(fullName);
console.log(' ');

let isLoggedIn = true;
let isActive = false;
let isAllowedToVote = false;
let trigger = false;

// Operators
// Arithmetic Operators: +, -, *, /, %
let firstNumber = 5;
let secondNumber = 2;

console.log('Arithmetic Operators');
console.log('5 + 2 = ' + (firstNumber + secondNumber));
console.log('5 - 2 = ' + (firstNumber - secondNumber));
console.log('5 * 2 = ' + (firstNumber * secondNumber));
console.log('5 / 2 = ' + (firstNumber / secondNumber));
console.log('5 % 2 = ' + (firstNumber % secondNumber));
console.log('6 % 2 = ' + (6 % 2)); // Even Numbers
console.log('10 % 2 = ' + (10 % 2));
console.log('84 % 2 = ' + (84 % 2));
console.log('7 % 2 = ' + (7 % 2)); // Odd Numbers
console.log('15 % 2 = ' + (15 % 2));
console.log('87 % 4 = ' + (87 % 4));
console.log('');

// Comparison Operators:
// < less than
// > greater than
// <= less than or equal to
// >= greater than or equal to
// == equal to (value)
// === equal to (value and data type)
// != not equal to

let num1 = 10;
let num2 = 4;
console.log('Comparison Operators');
console.log('Is 10 < 4?', num1 < num2);
console.log('Is 10 > 4?', num1 > num2);
console.log('Is 10 <= 4?', num1 <= num2);
console.log('Is 10 >= 4?', num1 >= num2);
console.log('Is 5 >= 5?', 5 >= 5);
console.log('Is 5 <= 5?', 5 <= 5);
console.log('Is 5 == "5"?', 5 == '5');
console.log('Is 5 === "5"?', 5 === '5');
console.log('Is 0 == false?', 0 == false);
console.log('Is 0 === false?', 0 === false);
console.log('Is 5 != 2?', 5 != 2);
console.log('');

// Logical Operators
// && - AND operator
// || - OR operator
// != - NOT operator

console.log('Logical Operators');
console.log('5 == 5 && 10 > 3?', (5 == 5 && 10 > 3));
console.log('5 == 5 && 10 > 3 && 5 % 2 === 0?', (5 == 5 && 10 > 3 && 5 % 2 === 0));
console.log('5 == 6 || 10 > 3?', (5 == 6 || 10 > 3));
console.log('5 == 5 || 10 < 3?', (5 == 5 || 10 < 3));

let ageOfJohn = 18;
let ageOfAisha = 14;
let johnHasVotersCard = true;
let aishaHasVotersCard = false;

console.log("Can John Vote?", ageOfJohn >= 18 && johnHasVotersCard == true);
console.log("Can Aisha Vote?", ageOfAisha >= 18 && aishaHasVotersCard == true);

// Tenary Operator
// condition ? answer if true : answer if false

let number = 7;

let message1 = number % 2 == 0 ? "Even number" : "Odd number";

console.log(message1);