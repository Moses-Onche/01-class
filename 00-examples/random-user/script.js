// Create HTML elements using Javascript
const fullName = document.createElement('h3');
const profilePicture = document.createElement('img');

// Manipulate HTML elements
const button = document.querySelector('#refresh');

// Create an asynchronous function using a try-catch block
const getUser = async () => {
    try {
        let url = 'https://randomuser.me/api/';
        const response = await fetch(url);
        const data = await response.json();
        console.log(data.results[0].picture.medium); // Use console.log in debugging code

        // Demonstrate various tasks with elements from the DOM
        // Modify elements attributes and properties
        fullName.textContent = data.results[0].name.first + ' ' + data.results[0].name.last;
        profilePicture.setAttribute('src', data.results[0].picture.medium);

        document.body.appendChild(profilePicture);
        document.body.appendChild(fullName);
    } catch(error) {
        console.error(error)
    } finally {
        console.log('User profile loaded');
    }
}

getUser();


button.addEventListener('click', getUser);