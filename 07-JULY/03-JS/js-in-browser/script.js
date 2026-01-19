// let input = Number(prompt('Guess a number from 1 - 10'));

// for (let i = 0; i < 3; i++){
//     if (input != 4) {
//         if (input < 4) {
//             input = Number(prompt('Wrong. Go higher'))
//         } else if (input > 4) {
//             input = Number(prompt('Wrong. Go lower'))
//         }

//         if (i === 2) {
//             alert('All wrong. Refresh the page and try again.');
//         }
//     } else {
//         alert('Correct! You won.')
//         break;
//     }
// }


const heading = document.getElementsByTagName('h1')[0];
const firstTopic = document.getElementById('first-topic');
const secondTopic = document.getElementsByClassName('second-topic')[0];
const thirdTopic = document.querySelector('.third-topic');
const paragraphs = document.querySelectorAll('p');
const listOfCars = document.querySelector('.cars-list');

heading.textContent = "No it is not.";
listOfCars.innerHTML = '<li>Lamborghini</li><li>Audi</li><li>BMW</li>';

for (let i = 0; i <= paragraphs.length - 1; i++) {
    paragraphs[i].style.color = 'green';
}

firstTopic.style.border = 'solid 2px';
firstTopic.style.borderRadius = '10px';
firstTopic.style.width = 'max-content';
firstTopic.style.padding = '6px';

firstTopic.addEventListener('click', () => {
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
})

secondTopic.addEventListener('click', () => {
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
})