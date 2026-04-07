import { BOARD_SIZE, TREASURE_COUNT } from "../domain/gameConstants.js";

export function toGameResponse(session) {
  return {
    id: session.id,
    playerName: session.playerName,
    boardSize: BOARD_SIZE,
    turns: session.turns,
    status: session.status,
    foundTreasures: session.foundTreasurePositions.length,
    totalTreasures: TREASURE_COUNT,
    revealedCells: session.revealedCells,
    completedAt: session.completedAt,
  };
}

export function toLeaderboardEntryResponse(entry) {
  return {
    playerName: entry.playerName,
    turns: entry.turns,
    completedAt: entry.completedAt,
  };
}
