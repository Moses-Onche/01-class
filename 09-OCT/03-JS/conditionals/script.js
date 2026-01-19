// Conditionals

let firstName = 'Joseph';
let password = '12345';

// if (condition) { action }

if (firstName === 'Joseph') {
    console.log('Hello Joseph');
} else {
    console.log('Account does not exist');
}


// Practice Problems
// 1. Convert Age to Days

// let age = Number(prompt('Type in your age'));

// alert('You are ' + (age * 365) + ' days old');


// 2. Less Than or Equal to Zero
// let number = Number(prompt('Type in a number'));

// if (number <= 0) {
//     alert(true);
// } else {
//     alert(false);
// }

// 3. Two Makes Ten
let firstNumber = Number(prompt('Type in the first number'));
let secondNumber = Number(prompt('Type in the second number'));

if (firstNumber == 10 || secondNumber == 10) {
    alert(true);
} else if (firstNumber + secondNumber == 10) {
    alert(true)
} else {
    alert(false)
}
