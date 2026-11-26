import { WORD_LENGTH } from './words.js'; // Imports the required word length from the words.js file.

// Evaluates the guessed word by comparing it with the hidden solution.
export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill('absent'); // Sets all letters to absent by default.
  const remaining = {}; // Stores the remaining letters in the solution.

  // Checks letters that are in the correct position.
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct'; // Marks the letter as correct.
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1; // Counts unmatched solution letters.
    }
  }

  // Checks letters that exist in the solution but are in the wrong position.
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue; // Skips letters already marked correct.

    if (remaining[guess[i]] > 0) {
      result[i] = 'present'; // Marks the letter as present.
      remaining[guess[i]]--; // Reduces the remaining letter count.
    }
  }

  return result; // Returns the evaluation results for the guessed word.
}

// Defines the priority level of each letter status.
const RANK = { absent: 1, present: 2, correct: 3 };

// Builds a map of keyboard letters and their best achieved status.
export function getKeyStatuses(pastGuesses, solution) {
  const statuses = {}; // Stores the status of each guessed letter.

  // Checks every previous guess.
  for (const guess of pastGuesses) {
    const evals = evaluateGuess(guess, solution); // Evaluates the current guess.

    // Updates the status of each letter.
    guess.split('').forEach((letter, i) => {
      const current = statuses[letter]; // Gets the letter's previous status.

      // Keeps the highest status achieved by the letter.
      if (!current || RANK[evals[i]] > RANK[current]) {
        statuses[letter] = evals[i];
      }
    });
  }

  return statuses; // Returns the updated keyboard letter statuses.
}