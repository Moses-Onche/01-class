const toggle = document.querySelector('.toggle');
const darkMode = document.querySelector('.dark-mode');
let trigger = true;

toggle.addEventListener('click', function(){
    if (trigger == true) {
        darkMode.setAttribute('href', 'style-light.css');
        toggle.setAttribute('src', './assets/sun.png');
        trigger = false;
    } else {
        darkMode.setAttribute('href', 'style-dark.css');
        toggle.setAttribute('src', './assets/moon.png');
        trigger = true;
    }
})
