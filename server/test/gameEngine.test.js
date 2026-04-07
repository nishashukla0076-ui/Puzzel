import test from "node:test";
import assert from "node:assert/strict";
import {
  computeNearestTreasureDistance,
  generateTreasurePositions,
  validateRevealPositions,
} from "../src/domain/gameEngine.js";

test("generateTreasurePositions returns unique indexes", () => {
  const values = [0.0, 0.24, 0.48];
  let pointer = 0;
  const positions = generateTreasurePositions(() => {
    const value = values[pointer];
    pointer += 1;
    return value;
  });

  assert.equal(new Set(positions).size, 3);
});

test("computeNearestTreasureDistance uses manhattan distance", () => {
  const distance = computeNearestTreasureDistance(0, [6, 24, 20]);
  assert.equal(distance, 2);
});

test("validateRevealPositions rejects duplicate positions", () => {
  const error = validateRevealPositions([1, 1], {});
  assert.match(error, /duplicate/i);
});
