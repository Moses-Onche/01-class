const toggle = document.querySelector('#toggle');
const cssFile = document.querySelector('#dark-mode');
let trigger = true;

toggle.addEventListener('click', function(){
    if (trigger == true) {
        cssFile.setAttribute('href', 'style-light.css');
        toggle.setAttribute('src', './assets/sun.png');
        trigger = false;
    } else {
        cssFile.setAttribute('href', 'style-dark.css');
        toggle.setAttribute('src', './assets/moon.png');
        trigger = true;
    }
});