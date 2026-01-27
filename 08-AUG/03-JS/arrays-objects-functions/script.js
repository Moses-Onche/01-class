// Arrays are data structures that store data of the same type in a group
// Each data item in an array is called an element
// Elements are identified using an index
// The index of the first element is always zero

const emptyArray = [];
const fruits = ['apple', 'banana', 'mango', 'orange', 'watermelon', 'guava'];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[fruits.length - 1]);
console.log(fruits.length);
fruits.push('cherry');
console.log(fruits);
// fruits.pop();
// fruits.pop();
// fruits.pop();
// console.log(fruits.splice(3));
// console.log(fruits);
// console.log(fruits.splice(2));
// console.log(fruits);

let nigeriaScores = [[4, 0], [3, 0], [2, 0]];

for (let i = 0; i <= nigeriaScores.length - 1; i++) {
    console.log(nigeriaScores[i][0]);
}

for (let i = 0; i <= fruits.length - 1; i++) {
    if (fruits[i] == 'mango') {
        console.log(fruits[i] + 'es');
    } else if (fruits[i] == 'cherry') {
        console.log(fruits[i] + 'ies');
    } else {
        console.log(fruits[i] + 's');
    }
}

// reading
// 1 year

// Objects
// Objects are data structures that store data of different types in a group
// Data is stored using key-value pairs and is unordered.

const emptyObject = {}
const table = {
    color: 'Brown',
    material: 'wood',
    numberOfLegs: 4,
    height: 0.6,
    length: 1.5,
    isMovable: true,
    isCollapsible: false,
    displayText: function (){
        return 'this is a brown table.';
    }
}

console.log(table.color)
console.log(table.numberOfLegs)
console.log(table.isCollapsible)
console.log(table.displayText());
console.log();

// Functions
// A function is a block of code written to carry out a specific task.
// Functions work like computers i.e they sometimes take in input,
// process stuff and give an output.
// Input: parameter or argument
// Process: logic or action
// Output: return

// Declaration
function example(){}

// Call or Invoke
example();

// Log Names to the console
// 'firstName' is the parameter
function sayHello(firstName){
    console.log('Hello ' + firstName);
}

sayHello('Moses')
sayHello('Chima')
sayHello('Confidence')
sayHello('Segun')
sayHello('Abdulkarim')
// When real values are passed into the function like the names above
// They are called arguments

// Addition Function
// input: num1, num2
// output: return answer
function addition(num1, num2){
    if (typeof num1 != 'number' || typeof num2 != 'number') {
        console.log('The input is invalid')
    } else {
        let answer = num1 + num2;
        return answer;
    }
}

console.log(addition(3, 2));
console.log(addition(9, 'Adam'));

// IIFE (Immediately Invoked Function Expression)
// Self Invoking Function
(function (){
    console.log('Something');
})()
