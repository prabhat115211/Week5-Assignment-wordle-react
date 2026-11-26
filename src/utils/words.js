// Pool of possible solution words (all 5 letters, uppercase).
export const WORDS = [
  'APPLE', 'BRAIN', 'CHAIR', 'DREAM', 'EARTH', 'FLAME', 'GRAPE', 'HOUSE',
  'IMAGE', 'JUICE', 'KNIFE', 'LIGHT', 'MUSIC', 'NIGHT', 'OCEAN', 'PIANO',
  'QUEEN', 'RIVER', 'STONE', 'TRAIN', 'UNITY', 'VOICE', 'WATER', 'YOUTH',
  'ZEBRA', 'CLOUD', 'PLANT', 'SMILE', 'BREAD', 'CRANE', 'SHARP', 'GHOST',
  'MOUSE', 'TIGER', 'PRIDE', 'SWEET', 'BEACH', 'FROST', 'LEMON', 'ROBOT',
];

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export function getRandomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}
