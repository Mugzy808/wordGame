import { checkGuess } from "../../game-helpers";
import { range } from "../../utils";

interface GuessProps {
  value: string;
  answer: string;
}

function Cell({ letter, status }: any) {
  const className = status ? `cell ${status}` : "cell";
  return <span className={className}>{letter}</span>;
}

export default function GuessFinal({ value, answer }: GuessProps) {
  const result = checkGuess(value, answer);
  return (
    <p className="guess">
      {range(0, 5).map((num) => (
        <Cell
          key={num}
          letter={result ? result[num].letter : undefined}
          status={result ? result[num].status : undefined}
        />
      ))}
    </p>
  );
}
