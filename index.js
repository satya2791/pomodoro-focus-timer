const timer = document.querySelector(".timer");

const focus = document.querySelector(".focus");
const short = document.querySelector(".short");
const long = document.querySelector(".long");

const pause = document.querySelector(".pause");
const start = document.querySelector(".start");
const reset = document.querySelector(".reset");

let minutes = 25;
let seconds = 0;
let interval = null;
let selectedMinutes = 25;
let currentMode = 'focus';                      // new: remembers which session is active

// new: one place that updates the screen (pads minutes too)
function showTime() {
    timer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// new: one place that switches sessions (stops the timer first)
function setSession(mins, mode) {
    clearInterval(interval);
    interval = null;
    minutes = mins;
    seconds = 0;
    selectedMinutes = mins;
    currentMode = mode;
    showTime();
}

start.addEventListener('click', () => {
    // changed: don't start if already at 00:00
    if (!interval && (minutes > 0 || seconds > 0)) {
        interval = setInterval(() => {

            if (seconds > 0) {
                seconds--;
            } else if (minutes > 0) {
                minutes--;
                seconds = 59;
            } else {
                clearInterval(interval);
                interval = null;

                setTimeout(() => {
                    // changed: message depends on the session
                    if (currentMode === 'focus') {
                        alert('Focus time is completed! Take a break');
                    } else {
                        alert('Break is over! Ready to focus?');
                    }
                    // new: reset so Start works again
                    minutes = selectedMinutes;
                    seconds = 0;
                    showTime();
                }, 500);

                return;
            }

            showTime();

        }, 1000);
    }
});

pause.addEventListener('click', () => {
    clearInterval(interval);
    interval = null;
});

reset.addEventListener('click', () => {
    clearInterval(interval);
    interval = null;
    minutes = selectedMinutes;
    seconds = 0;
    showTime();
});

focus.addEventListener('click', () => setSession(25, 'focus'));
short.addEventListener('click', () => setSession(5, 'short'));
long.addEventListener('click', () => setSession(15, 'long'));