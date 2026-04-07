import { requestJson } from "../lib/httpClient.js";

export function createGame(playerName) {
  return requestJson("/games", {
    method: "POST",
    body: JSON.stringify({ playerName }),
  });
}

export function getGame(gameId) {
  return requestJson(`/games/${gameId}`);
}

export function revealGameCells(gameId, positions) {
  return requestJson(`/games/${gameId}/reveal`, {
    method: "POST",
    body: JSON.stringify({ positions }),
  });
}

export function getLeaderboard() {
  return requestJson("/leaderboard");
}
