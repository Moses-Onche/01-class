// Conditionals
// Conditionals are a way of making decisions in programming using a set of
// specified conditions. There are three typical conditionals in JavaScript:
// if statement
// if-else statement
// switch-case statement
// The tenary operator can also function as a conditional.

// if statement
// General form: if (condition) { action }

let age = prompt('Type in your age');
// Type conversion - Number(), String(), Boolean()
age = Number(age) // Conversion

if (age <= 18) alert("You are below 18 and can't gain access");

// if-else statement
// General form:
// if (condition) {
//      action
// } else {
//      another action
// }

let yearOfBirth = Number(prompt('Type in your year of birth'));

if (yearOfBirth >= 1965 && yearOfBirth <= 1980) {
    alert('You are Gen X');
} else if (yearOfBirth >= 1980 && yearOfBirth <= 1995) {
    alert('You are a Millenial')
} else if (yearOfBirth < 1965) {
    alert('Dear ancestor, how are you still alive?')
} else {
    alert('You are Gen Z')
}

// Switch case

let alphabet = prompt('Give me an alphabet between A - E').toLocaleLowerCase()

switch(alphabet){
    case 'a':
        alert('A for apple')
        break;
    case 'b':
        alert('B for ball')
        break;
    case 'c':
        alert('C for cup')
        break;
    case 'd':
        alert('D for dog')
        break;
    case 'e':
        alert('E for egg')
        break;
}

// Tenary Operator

let answer = Number(prompt('Is your head correct? If yes type 1'));

alert(answer === 1 ? 'Liar!' : 'Lol, of course not.');