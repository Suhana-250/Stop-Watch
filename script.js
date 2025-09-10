// Elements
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsEl = document.getElementById('laps');

// Stopwatch variables
let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let interval = null;
let running = false;

// Update display
function updateDisplay() {
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
  millisecondsEl.textContent = String(milliseconds).padStart(2, '0');
}

// Timer function
function startTimer() {
  if (!running) {
    running = true;
    interval = setInterval(() => {
      milliseconds += 1;
      if (milliseconds > 99) {
        milliseconds = 0;
        seconds += 1;
      }
      if (seconds > 59) {
        seconds = 0;
        minutes += 1;
      }
      if (minutes > 59) {
        minutes = 0;
        hours += 1;
      }
      updateDisplay();
    }, 10);
  }
}

// Stop timer
function stopTimer() {
  running = false;
  clearInterval(interval);
}

// Reset timer
function resetTimer() {
  stopTimer();
  hours = minutes = seconds = milliseconds = 0;
  updateDisplay();
  lapsEl.innerHTML = '';
}

// Lap function
function addLap() {
  if (hours === 0 && minutes === 0 && seconds === 0 && milliseconds === 0) return;

  const li = document.createElement('li');
  li.className = 'lap-item text-gray-800';
  li.textContent = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(milliseconds).padStart(2,'0')}`;
  lapsEl.prepend(li);
}

// Event listeners
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', addLap);

// Initialize display
updateDisplay();
