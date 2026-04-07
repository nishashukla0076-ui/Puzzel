import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler.js";

export function createGameRouter({ gameController }) {
  const router = Router();

  router.get("/health", asyncHandler(gameController.healthCheck));
  router.post("/games", asyncHandler(gameController.createGame));
  router.get("/games/:id", asyncHandler(gameController.getGame));
  router.post("/games/:id/reveal", asyncHandler(gameController.revealPositions));
  router.get("/leaderboard", asyncHandler(gameController.getLeaderboard));

  return router;
}
