export default function Leaderboard({ entries, turns, playerName, isLoading }) {
  return (
    <section className="card leaderboard-card">
      <p className="eyebrow">Game Complete</p>
      <h2>{playerName}, you found all treasures in {turns} turns.</h2>
      <p className="lede small">
        Lower turns means a better score. Here are the current top runs stored
        in memory on the backend.
      </p>

      <div className="leaderboard-list">
        {isLoading ? (
          <p>Loading leaderboard...</p>
        ) : entries.length === 0 ? (
          <p>No scores recorded yet.</p>
        ) : (
          entries.map((entry, index) => (
            <article key={`${entry.playerName}-${entry.completedAt}`} className="leaderboard-row">
              <span>#{index + 1}</span>
              <strong>{entry.playerName}</strong>
              <span>{entry.turns} turns</span>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
