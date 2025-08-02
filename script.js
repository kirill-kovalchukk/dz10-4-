document.getElementById('startInterval').addEventListener('click', () => {
  let count = 0;
  const output = document.getElementById('intervalOutput');
  output.textContent = '';
  const intervalId = setInterval(() => {
    count++;
    output.textContent += `Повідомлення №${count}\n`;
    if (count === 5) {
      clearInterval(intervalId);
      output.textContent += 'Інтервал зупинено.';
    }
  }, 1000);
});

const box = document.getElementById('box');
let size = 50;
let growing = true;
setInterval(() => {
  if (growing) {
    size += 5;
    if (size >= 150) growing = false;
  } else {
    size -= 5;
    if (size <= 50) growing = true;
  }
  box.style.width = size + 'px';
  box.style.height = size + 'px';
}, 200);

const gameBtn = document.getElementById('gameBtn');
const scoreDisplay = document.getElementById('score');
let score = 0;
let gameActive = true;

gameBtn.addEventListener('click', () => {
  if (!gameActive) return;
  score++;
  scoreDisplay.textContent = score;
});

setTimeout(() => {
  gameActive = false;
  gameBtn.disabled = true;
  alert(`Гра закінчена! Ваш рахунок: ${score}`);
}, 10000);


document.getElementById('startBtn').addEventListener('click', () => {
  const input = document.getElementById('timeInput');
  const seconds = Number(input.value);
  if (isNaN(seconds) || seconds <= 0) {
    alert('Введіть правильне число більше 0');
    return;
  }
  setTimeout(() => {
    alert(`Час вийшов! Пройшло ${seconds} секунд.`);
  }, seconds * 1000);
});
