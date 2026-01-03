const MOVE_TIMEOUT_SECONDS = 30;

// DOM
const boardEl = document.getElementById("board");
const turnLabel = document.getElementById("turnLabel");
const timeLeftEl = document.getElementById("timeLeft");
const newGameBtn = document.getElementById("newGameBtn");
const messageStrong = document.getElementById("messageStrong");
const messageSub = document.getElementById("messageSub");

// Popup DOM
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupSub = document.getElementById("popupSub");
const popupNewGameBtn = document.getElementById("popupNewGameBtn");

// State
let board = Array(9).fill(null);
let current = "X";
let gameOver = false;

let countdown = MOVE_TIMEOUT_SECONDS;
let intervalId = null;

// Build board
function buildBoard() {
  boardEl.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cell";
    btn.addEventListener("click", () => handleClick(i));
    boardEl.appendChild(btn);
  }
  render();
}

function render() {
  const cells = boardEl.querySelectorAll(".cell");
  cells.forEach((btn, i) => {
    btn.textContent = board[i] ?? "";
    btn.disabled = gameOver || board[i] !== null;
  });
}

// Win/Draw check
function getResult() {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (const [a,b,c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return "win";
  }

  if (board.every(x => x !== null)) return "draw";
  return "playing";
}

function handleClick(i) {
  if (gameOver) return;
  if (board[i] !== null) return;

  board[i] = current;
  render();

  const res = getResult();

  if (res === "win") {
    gameOver = true;
    stopTimer();
    showPopup("YOU WIN!! 🎉", `${current} won!`);
    return;
  }

  if (res === "draw") {
    gameOver = true;
    stopTimer();
    showPopup("IT'S A DRAW! 🤝", "No winner this round.");
    return;
  }

  current = current === "X" ? "O" : "X";
  turnLabel.textContent = current;

  messageStrong.textContent = "תורך לשחק";
  messageSub.textContent = `עכשיו תור: ${current}`;

  resetTimer();
}

// Timer
function resetTimer() {
  countdown = MOVE_TIMEOUT_SECONDS;
  timeLeftEl.textContent = String(countdown);
}

function startTimer() {
  stopTimer();
  resetTimer();

  intervalId = setInterval(() => {
    if (gameOver) return;

    countdown -= 1;
    timeLeftEl.textContent = String(countdown);

    if (countdown <= 0) {
      // דרישה: אם לא נעשה מהלך בזמן -> YOU LOSE + משחק חדש
      gameOver = true;
      stopTimer();
      showPopup("YOU LOSE! ⏱️", "Time is up! Starting a new game...");
      setTimeout(() => newGame(), 1200);
    }
  }, 1000);
}

function stopTimer() {
  if (intervalId) clearInterval(intervalId);
  intervalId = null;
}

// Popup
function showPopup(title, sub) {
  popupTitle.textContent = title;
  popupSub.textContent = sub || "";
  popup.classList.remove("hidden");
}

function hidePopup() {
  popup.classList.add("hidden");
}

// New game
function newGame() {
  hidePopup();
  stopTimer();

  board = Array(9).fill(null);
  current = "X";
  gameOver = false;

  turnLabel.textContent = current;
  messageStrong.textContent = "תורך לשחק";
  messageSub.textContent = "לחצי על ריבוע כדי לשים סימן";

  buildBoard();
  startTimer();
}

// Buttons
newGameBtn.onclick = newGame;
popupNewGameBtn.onclick = newGame;

// התחלה
newGame();
