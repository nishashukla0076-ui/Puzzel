import crypto from "node:crypto";
import { GAME_STATUS } from "../domain/gameConstants.js";
import {
  applyRevealTurn,
  generateTreasurePositions,
} from "../domain/gameEngine.js";
import { AppError } from "../errors/AppError.js";
import {
  toGameResponse,
  toLeaderboardEntryResponse,
} from "../serializers/gameSerializer.js";

export class GameService {
  constructor({ gameRepository }) {
    this.gameRepository = gameRepository;
  }

  createGame(playerName) {
    const normalizedName = playerName?.trim();

    if (!normalizedName) {
      throw new AppError("Player name is required.", 400, {
        field: "playerName",
      });
    }

    if (normalizedName.length > 30) {
      throw new AppError("Player name must be 30 characters or fewer.", 400, {
        field: "playerName",
      });
    }

    const session = {
      id: crypto.randomUUID(),
      playerName: normalizedName,
      treasurePositions: generateTreasurePositions(),
      revealedCells: {},
      foundTreasurePositions: [],
      turns: 0,
      status: GAME_STATUS.ACTIVE,
      completedAt: null,
      scoreRecorded: false,
    };

    this.gameRepository.saveSession(session);
    return toGameResponse(session);
  }

  getGameById(sessionId) {
    const session = this.gameRepository.findSessionById(sessionId);

    if (!session) {
      throw new AppError("Game session was not found.", 404);
    }

    this.recordLeaderboardIfComplete(session);
    return toGameResponse(session);
  }

  revealPositions(sessionId, positions) {
    const session = this.gameRepository.findSessionById(sessionId);

    if (!session) {
      throw new AppError("Game session was not found.", 404);
    }

    if (session.status === GAME_STATUS.FINISHED) {
      this.recordLeaderboardIfComplete(session);
      return toGameResponse(session);
    }

    const { error } = applyRevealTurn(session, positions);

    if (error) {
      throw new AppError(error, 400, {
        field: "positions",
      });
    }

    this.gameRepository.saveSession(session);
    this.recordLeaderboardIfComplete(session);
    return toGameResponse(session);
  }

  getLeaderboard() {
    return this.gameRepository
      .listLeaderboard()
      .map(toLeaderboardEntryResponse);
  }

  reset() {
    this.gameRepository.reset();
  }

  recordLeaderboardIfComplete(session) {
    if (session.status !== GAME_STATUS.FINISHED || session.scoreRecorded) {
      return;
    }

    session.scoreRecorded = true;
    this.gameRepository.appendLeaderboardEntry({
      playerName: session.playerName,
      turns: session.turns,
      completedAt: session.completedAt,
    });
  }
}
