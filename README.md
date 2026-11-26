# Wordle Clone (React + Vite)

A functional Wordle clone built with React hooks.

## Run
```bash
npm install
npm run dev
```
Open the URL printed in the terminal (usually http://localhost:5173).

## Structure
- `src/App.jsx` – central state (`solutionWord`, `currentGuess`, `pastGuesses`, `gameStatus`) and input handling
- `src/components/` – `GameBoard`, `Row`, `Tile`, `Keyboard`, `Modal`
- `src/utils/evaluate.js` – green/yellow/gray evaluation (handles duplicate letters)
- `src/utils/words.js` – word list and constants
- `src/styles.css` – conditional `.correct` / `.present` / `.absent` classes
