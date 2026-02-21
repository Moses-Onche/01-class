// You are given a list of numbers
// Return the largest and smallest numbers

const numbers = [2, 5, 8, 14, 72, 61, 38, 50]

console.log(Math.min(...numbers))
console.log(numbers.sort((a, b) => a - b))

const evenNumbers = numbers.map((item) => item % 2 === 0)
console.log(evenNumbers)
const evenNumbersFilter = numbers.filter((item) => item % 2 === 0)
console.log(evenNumbersFilter)
numbers.forEach((item) => console.log(item * 2))

let firstName = 'Abdulrahman'
console.log(firstName.split('').reverse().join(''))

// Functions
// A function is a block of code written to carry out a specific task
// Functions are like computers i.e they deal with:
// Input: parameters(declaration), arguments(call)
// Processing: the action specified in the block
// Output: return statement
// But these are optional, depending on how the function works

// Function Expression

function addNumbers(...num1){
    let answer = 0;
    answer += num1;
    return answer;
}

// Invoke or Call
console.log(addNumbers(2, 3));
console.log(addNumbers(23, 78, 655));

let movieTitle = 'lord of the rings'
// lord+of+the+rings
console.log(movieTitle.replaceAll(' ', '+'))