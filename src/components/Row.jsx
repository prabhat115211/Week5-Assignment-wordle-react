import Tile from './Tile.jsx';
import { WORD_LENGTH } from '../utils/words.js';

export default function Row({ guess = '', statuses = [], shake = false }) {
  const tiles = [];
  for (let i = 0; i < WORD_LENGTH; i++) {
    tiles.push(
      <Tile key={i} letter={guess[i] || ''} status={statuses[i] || ''} delay={i * 250} />
    );
  }
  return <div className={`row${shake ? ' shake' : ''}`}>{tiles}</div>;
}
