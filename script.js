let counter = 0;
let timeLeft = 20;
let timerId;

const counterElement = document.getElementById("counter");
const timerElement = document.getElementById("timer");
const clickButton = document.getElementById("clickButton");

function timerClick() {
  counter++;
  counterElement.textContent = counter;
}
function game() {
  timeLeft--;
  timerElement.textContent = timeLeft + "seconds left";
  if (timeLeft === 0) {
    clearInterval(timerId);
    clickButton.disabled = true;
    timerElement.textContent = "Time's up!";
  }
}

function startTimer() {
  timerId = setInterval(game, 1000);
}

startTimer();
