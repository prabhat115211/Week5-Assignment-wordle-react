import Row from './Row.jsx';
import { evaluateGuess } from '../utils/evaluate.js';
import { MAX_GUESSES } from '../utils/words.js';

export default function GameBoard({ solutionWord, pastGuesses, currentGuess, gameStatus, shake }) {
  const rows = [];
  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      rows.push(
        <Row key={i} guess={pastGuesses[i]} statuses={evaluateGuess(pastGuesses[i], solutionWord)} />
      );
    } else if (i === pastGuesses.length && gameStatus === 'IN_PROGRESS') {
      rows.push(<Row key={i} guess={currentGuess} shake={shake} />);
    } else {
      rows.push(<Row key={i} />);
    }
  }
  return <div className="board" aria-label="Game board">{rows}</div>;
}
