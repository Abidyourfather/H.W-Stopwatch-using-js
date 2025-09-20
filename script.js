let counterValue = 0;

const counterDisplay = document.getElementById('counter-value');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
const incrementBtn = document.getElementById('increment-btn');

decrementBtn.addEventListener('click', () => {
    counterValue--;
    counterDisplay.textContent = counterValue;
});

resetBtn.addEventListener('click', () => {
    counterValue = 0;
    counterDisplay.textContent = counterValue;
});

incrementBtn.addEventListener('click', () => {
    counterValue++;
    counterDisplay.textContent = counterValue;
});