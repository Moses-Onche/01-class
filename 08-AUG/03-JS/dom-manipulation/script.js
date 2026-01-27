// DOM Manipulation
// The DOM (Document Object Model) is a data representation
// of a HTML document created by the web browser and used
// to render webpages.
// When the browser opens a webpage, the process is as follows
// Open HTML > Create a DOM rep > Render the webpage

console.log(document.head);
console.log(document.body);

// 1. Create new elements
// Old way
document.write('<h2>Element created in JS</h2>');

// New way
// Step 1: create element
const newElement = document.createElement('h2');

// Step 2: add contents / style the element
newElement.textContent = 'Another element created in JS';
// newElement.innerHTML
// newElement.innerText
newElement.style.fontSize = '32px';
newElement.style.color = 'blue';
newElement.style.padding = '10px';
newElement.style.border = '1px solid blue';
newElement.style.borderRadius = '40px';

// Step 3: position the element in the page
document.body.appendChild(newElement);

// Append to Existing element
// document.getElementById()
// document.getElementsByClassName()
// document.getElementsByTagName()
const mainHeading = document.querySelector('h1');
console.log(mainHeading);
mainHeading.appendChild(newElement);

mainHeading.textContent += 'New Heading';