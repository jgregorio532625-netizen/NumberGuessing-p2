'use strict';


const message = document.querySelector('.message');
const scorevar = document.querySelector('.score');
const highscorevar = document.querySelector('.highscore');
const number = document.querySelector('.number');
const guessvar = document.querySelector('.guess');
const checkBtn = document.querySelector('.check');
const againBtn = document.querySelector('.again');
const betweenEl = document.querySelector('.between');

let secretNumber;
let score = 0;
let highscore = 0;
let gamesPlayed = 0;
const totalGames = 20;

const newGame = function () {
  secretNumber = Math.trunc(Math.random() * 100) + 1;
  score = 0;
  gamesPlayed = 0;
  message.textContent = 'Start guessing...';
  scorevar.textContent = score;
  number.textContent = '?';
  betweenEl.textContent = `(Turn: ${gamesPlayed + 1}/${totalGames})`;
  guessvar.value = '';
  document.body.style.backgroundColor = '#222';
  number.style.width = 'auto';
  checkBtn.disabled = false;
  guessInputEl.disabled = false;
};

const endGame = function () {
  message.textContent = `Game Over! Final Score: ${score}`;
  number.textContent = 'Game Over';
  number.style.width = 'auto';
  checkBtn.disabled = true;
  guessvar.disabled = true;
  betweenEl.textContent = `(Turn: ${gamesPlayed}/${totalGames})`;

  if (score > highscore) {
    highscore = score;
    highscorevar.textContent = highscore;
  }
};

const checkGuess = function () {
  const guess = Number(guessvar.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = '⛔ No number between 1 and 100!';
    return; 
  }
  gamesPlayed++;
  if (gamesPlayed >= totalGames) {
    endGame();
    return;
  }
  if (guess === secretNumber) {
    message.textContent = '🎉 Correct Number!';
    score++;
    scorevar.textContent = score;
    document.body.style.backgroundColor = '#60b347';
    number.style.width = '30rem';
  } else {
    message.textContent = guess > secretNumber ? 'Too high!' : 'Too low!';
  }
  number.textContent = secretNumber;
  betweenEl.textContent = `(Turn: ${gamesPlayed}/${totalGames})`;
  if (gamesPlayed < totalGames) {
    setTimeout(() => {
      message.textContent = 'Start guessing...';
      number.textContent = '?';
      secretNumber = Math.trunc(Math.random() * 100) + 1;
      document.body.style.backgroundColor = '#222';
      number.style.width = 'auto';
      guessvar.value = '';
    }, 1000);
  } else {
    endGame();
  }
};
checkBtn.addEventListener('click', checkGuess);
againBtn.addEventListener('click', newGame);
guessvar.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

newGame();