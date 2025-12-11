import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { range } from "../../utils";
import { type Guess } from "../Game";
import { checkGuess } from "../../game-helpers";

interface GuessMapProps {
  guessList: Guess[];
}

export default function GuessMap({ guessList }: GuessMapProps) {
  return (
    <div className="guess-results">
      {guessList.length > 0 &&
        guessList.map((guess, index) => (
          <p key={index} className="guess">
            {Array.from(guess).map((letter, index) => (
              <span key={index} className="cell">
                {letter}
              </span>
            ))}
          </p>
        ))}
      {range(0, NUM_OF_GUESSES_ALLOWED - guessList.length).map((num) => (
        <p key={num} className="guess">
          {range(0, 5).map((num) => (
            <span key={num} className="cell"></span>
          ))}
        </p>
      ))}
    </div>
  );
}
