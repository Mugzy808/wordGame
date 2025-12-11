import React from "react";
import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput";
import GuessMap from "../GuessMap";

type Status = "incorrect" | "correct" | "misplaced";

interface CheckedGuess {
  letter: string;
  status: Status;
}

export type Guess = string;

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessList, setGuessList] = React.useState<Guess[]>([]);

  return (
    <>
      <GuessMap guessList={guessList} />
      <GuessInput guessList={guessList} setGuessList={setGuessList} />
    </>
  );
}

export default Game;
