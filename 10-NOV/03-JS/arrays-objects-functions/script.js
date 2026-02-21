// Arrays
// Store data of the same type in a group

const emptyArray = [];
const fruits = ['apple', 'orange', 'mango', 'guava', 'paw-paw', 'banana'];
const evenNumbers = [2, 4, 6, 8, 10]
const conditions = [true, false, false]
const arrayOfArrays = [[2,3], [4,5], [1,9]]

// Each data in an array is called an element
// Each element is assigned an identity by default, called index
// Indices are sequential
// The index of the first element is always zero
console.log(fruits[0])
console.log(fruits.length)
console.log(fruits[3])
console.log(fruits[fruits.length - 1]) // index of the last element

// Array methods
// add a new element - arr.push()
fruits.push('carrot')
fruits.push('watermelon')
console.log(fruits)

// remove the last element - arr.pop()
fruits.pop()
console.log(fruits)

// Objects
// store data of different types in groups

const cars = ['BMW', 'Mercedes', 'Acura']

const car1 = { brand: 'Mercedes', model: 'C Class', year: 2012}
const car2 = {
    brand: 'BMW',
    model: 'X6',
    isWhite: true,
    year: 2012,
}

const employee = {
    firstName: 'John',
    lastName: 'Doe',
    phoneNumber: 2348012345678,
    email: 'john@example.com',
    isWorkingRemotely: true,
}

console.log(employee.phoneNumber)
classname
className