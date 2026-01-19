// Conditionals

// Cinema
let age = 17;

// if (condition) { action }

if (age < 18) {
    console.log('You are not allowed to watch this movie');
} else {
    console.log('Please buy your ticket');
}

// Multiple of 100
// Number(); - convert anything to number
// String(); - convert anythong to string

// let input = Number(prompt('Type in a number'));

// if (input % 100 == 0) {
//     alert(true)
// } else {
//     alert(false)
// }

// Fruit: Odd or Even
// Count the number of characters in a fruit
// and if the number is even, return true
// if the number is odd, return false

let fruit = prompt('Type in the name of a fruit');

if (fruit.length % 2 == 0) {
    alert(true)
} else {
    alert(false)
}


// FizzBuzz

// let answer = '';
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         answer += 'FizzBuzz '
//     } else if (i % 5 == 0) {
//         answer += 'Buzz '
//     } else if (i % 3 == 0) {
//         answer += 'Fizz '
//     } else {
//         answer += i + ' ';
//     }
// }

// console.log(answer);