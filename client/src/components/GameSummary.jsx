export default function GameSummary({
  session,
  selectedCells,
  isLoading,
  onReveal,
  onClear,
  onNewGame,
}) {
  const treasuresRemaining = session.totalTreasures - session.foundTreasures;

  return (
    <section className="card summary-card">
      <div className="summary-header">
        <div>
          <p className="eyebrow">Current Run</p>
          <h2>{session.playerName}</h2>
        </div>
        <button className="ghost-button" type="button" onClick={onNewGame}>
          New Player
        </button>
      </div>

      <div className="stats-grid">
        <article>
          <span>Turns</span>
          <strong>{session.turns}</strong>
        </article>
        <article>
          <span>Found</span>
          <strong>
            {session.foundTreasures}/{session.totalTreasures}
          </strong>
        </article>
        <article>
          <span>Remaining</span>
          <strong>{treasuresRemaining}</strong>
        </article>
      </div>

      <p className="helper-text">
        Select up to 3 hidden cells, then reveal them in a single server call.
      </p>
      <p className="helper-text subtle">
        Revealed hints stay visible for the full session, and your score is the
        number of turns used to find all treasures.
      </p>

      <div className="selection-bar">
        <span>Selected: {selectedCells.length}/3</span>
        <div className="selection-actions">
          <button className="ghost-button" type="button" onClick={onClear}>
            Clear
          </button>
          <button
            disabled={selectedCells.length === 0 || isLoading}
            type="button"
            onClick={onReveal}
          >
            {isLoading ? "Revealing..." : "Reveal Selection"}
          </button>
        </div>
      </div>
    </section>
  );
}
