const counterDisplay = document.getElementById('counter');
const btnPlus = document.getElementById('increment');
const btnMinus = document.getElementById('decrement');

let count = 0;

btnPlus.addEventListener('click', () => {
    count++;
    counterDisplay.textContent = count;
    counterDisplay.style.color = 'green';
});

btnMinus.addEventListener('click', () => {
    if (count > 0) {
        count--;
        counterDisplay.textContent = count;
        counterDisplay.style.color = 'red';
    }
});

const box = document.getElementById('box');
const coordsDisplay = document.getElementById('coords');

box.addEventListener('mousemove', (event) => {
    const x = event.offsetX;
    const y = event.offsetY;
    coordsDisplay.textContent ='x: ${x}, y: ${y};'
});

const colorInput = document.getElementById('colorInput');

colorInput.addEventListener('input', () => {
    document.body.style.backgroundColor = colorInput.value;
});