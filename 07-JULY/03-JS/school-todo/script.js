const inputButton = document.querySelector('.input-button');
const inputBox = document.querySelector('.input-box');
const activitiesBox = document.querySelector('.activities-box');

inputButton.addEventListener('click', () => {
    // Create new HTML elements
    const activityDiv = document.createElement('div');
    const checkBox = document.createElement('input');
    checkBox.setAttribute('type', 'checkbox');
    const paragraph = document.createElement('p');
    paragraph.textContent = inputBox.value;
    inputBox.value = '';
    activityDiv.classList.add('activity');

    // // Arrange the elements in their div
    activityDiv.appendChild(checkBox);
    activityDiv.appendChild(paragraph);

    // Attach the final div to the page
    activitiesBox.appendChild(activityDiv);
})
