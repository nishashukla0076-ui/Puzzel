import {
  BOARD_SIZE,
  GAME_STATUS,
  MAX_REVEALS_PER_TURN,
  TREASURE_COUNT,
} from "./gameConstants.js";

function toCoordinates(index) {
  return {
    row: Math.floor(index / BOARD_SIZE),
    column: index % BOARD_SIZE,
  };
}

export function generateTreasurePositions(random = Math.random) {
  const positions = new Set();

  while (positions.size < TREASURE_COUNT) {
    positions.add(Math.floor(random() * BOARD_SIZE * BOARD_SIZE));
  }

  return [...positions];
}

export function computeNearestTreasureDistance(index, treasurePositions) {
  const cell = toCoordinates(index);

  return treasurePositions.reduce((minimumDistance, treasureIndex) => {
    const treasure = toCoordinates(treasureIndex);
    const distance =
      Math.abs(cell.row - treasure.row) + Math.abs(cell.column - treasure.column);

    return Math.min(minimumDistance, distance);
  }, Number.POSITIVE_INFINITY);
}

export function validateRevealPositions(positions, revealedCells) {
  if (!Array.isArray(positions) || positions.length === 0) {
    return "Pick at least one position.";
  }

  const uniquePositions = [...new Set(positions)];

  if (uniquePositions.length !== positions.length) {
    return "Duplicate positions are not allowed in a single turn.";
  }

  if (uniquePositions.length > MAX_REVEALS_PER_TURN) {
    return `You can reveal up to ${MAX_REVEALS_PER_TURN} positions per turn.`;
  }

  for (const position of uniquePositions) {
    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position >= BOARD_SIZE * BOARD_SIZE
    ) {
      return "Selected position is outside the board.";
    }

    if (revealedCells[position]) {
      return "Selected position was already revealed.";
    }
  }

  return null;
}

export function applyRevealTurn(session, positions) {
  const validationError = validateRevealPositions(positions, session.revealedCells);

  if (validationError) {
    return { error: validationError };
  }

  session.turns += 1;

  positions.forEach((position) => {
    const isTreasure = session.treasurePositions.includes(position);

    session.revealedCells[position] = {
      index: position,
      isTreasure,
      proximity: isTreasure
        ? 0
        : computeNearestTreasureDistance(position, session.treasurePositions),
    };

    if (isTreasure && !session.foundTreasurePositions.includes(position)) {
      session.foundTreasurePositions.push(position);
    }
  });

  if (session.foundTreasurePositions.length === TREASURE_COUNT) {
    session.status = GAME_STATUS.FINISHED;
    session.completedAt = new Date().toISOString();
  }

  return { session };
}
