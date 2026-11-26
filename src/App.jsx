import { useState, useEffect, useCallback, useMemo } from 'react'; // Imports React hooks for managing state, side effects, memoization, and callback functions.
import GameBoard from './components/GameBoard.jsx'; // Imports the GameBoard component that displays the Wordle grid.
import Keyboard from './components/Keyboard.jsx'; // Imports the Keyboard component that displays the on-screen keyboard.
import Modal from './components/Modal.jsx'; // Imports the Modal component for displaying game results.
import { getKeyStatuses } from './utils/evaluate.js'; // Imports a function that checks and returns the status of guessed letters.
import { getRandomWord, WORD_LENGTH, MAX_GUESSES } from './utils/words.js'; // Imports the random word generator, word length, and maximum number of guesses.

export default function App() { // Defines and exports the main App component.

  // Centralized game state // Indicates that the main game variables are managed inside this component.
  const [solutionWord, setSolutionWord] = useState(() => getRandomWord()); // Stores the secret word and generates a random word when the component first loads.
  const [currentGuess, setCurrentGuess] = useState(''); // Stores the letters currently entered by the player.
  const [pastGuesses, setPastGuesses] = useState([]); // Stores all previously submitted guesses in an array.
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS'); // Stores the current game status: IN_PROGRESS, WON, or LOST.

  const [message, setMessage] = useState(''); // Stores temporary messages displayed to the player.
  const [shake, setShake] = useState(false); // Controls the shake animation when an invalid action occurs.

  const keyStatuses = useMemo( // Uses useMemo to avoid recalculating keyboard letter statuses unnecessarily.
      () => getKeyStatuses(pastGuesses, solutionWord), // Calculates the status of each guessed letter using previous guesses and the secret word.
      [pastGuesses, solutionWord] // Recalculates the statuses only when pastGuesses or solutionWord changes.
  ); // Ends the useMemo hook.

  const showMessage = useCallback((text) => { // Defines a reusable function to display temporary messages.
    setMessage(text); // Updates the message state with the provided text.
    setShake(true); // Activates the shake animation.
    setTimeout(() => setShake(false), 500); // Disables the shake animation after 500 milliseconds.
    setTimeout(() => setMessage(''), 1500); // Clears the message after 1500 milliseconds.
  }, []); // Keeps the callback function unchanged between renders.

  const handleKey = useCallback( // Defines a function to handle keyboard input.
      (key) => { // Receives the pressed key as an argument.
        if (gameStatus !== 'IN_PROGRESS') return; // Stops accepting input when the game is won or lost.

        if (key === 'BACKSPACE') { // Checks whether the player pressed Backspace.
          setCurrentGuess((g) => g.slice(0, -1)); // Removes the last letter from the current guess.
        } else if (key === 'ENTER') { // Checks whether the player pressed Enter.
          if (currentGuess.length < WORD_LENGTH) { // Checks whether the guess contains fewer letters than required.
            showMessage('Not enough letters'); // Displays an error message if the guess is incomplete.
            return; // Stops the function without submitting the incomplete guess.
          }
          const updated = [...pastGuesses, currentGuess]; // Creates a new array containing previous guesses and the current guess.
          setPastGuesses(updated); // Saves the submitted guess in the game history.
          setCurrentGuess(''); // Clears the current input after submission.
          if (currentGuess === solutionWord) { // Checks whether the submitted guess matches the secret word.
            setGameStatus('WON'); // Changes the game status to WON if the player guesses correctly.
          } else if (updated.length >= MAX_GUESSES) { // Checks whether the player has used all available guesses.
            setGameStatus('LOST'); // Changes the game status to LOST if all guesses are used.
          } // Ends the game result condition.
        } else if (/^[A-Z]$/.test(key)) { // Checks whether the pressed key is a single uppercase letter.
          setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g)); // Adds the letter if the current guess has fewer than five letters.
        } // Ends the key-handling conditions.
      }, // Ends the handleKey function.
      [gameStatus, currentGuess, pastGuesses, solutionWord, showMessage] // Updates the callback whenever one of its required dependencies changes.
  ); // Ends the useCallback hook.

  // Physical keyboard: attach once per handler change, always clean up. // Explains the purpose of the keyboard event listener.
  useEffect(() => { // Runs an effect to listen for physical keyboard input.
    const onKeyDown = (e) => { // Defines a function that handles physical keyboard events.
      if (e.ctrlKey || e.metaKey || e.altKey) return; // Ignores keyboard shortcuts involving Ctrl, Command, or Alt.
      if (e.key === 'Enter') handleKey('ENTER'); // Sends the ENTER command when Enter is pressed.
      else if (e.key === 'Backspace') handleKey('BACKSPACE'); // Sends the BACKSPACE command when Backspace is pressed.
      else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase()); // Converts alphabetic input to uppercase and sends it to the game.
    }; // Ends the keyboard event handler.
    window.addEventListener('keydown', onKeyDown); // Registers the keyboard event listener on the browser window.
    return () => window.removeEventListener('keydown', onKeyDown); // Removes the event listener when the effect is cleaned up.
  }, [handleKey]); // Reattaches the listener when the handleKey function changes.

  const resetGame = () => { // Defines a function to restart the game.
    setSolutionWord(getRandomWord()); // Generates a new random secret word.
    setCurrentGuess(''); // Clears the current guess.
    setPastGuesses([]); // Removes all previous guesses.
    setGameStatus('IN_PROGRESS'); // Sets the game status back to active.
    setMessage(''); // Clears any remaining message.
  }; // Ends the resetGame function.

  return ( // Starts the JSX that defines the user interface.
      <div className="app"> {/* Creates the main container for the Wordle application. */}
        <header> {/* Defines the header section of the application. */}
          <h1>Wordle</h1> {/* Displays the game title. */}
          <p className="sub">Guess the 5-letter word in 6 tries</p> {/* Displays the game instructions. */}
        </header> {/* Ends the header section. */}

        <div className="toast-slot">{message && <div className="toast">{message}</div>}</div> {/* Displays a temporary notification when a message exists. */}

        <GameBoard // Renders the game board component.
            solutionWord={solutionWord} // Passes the secret word to the game board for evaluating letter colors.
            pastGuesses={pastGuesses} // Passes previously submitted guesses to the game board.
            currentGuess={currentGuess} // Passes the letters currently being entered.
            gameStatus={gameStatus} // Passes the current game status to the game board.
            shake={shake} // Passes the shake animation state to the game board.
        /> {/* Ends the GameBoard component. */}

        <Keyboard keyStatuses={keyStatuses} onKey={handleKey} /> {/* Displays the on-screen keyboard and passes letter statuses and the key handler. */}

        {gameStatus === 'WON' && ( // Checks whether the player has won the game.
            <Modal title="You got it!" onPlayAgain={resetGame}> {/* Displays a winning modal with a button to restart the game. */}
              <p> {/* Starts a paragraph displaying the winning result. */}
                Solved in {pastGuesses.length} {pastGuesses.length === 1 ? 'guess' : 'guesses'}. {/* Displays the number of guesses used, with correct singular or plural wording. */}
              </p> {/* Ends the result paragraph. */}
            </Modal> // Ends the winning modal.
        )} {/* Ends the winning condition. */}

        {gameStatus === 'LOST' && ( // Checks whether the player has lost the game.
            <Modal title="Game over" onPlayAgain={resetGame}> {/* Displays a game-over modal with a restart option. */}
              <p>The word was</p> {/* Displays a message introducing the correct word. */}
              <p className="answer">{solutionWord}</p> {/* Displays the secret word after the player loses. */}
            </Modal> // Ends the losing modal.
        )} {/* Ends the losing condition. */}
      </div> // Ends the main application container.
  ); // Ends the return statement.
} // Ends the App component.
