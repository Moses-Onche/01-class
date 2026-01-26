// Arrays
// We use arrays to store data of the same type in groups
// Each piece of data in the array is called an 'Element'
// Each element is identified by an index
// The index shows the position of the element in the array
// The index of the first element is always zero

let fruit = 'apple'; // single value
const anotherFruit = 'pineaple';
const newFruits = []; // empty array
const fruits = ['apple', 'banana', 'mango', 'orange'] // multiple values
const namesOfStudents = ['Samuel', 'Yusuf', 'Victor', 'Emmanuel', 'Chinedu'];

// To add new elements
newFruits.push('pawpaw'); // add fruit to an empty array
console.log(newFruits);
fruits.push('watermelon'); // add fruit to an exisiting array
console.log(fruits);
console.log(fruits.length);

const fruitsPlural = [];

for (let i = 0; i <= fruits.length - 1; i++) {
    // console.log(fruits[i])
    if (fruits[i] == 'mango') {
        fruitsPlural.push(fruits[i] + 'es');
    } else {
        fruitsPlural.push(fruits[i] + 's');
    }
}

console.log(fruitsPlural);

// States and Number Plates

const states = [
    'Abia',
    'Adamawa',
    'AkwaIbom',
    'Anambra',
    'Bauchi',
    'Benue',
    'Borno',
    'CrossRiver',
    'Delta',
    'Ebonyi',
    'Edo',
    'Enugu',
    'Gombe',
    'Imo',
    'Jigawa',
    'Kaduna',
    'Kano',
    'Katsina',
    'Kebbi',
    'Kogi'
]

const stateAbr = [];

for (let i = 0; i <= states.length - 1; i++) {
    stateAbr.push(states[i].slice(0, 3).toUpperCase());
}

console.log(stateAbr);

// Objects
// We use objects to store data of different types.
// Array stores data using index. Objects store data using key-value pairs

const emptyObject = {}
const car = {
    engine: 'V8',
    gear: 'manual',
    color: 'white',
    type: 'SUV',
    seats: 6,
    isFourWheelDrive: true,
    brand: 'Toyota',
}

const table = {
    tableTop: 'wood',
    legs: 'iron',
    numberOfLegs: 4,
    shape: 'octagon',
    type: 'desk',
    color: 'brown',
}

console.log(car.brand);
console.log(car.seats);

const employee = {
    firstName: 'John',
    lastName: 'Doe',
    id: 5562,
    email: 'johndoe@company.com',
    phoneNo: '08012345678',
    salary: 300000,
    departmant: 'Accounting',
    isFullTime: true,
}

const employeeRecords = [
    {
        firstName: 'John',
        lastName: 'Doe',
        id: 5562,
        email: 'johndoe@company.com',
        phoneNo: '08012345678',
        salary: 300000,
        departmant: 'Accounting',
        isFullTime: true,
    },
    {
        firstName: 'Jane',
        lastName: 'Smith',
        id: 5563,
        email: 'janesmith@company.com',
        phoneNo: '08012345679',
        salary: 310000,
        departmant: 'Procurement',
        isFullTime: true,
    },
    {
        firstName: 'Aliyu',
        lastName: 'Sule',
        id: 5564,
        email: 'aliyusule@company.com',
        phoneNo: '08012345479',
        salary: 250000,
        departmant: 'Logistics',
        isFullTime: true,
    },
    {
        firstName: 'Sarah',
        lastName: 'Adebayo',
        id: 5565,
        email: 'sarahadebayo@company.com',
        phoneNo: '08012845679',
        salary: 600000,
        departmant: 'Management',
        isFullTime: true,
    }
]

console.log(employeeRecords[1].departmant);

employee.maritalStatus = 'married';
console.log(employee);

// Functions
// A function is a block of code written to carry out a specific task.
// If data types are like nouns in English, functions are like verbs
// Functions behave like computers in that they sometimes take in input,
// process it and sometimes give an output.
// Inputs are called parameters.
// Parameters are input placeholders used when creating a function.
// When real values are passed into the function, that are called arguments.
// Outputs are gotten using the return statement.

function example() {}

// Declaration
function sayHello() {
    console.log('Hello');
}

// Call or Invokation
sayHello();

function addition(num1, num2) {
    if (typeof num1 != 'number' || typeof num2 != 'number') {
        return 'Input value is not a number';
    } else {
        let answer = num1 - num2;
        return answer;
    }
}

console.log(addition(3, 2));
console.log(addition(-3, 2));
console.log(addition(3, 'John'));

function calculateTax(salary){
    return salary * 0.05
}

// employee.taxAmount = calculateTax();
console.log(calculateTax(employee.salary));

// Calculate total tax of all employees
let totalTax = 0;

for (let i = 0; i <= employeeRecords.length - 1; i++) {
    // console.log(employeeRecords[i].salary);
    let tax = calculateTax(employeeRecords[i].salary)
    totalTax = totalTax + tax;
}

console.log('Total amount of employee taxes:', totalTax);

function checkTax(employeeId) {
    let employeeTax = 0;
    for (let i = 0; i <= employeeRecords.length - 1; i++) {
        if (employeeId == employeeRecords[i].id) {
            console.log(employeeRecords[i].firstName + ' works here');
            employeeTax = calculateTax(employeeRecords[i].salary)
            console.log(employeeTax);
        }
    }

    if (employeeTax == 0) {
        console.log('Employee not found');
    }
}

checkTax(Number(prompt('Type in the employee id:')));

// Using the new Nigerian Tax Law, build a simple, one page website
// using HTML, CSS and Javascript
// To help people calculate their taxes.
// The user should type in their monthly salary and get a quotation
// for their income tax bill. Ignore deductibles like rent relief.
// The use of AI tools is encouraged