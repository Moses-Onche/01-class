const clock = document.querySelector('.clock');

// console.log(hour + ':' + minute + ':' + seconds);

function displayClock() {
    const date = new Date();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const seconds = date.getSeconds();

    // Format the Hour
    let displayHour;
    let daytime = ''

    if (hour > 12) {
        displayHour = hour - 12;
        daytime = 'PM'
    } else {
        displayHour = hour;
        daytime = 'AM'
    }

    if (displayHour < 10) {
        displayHour = '0' + displayHour;
    }

    // Format the minute
    let displayMinute = minute;

    if (displayMinute < 10) {
        displayMinute = '0' + displayMinute;
    }

    // Format the seconds
    let displaySeconds = seconds;

    if (displaySeconds < 10) {
        displaySeconds = '0' + displaySeconds;
    }

    clock.textContent = displayHour + ':' + displayMinute + ':' + displaySeconds + daytime;
}

setInterval(displayClock, 1000);