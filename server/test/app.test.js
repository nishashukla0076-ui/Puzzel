import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

function buildTestApp() {
  const { app, gameService } = createApp({
    config: {
      port: 4000,
      clientOrigin: "http://localhost:5173",
      nodeEnv: "test",
    },
  });

  gameService.reset();
  return { app };
}

test("creates a new game session with response envelope", async () => {
  const { app } = buildTestApp();

  const response = await request(app)
    .post("/api/games")
    .send({ playerName: "Ava" })
    .expect(201);

  assert.equal(response.body.data.playerName, "Ava");
  assert.equal(response.body.data.boardSize, 5);
  assert.equal(response.body.data.status, "active");
});

test("returns validation details for invalid create payloads", async () => {
  const { app } = buildTestApp();

  const response = await request(app)
    .post("/api/games")
    .send({ playerName: "" })
    .expect(400);

  assert.equal(response.body.error.details.field, "playerName");
});

test("supports create, resume, reveal, and leaderboard flow", async () => {
  const { app } = buildTestApp();
  const createResponse = await request(app)
    .post("/api/games")
    .send({ playerName: "Nia" })
    .expect(201);

  const gameId = createResponse.body.data.id;
  let state = await request(app).get(`/api/games/${gameId}`).expect(200);

  for (let start = 0; start < 25; start += 3) {
    const positions = [];

    for (let index = start; index < Math.min(start + 3, 25); index += 1) {
      if (!state.body.data.revealedCells[index]) {
        positions.push(index);
      }
    }

    if (positions.length === 0) {
      continue;
    }

    state = await request(app)
      .post(`/api/games/${gameId}/reveal`)
      .send({ positions })
      .expect(200);

    if (state.body.data.status === "finished") {
      break;
    }
  }

  assert.equal(state.body.data.status, "finished");

  const leaderboardResponse = await request(app)
    .get("/api/leaderboard")
    .expect(200);

  assert.equal(leaderboardResponse.body.data.entries.length, 1);
  assert.equal(leaderboardResponse.body.data.entries[0].playerName, "Nia");
});
