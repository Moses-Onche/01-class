const button = document.querySelector('button');
const colorText = document.querySelector('h3');

const changeColor = () => {
    let color = Math.trunc(Math.random() * 900000);
    colorText.textContent = '#' + color;
    document.body.style.backgroundColor = '#' + color;
}

button.addEventListener('click', changeColor);

// 5.6
// 8.9