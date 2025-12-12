import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { range } from "../../utils";
import { type Guess } from "../Game";
import GuessFinal from "../Guess";

interface GuessResultsProps {
  guessList: Guess[];
  answer: string;
}

export default function GuessResults({ guessList, answer }: GuessResultsProps) {
  return (
    <div className="guess-results">
      {range(0, NUM_OF_GUESSES_ALLOWED).map((num) => (
        <GuessFinal key={num} value={guessList[num]} answer={answer} />
      ))}
    </div>
  );
}
