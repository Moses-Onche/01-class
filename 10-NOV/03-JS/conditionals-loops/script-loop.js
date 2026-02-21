// Loops
// We use loops for repeated actions, also called iterations
// Loops typically start somewhere, end somewhere and have a
// defined number of steps taken between them.
// In JavaScript we have:
// for loop
// while loop
// do-while loop
// for-in loop
// for-of loop

// For Loop
// General form: for (start; end; increment) { action }

for (let count = 1; count <= 10; count = count + 1) {
    console.log('Hello JavaScript');
}

// *
// **
// ***
// ****
// *****

let star = '*'

for (let count = 1; count <= 5; count++) {
    console.log(star)
    star += '*'
}

// Print out all the even numbers from 1 - 50

for (let i = 1; i <= 50; i++) {
    if (i % 2 == 0) console.log(i);
}

// While loop
// General Form: while ( end condition ) { action, increment }

let startPoint = 10;

console.log('We started at: ' + startPoint + 'km');
while (startPoint <= 50) {
    console.log(startPoint + 'km: ' + (startPoint == 50 ? 'Finish line' : 'keep running'))
    if (startPoint == 50) console.log('Stop! Congratulations')
    startPoint += 10
}

// Do-while loop
// General Form: do { action } while ( end condition )

let oranges = 1;

do {
    console.log('Pick one');
    if (oranges == 2) console.log('Ole! Pick only two');
    oranges++;
} while (oranges <= 2)