// Grab elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

// Timer state
let totalSeconds = 0;
let intervalId = null;

// Format seconds into MM:SS
function formatTime(sec) {
  const minutes = String(Math.floor(sec / 60)).padStart(2, '0');
  const seconds = String(sec % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

// Update display
function updateDisplay() {
  display.textContent = formatTime(totalSeconds);
}

// Start countdown
function startTimer() {
  if (intervalId) return; // already running
  intervalId = setInterval(() => {
    totalSeconds++;
    updateDisplay();
  }, 1000);
}

// Pause timer
function pauseTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

// Reset timer
function resetTimer() {
  pauseTimer();
  totalSeconds = 0;
  updateDisplay();
}

// Hook up buttons
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize display
updateDisplay();