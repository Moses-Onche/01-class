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