let alphabet = 'm';
let firstName = 'Aisha';
const email = 'example@company.com';
let message = 'This is a complete sentence';
let lastName = 'Yusuf';
let fullName = firstName + ' ' + lastName; // Concatenation

console.log(fullName);

let isLoggedIn = true;
let isAllowed = false;
let trigger = false;

// Operators
// Arithmetic Operators
// + addition
// - subtraction
// * multiplication
// / division
// % modulus

let firstNumber = 5;
let secondNumber = 2;

console.log('Arithmetic Operators');
console.log('5 + 2 = ' + (firstNumber + secondNumber));
console.log('5 - 2 =', firstNumber - secondNumber);
console.log('5 * 2 =', firstNumber * secondNumber);
console.log('5 / 2 =', firstNumber / secondNumber);
console.log('5 % 2 =', firstNumber % secondNumber);
console.log('6 % 2 =', 6 % 2);
console.log('');

// Comparison Operators
// > greater than
// < less than
// >= greater than or equal to
// <= less than or equal to
// == equal to (value)
// === equal to (value and data type)
// != not equal to

let num1 = 10;
let num2 = 4;

console.log('Comparison Operators');
console.log('10 > 4?', (num1 > num2));
console.log('10 < 4?', (num1 < num2));
console.log('5 >= 5?', (5 >= 5));
console.log('5 <= 5?', (5 <= 5));
console.log("5 == '5'?", (5 == '5'));
console.log("5 === '5'?", (5 === '5'));
console.log("5 != '5'?", (5 != '5'));
console.log("5 !== '5'?", (5 !== '5'));
console.log('');

// Logical Operators
// && AND operator
// || OR operator
// != NOT operator

console.log("10 > 4 and 6 % 2 == 0?", 10 > 4 && 6 % 2 == 0);
console.log("10 > 4 and 5 % 2 == 0?", 10 > 4 && 5 % 2 == 0);
console.log("10 > 4 or 5 % 2 == 0?", 10 > 4 || 5 % 2 == 0);

// Tenary Operator
// ? :

console.log('10 > 4?', (10 > 4 ? 'Yes that is correct' : 'No that is wrong'));
console.log('10 < 4?', (10 < 4 ? 'Yes that is correct' : 'No that is wrong'));
