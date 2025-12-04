
let score = 0;

const hello = document.getElementById('hello');
const scoreDisplay = document.getElementById('score');

function getRandomPosition() {
    const x = Math.random() * (window.innerWidth - hello.offsetWidth);
    const y = Math.random() * (window.innerHeight - hello.offsetHeight);
    return { x, y };
}

hello.onclick = function() {

    score++;
    scoreDisplay.textContent = 'Skóre: ' + score;

    const pos = getRandomPosition();
    hello.style.left = pos.x + 'px';
    hello.style.top = pos.y + 'px';

    const colors = ['#FF3CAC', '#784BA0', '#FFDD00', '#00FFA3', '#FF6F61'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    hello.style.background = randomColor;
    hello.style.color = '#fff';
};

