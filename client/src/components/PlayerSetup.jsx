import { useState } from "react";

export default function PlayerSetup({ isLoading, onSubmit, error }) {
  const [playerName, setPlayerName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(playerName);
  }

  return (
    <section className="card hero-card">
      <p className="eyebrow">Puzzle Assessment</p>
      <h1>Treasure Hunter</h1>
      <p className="lede">
        Reveal up to three cells per turn, track the proximity hints, and find
        all hidden treasure with the lowest score possible.
      </p>

      <form className="player-form" onSubmit={handleSubmit}>
        <label htmlFor="playerName">Player name</label>
        <input
          id="playerName"
          maxLength="30"
          placeholder="Enter your name"
          value={playerName}
          onChange={(event) => setPlayerName(event.target.value)}
        />
        <button disabled={isLoading} type="submit">
          {isLoading ? "Creating..." : "Start New Game"}
        </button>
      </form>

      <p className="helper-text subtle">
        Session continuity is handled in the browser so the same player can
        resume after a refresh or restart while the server remains up.
      </p>

      {error ? <p className="error-text">{error}</p> : null}
    </section>
  );
}
