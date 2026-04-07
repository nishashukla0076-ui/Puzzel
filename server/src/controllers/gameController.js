import {
  validateCreateGameRequest,
  validateRevealRequest,
} from "../validation/gameValidation.js";

export function createGameController({ gameService }) {
  return {
    healthCheck(_request, response) {
      response.json({ data: { ok: true } });
    },

    createGame(request, response) {
      validateCreateGameRequest(request.body);
      const game = gameService.createGame(request.body.playerName);
      response.status(201).json({ data: game });
    },

    getGame(request, response) {
      const game = gameService.getGameById(request.params.id);
      response.json({ data: game });
    },

    revealPositions(request, response) {
      validateRevealRequest(request.body);
      const game = gameService.revealPositions(
        request.params.id,
        request.body.positions,
      );
      response.json({ data: game });
    },

    getLeaderboard(_request, response) {
      response.json({
        data: {
          entries: gameService.getLeaderboard(),
        },
      });
    },
  };
}
