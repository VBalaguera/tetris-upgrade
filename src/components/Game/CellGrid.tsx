import type { Board } from "../../game/board";

type CellGridProps = {
  className: string;
  board: Board;
};

const CellGrid = ({ className, board }: CellGridProps) => (
  <div className={className}>
    {board.flatMap((cells, row) =>
      cells.map((cell, col) => (
        <div
          key={`${row}-${col}`}
          data-piece={cell?.type}
          data-joins={cell?.joins.join(" ")}
          data-active={cell?.isActive}
        />
      )),
    )}
  </div>
);

export default CellGrid;
