const circle = document.getElementById("circle");
const countdownEl = document.getElementById("countdown");
const phaseEl = document.getElementById("phase");
const totalTimeEl = document.getElementById("totalTime");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

let interval, totalTimer;
let running = false;
let totalSeconds = 0;

function startBreathing() {
  if (running) return;
  running = true;
  phaseEl.textContent = "Get Ready...";
  startCycle();

  totalTimer = setInterval(() => {
    totalSeconds++;
    totalTimeEl.textContent = `Total Time: ${totalSeconds}s`;
  }, 1000);
}

function stopBreathing() {
  running = false;
  clearInterval(interval);
  clearInterval(totalTimer);
  phaseEl.textContent = "Session Stopped";
  countdownEl.textContent = "--";
  circle.classList.remove("grow");
}

function startCycle() {
  if (!running) return;

  // Inhale
  phaseEl.textContent = "Breathe In (4s)";
  animateCircle(4, true, () => {
    // Hold
    phaseEl.textContent = "Hold (7s)";
    animateCircle(7, false, () => {
      // Exhale
      phaseEl.textContent = "Exhale (8s)";
      animateCircle(8, false, () => {
        startCycle();
      });
    });
  });
}

function animateCircle(seconds, grow, callback) {
  let current = seconds;
  countdownEl.textContent = current;
  if (grow) circle.classList.add("grow");
  else circle.classList.remove("grow");

  interval = setInterval(() => {
    current--;
    countdownEl.textContent = current;
    if (current <= 0) {
      clearInterval(interval);
      if (running && callback) callback();
    }
  }, 1000);
}

startBtn.addEventListener("click", startBreathing);
stopBtn.addEventListener("click", stopBreathing);
