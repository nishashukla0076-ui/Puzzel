import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks.js";
import GameBoard from "./components/GameBoard.jsx";
import GameSummary from "./components/GameSummary.jsx";
import Leaderboard from "./components/Leaderboard.jsx";
import PlayerSetup from "./components/PlayerSetup.jsx";
import {
  selectGameState,
  selectIsBusy,
  selectLeaderboardEntries,
  selectSession,
} from "./features/gameSelectors.js";
import {
  clearSelection,
  fetchLeaderboard,
  hydrateSession,
  resetCurrentGame,
  revealCells,
  startGame,
  toggleCellSelection,
} from "./features/gameSlice.js";

export default function App() {
  const dispatch = useAppDispatch();
  const gameState = useAppSelector(selectGameState);
  const session = useAppSelector(selectSession);
  const leaderboard = useAppSelector(selectLeaderboardEntries);
  const isBusy = useAppSelector(selectIsBusy);
  const { error, restoredSessionChecked, selectedCells, leaderboardStatus } = gameState;

  useEffect(() => {
    dispatch(hydrateSession());
  }, [dispatch]);

  useEffect(() => {
    if (session?.status === "finished") {
      dispatch(fetchLeaderboard());
    }
  }, [dispatch, session?.status]);

  if (!restoredSessionChecked) {
    return (
      <main className="app-shell">
        <section className="card loading-card">
          <p className="eyebrow">Session Recovery</p>
          <p>Loading saved session...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="top-bar">
        <section className="headline">
          <p className="eyebrow">React + Redux + Node + Express</p>
          <h1>Treasure Hunter Board</h1>
          <p className="lede">
            Senior-style implementation with API boundaries, recoverable session
            state, and a layered backend that keeps the game logic server-side.
          </p>
        </section>

        <section className="card architecture-card">
          <span>Board</span>
          <strong>5 x 5</strong>
          <span>Treasures</span>
          <strong>3 hidden</strong>
          <span>Turn model</span>
          <strong>1 request / up to 3 cells</strong>
        </section>
      </div>

      {!session ? (
        <PlayerSetup
          error={error}
          isLoading={isBusy}
          onSubmit={(playerName) => dispatch(startGame(playerName))}
        />
      ) : (
        <div className="game-layout">
          <GameSummary
            isLoading={isBusy}
            selectedCells={selectedCells}
            session={session}
            onClear={() => dispatch(clearSelection())}
            onNewGame={() => dispatch(resetCurrentGame())}
            onReveal={() => dispatch(revealCells(selectedCells))}
          />
          <GameBoard
            boardSize={session.boardSize}
            revealedCells={session.revealedCells}
            selectedCells={selectedCells}
            onToggle={(index) => dispatch(toggleCellSelection(index))}
          />
          {session.status === "finished" ? (
            <Leaderboard
              entries={leaderboard}
              isLoading={leaderboardStatus === "loading"}
              playerName={session.playerName}
              turns={session.turns}
            />
          ) : null}
          {error ? <p className="error-banner">{error}</p> : null}
        </div>
      )}
    </main>
  );
}
