import React from "react";

export interface GuessInputProps {
  handleTextInput: (textInput: string) => void;
}

export default function GuessInput({ handleTextInput }: GuessInputProps) {
  const [textInput, setTextInput] = React.useState<string>("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleTextInput(textInput);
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
            setTextInput(event.target.value.toUpperCase());
          }}
        ></input>
      </form>
    </>
  );
}
