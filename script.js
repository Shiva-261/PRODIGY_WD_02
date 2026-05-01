let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapTimes = document.getElementById('lapTimes');

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateDisplay() {
    const currentTime = elapsedTime + (isRunning ? Date.now() - startTime : 0);
    display.textContent = formatTime(currentTime);
}

function start() {
    if (!isRunning) {
        startTime = Date.now();
        isRunning = true;
        timerInterval = setInterval(updateDisplay, 10);
        startBtn.disabled = true;
        pauseBtn.disabled = false;
    }
}

function pause() {
    if (isRunning) {
        elapsedTime += Date.now() - startTime;
        isRunning = false;
        clearInterval(timerInterval);
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }
}

function reset() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;
    display.textContent = '00:00:00';
    lapTimes.innerHTML = '';
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

function recordLap() {
    if (isRunning || elapsedTime > 0) {
        lapCount++;
        const currentTime = elapsedTime + (isRunning ? Date.now() - startTime : 0);
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `<span>Lap ${lapCount}</span><span>${formatTime(currentTime)}</span>`;
        lapTimes.appendChild(lapItem);
    }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);

pauseBtn.disabled = true;