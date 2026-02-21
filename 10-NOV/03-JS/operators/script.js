// Operators are special symbols that are used to combine
// two or more values or variables together.
// The interaction of values is known as computation

// Arithmetic Operators
// (+) addition/concatenation
// (-) subtraction
// (/) division
// (*) multiplication
// (**) exponential a.k.a raised to power
// (%) modulus

// Addition
let num1 = 10;
let num2 = 13;
let sum = num1 + num2;
console.log(sum);
console.log('8 + 6 = ' + sum);
console.log(num1 + ' + ' + num2 + ' = ' + sum);
// variable + string + variable + string + variable
// Concatenation
let firstName = 'John';
let lastName = 'Doe';
let fullName = firstName + ' ' + lastName;
console.log(fullName);
console.log(firstName + num1);
console.log(num2 + lastName);
console.log(fullName + (num1 + num2));


// Subtraction
let difference = num1 - num2;
console.log(num1 + ' - ' + num2 + ' = ' + difference);

// Division
let division = num1 / num2;
console.log(num1 + ' / ' + num2 + ' = ' + division);

// Multiplication
let product = num1 * num2;
console.log(num1 + ' * ' + num2 + ' = ' + product);

// Exponential
let exponent = num1 ** num2;
console.log(num1 + ' ** ' + num2 + ' = ' + exponent);

// Modulus
let remainder = num2 % num1;
console.log(num2 + ' % ' + num1 + ' = ' + remainder);

// Assignment Operators
// (=) assign
// (++) increment by 1
// (--) decrement by 1
// (+=) increment by assigned value
// (-=) decrement by assigned value
let count = 1;
count++;
console.log(count);
count += 9;
console.log(count);

// Comparison Operators
// (<) less than
// (>) greater than
// (<=) less than or equal to
// (>=) greater than or equal to
// (==) equality of value
// (===) equality of value and data type
// (!=) not equal to

// Less than
let lessThan = num1 < num2;
console.log(num1 + ' < ' + num2 + ' : ' + lessThan);
console.log(`${num1} < ${num2} : ${num1 < num2}`); // template literal

// Greater than
let greaterThan = num1 > num2;
console.log(num1 + ' > ' + num2 + ' : ' + greaterThan);

// Less than or equal to
let lessThanOrEqual = num1 <= num2;
console.log(num1 + ' <= ' + num2 + ' : ' + lessThan);

// Equality of value
console.log('5' == 5)
// Equality of value and data type
console.log('5' === 5)

let balance = '5000';
let deposit = '2000';
balance += deposit;
console.log(balance);

// Logical Operators
// (&&) AND operator
// (||) OR operator
// (!=) NOT operator

console.log(10 > 5 && '6' == 6);
console.log((4 % 2 == 0) && 7 < 14 && (20 / 2 === 10) && ('apple' === 'Apple'));
console.log((5 % 2 == 0) || 7 < 14 || (20 / 2 === 10) || ('apple' === 'Apple'));

// Special Operators
// (typeof) data type checker
// (? :) tenary operator
console.log(typeof 5)
console.log(typeof 'Tunde')
console.log(typeof false)
console.log(typeof {})
console.log(typeof [])

// Tenary Operator
console.log(5 < 2 ? 'that is correct' : 'that is wrong');