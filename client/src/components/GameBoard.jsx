function CellLabel({ cell, isSelected }) {
  if (cell?.isTreasure) {
    return "T";
  }

  if (cell) {
    return cell.proximity;
  }

  if (isSelected) {
    return "?";
  }

  return "";
}

export default function GameBoard({
  boardSize,
  revealedCells,
  selectedCells,
  onToggle,
}) {
  const cells = Array.from({ length: boardSize * boardSize }, (_, index) => {
    const cell = revealedCells[index];
    const isSelected = selectedCells.includes(index);
    const classNames = ["board-cell"];

    if (cell?.isTreasure) {
      classNames.push("treasure");
    } else if (cell) {
      classNames.push("hint");
    } else if (isSelected) {
      classNames.push("selected");
    }

    return (
      <button
        key={index}
        className={classNames.join(" ")}
        disabled={Boolean(cell)}
        type="button"
        onClick={() => onToggle(index)}
      >
        <span>{CellLabel({ cell, isSelected })}</span>
      </button>
    );
  });

  return (
    <section className="card board-card">
      <div className="board-grid" style={{ gridTemplateColumns: `repeat(${boardSize}, 1fr)` }}>
        {cells}
      </div>
    </section>
  );
}
