const profilePicture = document.querySelector('.profile-picture');
const patientName = document.querySelector('.patient-name');
const patientPhone = document.querySelector('.patient-phone');
const patientId = document.querySelector('.patient-id');
const namePart = document.querySelector('#name-part').children;
// console.log(namePart[0]);

// console.log(profilePicture);

async function loadProfile(){
    try {
        const url = 'https://randomuser.me/api/';
        const response = await fetch(url);
        const userData = await response.json();
        console.log(response);
        profilePicture.setAttribute('src', userData.results[0].picture.large);
        patientName.textContent = userData.results[0].name.first + " " + userData.results[0].name.last;
        patientPhone.textContent = userData.results[0].phone;
        patientId.textContent = "ID:" + userData.results[0].login.salt;
        namePart[0].textContent = userData.results[0].name.first;
        namePart[1].textContent = userData.results[0].name.last;
        namePart[2].textContent = userData.results[0].location.country;
        namePart[3].textContent = userData.results[0].dob.age + "Y";
    } catch (error) {
        console.log('This API no dey work!');
        console.log(error);
    }
};

loadProfile();