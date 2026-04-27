// ===== GAME SETUP =====
const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const winScreen = document.getElementById('win-screen');
const winMessage = document.getElementById('win-message');
const unlockMessage = document.getElementById('unlock-message');
const playAgainBtn = document.getElementById('play-again');
const score1 = document.getElementById('score1');
const score2 = document.getElementById('score2');

// ===== HIDE WIN SCREEN ON START =====
winScreen.style.display = 'none';

// ===== GAME STATE =====
let currentPlayer = 1;
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = [0, 0];

// ===== SYMBOLS =====
let symbols = {
  player1: '❤️',
  player2: '💜'
};

// ===== WIN CONDITIONS =====
const winConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// ===== UNLOCK LEVELS =====
const levels = [
  { wins: 0,  p1: '❤️', p2: '💜', name: 'Default' },
  { wins: 3,  p1: '⭐', p2: '🌙', name: 'Stars' },
  { wins: 6,  p1: '🐶', p2: '🐱', name: 'Animals' },
  { wins: 10, p1: '🍕', p2: '🍬', name: 'Food' },
  { wins: 15, p1: '🍭', p2: '🧁', name: 'Candy' },
  { wins: 20, p1: '🦋', p2: '🌸', name: 'Surprise' }
];

// ===== HANDLE CELL CLICK =====
function handleClick(e) {
  const index = e.target.dataset.index;

  if (gameBoard[index] !== '' || !gameActive) return;

  gameBoard[index] = currentPlayer;
  e.target.textContent = currentPlayer === 1 
    ? symbols.player1 
    : symbols.player2;
  e.target.classList.add('taken');

  if (checkWin()) {
    gameActive = false;
    scores[currentPlayer - 1]++;
    score1.textContent = scores[0];
    score2.textContent = scores[1];
    updateSymbols();
    showWinScreen();
    return;
  }

  if (gameBoard.every(cell => cell !== '')) {
    status.textContent = "It's a draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;
  status.textContent = `Player ${currentPlayer}'s turn ${currentPlayer === 1 ? symbols.player1 : symbols.player2}`;
}

// ===== CHECK WIN =====
function checkWin() {
  return winConditions.some(condition => {
    const [a, b, c] = condition;
    return (
      gameBoard[a] !== '' &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]
    );
  });
}

// ===== UPDATE SYMBOLS =====
function updateSymbols() {
  const totalWins = scores[0] + scores[1];
  let currentLevel = levels[0];

  for (let level of levels) {
    if (totalWins >= level.wins) {
      currentLevel = level;
    }
  }

  symbols.player1 = currentLevel.p1;
  symbols.player2 = currentLevel.p2;

  const subtitle = document.querySelector('.subtitle');
  subtitle.textContent = `${symbols.player1} vs ${symbols.player2}`;
}

// ===== SHOW WIN SCREEN =====
function showWinScreen() {
  winScreen.style.display = 'flex';
  winMessage.textContent = `Player ${currentPlayer} Wins! 🎉`;

  const totalWins = scores[0] + scores[1];
  const nextLevel = levels.find(level => level.wins === totalWins + 1);

  if (nextLevel) {
    unlockMessage.textContent = `🔓 ${totalWins + 1} more win to unlock ${nextLevel.name} theme!`;
  } else {
    unlockMessage.textContent = '🏆 You unlocked all themes!';
  }
}

// ===== RESTART GAME =====
function restartGame() {
  gameBoard = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;
  currentPlayer = 1;
  status.textContent = `Player 1's turn ${symbols.player1}`;
  winScreen.style.display = 'none';

  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('taken');
  });
}

// ===== EVENT LISTENERS =====
cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
playAgainBtn.addEventListener('click', restartGame);