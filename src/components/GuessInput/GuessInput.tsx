import React from "react";

import { type Guess } from "../Game";

export interface GuessInputProps {
  guessList: Guess[];
  setGuessList: React.Dispatch<React.SetStateAction<Guess[]>>;
}

export default function GuessInput({
  guessList,
  setGuessList,
}: GuessInputProps) {
  const [textInput, setTextInput] = React.useState<string>("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newGuess = textInput.toUpperCase();

    const newGuessList: Guess[] = [...guessList, newGuess];

    setGuessList(newGuessList);
    setTextInput("");
  }
  return (
    <>
      <form className="guess-input-wrapper" onSubmit={handleSubmit}>
        <label htmlFor="guess-input">Enter guess:</label>
        <input
          id="guess-input"
          type="text"
          maxLength={5}
          pattern="[A-Za-z]{5}"
          title="Must be exactly 5 letters (A–Z)."
          value={textInput}
          onChange={(event) => {
            setTextInput(event.target.value);
          }}
        ></input>
      </form>
    </>
  );
}
