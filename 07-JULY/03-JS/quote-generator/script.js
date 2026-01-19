const quotes = document.querySelector('.quotes');
const newQuoteButton = document.querySelector('.change-quote');
const url = 'https://api.adviceslip.com/advice';

async function getQuotes(){
    try {
        const data = await fetch(url);
        const response = await data.json();
        quotes.textContent = response.slip.advice;
    } catch {
        console.log('O boy this thing no dey work!');
    }
}

newQuoteButton.addEventListener('click', getQuotes);