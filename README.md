# Tic Tac Toe — HTML, CSS & JavaScript

## Project Description
This project is a browser-based **Tic Tac Toe** game developed using **HTML, CSS and vanilla JavaScript** only.
The game implements all core mechanics of Tic Tac Toe, including turn management, win detection, draw detection, and a time limit for each move.

I chose to implement Tic Tac Toe because it is a well-known and easy-to-understand game, while still allowing the use of game logic, state management, user interaction, and UI design.

---

## What the Project Displays
The project presents a 3×3 Tic Tac Toe board where two players take turns:

- Player **X** starts the game
- Player **O** plays second

During the game, the user can see:
- A large and centered game board
- The current player’s turn
- A countdown timer (30 seconds per move)
- Game rules displayed **next to the board**
- A popup message when the game ends

---

## Game Rules
- The board size is 3×3 (9 cells).
- Player X always starts first.
- Players take turns clicking on an empty cell.
- A player wins by placing **three identical symbols in a row**, column, or diagonal.
- If all cells are filled and no player wins, the game ends in a **draw**.
- Each move has a **30-second time limit**:
  - If the time runs out, a **"YOU LOSE!"** message is shown and a new game starts.

---

## Implemented Requirements
- [x] Built using HTML, CSS and JavaScript
- [x] Game rules are clearly displayed
- [x] Win detection and winner announcement
- [x] Draw detection with message (`IT'S A DRAW!`)
- [x] "New Game" button
- [x] 30-second timeout for each move (`YOU LOSE!` on timeout)

---

## Project Structure
- `index.html` — Page structure: game board, rules section, and result popup
- `style.css` — Styling for layout, board, cells, rules, and popup
- `script.js` — Game logic: turns, win/draw checks, timer, and game reset

---

## Notes
This project was written independently and follows the assignment requirements, with emphasis on clean structure, user experience, and clear visual design.
