const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],             // diagonals
];

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, draws: 0 };

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const winsX = document.getElementById('wins-x');
const winsO = document.getElementById('wins-o');
const drawsEl = document.getElementById('draws');

function checkWinner() {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(Boolean)) return { winner: null, line: [] };
  return null;
}

function handleClick(e) {
  const idx = parseInt(e.target.dataset.index);
  if (board[idx] || gameOver) return;

  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());
  e.target.disabled = true;

  const result = checkWinner();
  if (result) {
    gameOver = true;
    if (result.winner) {
      result.line.forEach(i => cells[i].classList.add('winning'));
      scores[result.winner]++;
      updateScores();
      statusEl.textContent = `Player ${result.winner} wins!`;
      statusEl.className = 'status win';
    } else {
      scores.draws++;
      updateScores();
      statusEl.textContent = "It's a draw!";
      statusEl.className = 'status draw';
    }
    cells.forEach(c => c.disabled = true);
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
  statusEl.className = `status ${currentPlayer.toLowerCase()}-turn`;
}

function updateScores() {
  winsX.textContent = scores.X;
  winsO.textContent = scores.O;
  drawsEl.textContent = scores.draws;
}

function newGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  cells.forEach(c => {
    c.textContent = '';
    c.className = 'cell';
    c.disabled = false;
  });
  statusEl.textContent = "Player X's turn";
  statusEl.className = 'status x-turn';
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
document.getElementById('new-game').addEventListener('click', newGame);
document.getElementById('reset-scores').addEventListener('click', () => {
  scores = { X: 0, O: 0, draws: 0 };
  updateScores();
  newGame();
});

statusEl.className = 'status x-turn';
