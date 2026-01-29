// DOM Manipulation
// The DOM (Document Object Model) is a data representation of our webpage
// created by the browser and used to render the webpage
// When a browser opens a webpage, the process is as follows
// HTML Document > Create DOM > Webpage is rendered using DOM

console.log(document.head);
console.log(document.body);

// html (document) - head - meta
//                        - title
//                        - link
//
//                 - body - header - nav
//                        - main - section
//                               - aside
//                        - footer

// 1. Write new content to a page
document.write('<h2>I did not exist before.</h2>');

// New way to create elements
// 1.1 Create the element
const newParagraph = document.createElement('p');

// 1.2 Add text content and/or style the element
newParagraph.textContent = 'I was created using Javascript'; // add text

// 1.3 Position the element in the page
document.body.appendChild(newParagraph);

// 2. Manipulate existing content on a page
// 2.1 By Id
const topicOne = document.getElementById('first-topic');
console.log(topicOne);
// 2.2 By Class
const topicTwo = document.getElementsByClassName('other-topics')[1];
console.log(topicTwo)
// 2.3 By Tag
const paragraphs = document.getElementsByTagName('p');
console.log(paragraphs);
// Replace existing content with new one
const mainHeading = document.getElementsByTagName('h1')[0];
console.log(mainHeading);
mainHeading.textContent += ' - New Content';

// Manipulating CSS
paragraphs[1].style.color = 'blue';
paragraphs[1].style.fontStyle = 'italic';

// 2.4 Universal Selector
// Selecting a single element
const variableNameElement = document.querySelector('img');
const variableNameId = document.querySelector('#first-topic');
const variableNameClass = document.querySelector('.video-div');
const variableNameClass1 = document.querySelector('.product-div, .product-item');

// Selecting a group
const variableGroup = document.querySelectorAll('p');
console.log(variableGroup);

for (let i = 0; i <= variableGroup.length - 1; i++){
    variableGroup[i].style.color = 'yellow';
}

// variableGroup.forEach((function (){})())
variableGroup.forEach((item) => { item.style.color = 'red' })