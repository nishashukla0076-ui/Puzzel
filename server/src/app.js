import cors from "cors";
import express from "express";
import morgan from "morgan";
import { getServerConfig } from "./config/env.js";
import { createGameController } from "./controllers/gameController.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { attachRequestContext } from "./middleware/requestContext.js";
import { InMemoryGameRepository } from "./repositories/inMemoryGameRepository.js";
import { createGameRouter } from "./routes/gameRoutes.js";
import { GameService } from "./services/gameService.js";

export function createApp(dependencies = {}) {
  const config = dependencies.config ?? getServerConfig();
  const gameRepository =
    dependencies.gameRepository ?? new InMemoryGameRepository();
  const gameService =
    dependencies.gameService ?? new GameService({ gameRepository });
  const gameController =
    dependencies.gameController ?? createGameController({ gameService });

  const app = express();

  app.use(
    cors({
      origin: config.clientOrigin,
    }),
  );
  app.use(express.json());
  app.use(attachRequestContext);
  app.use(morgan(config.nodeEnv === "test" ? "tiny" : "dev"));
  app.use("/api", createGameRouter({ gameController }));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return { app, gameService, gameRepository, config };
}
