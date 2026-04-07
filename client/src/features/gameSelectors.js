export const selectGameState = (state) => state.game;

export const selectSession = (state) => selectGameState(state).session;

export const selectIsBusy = (state) => selectGameState(state).status === "loading";

export const selectLeaderboardEntries = (state) =>
  selectGameState(state).leaderboard;
