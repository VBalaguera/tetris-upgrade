import type { Board } from "../../game/engine";

type CellGridProps = {
  className: string;
  board: Board;
};

const CellGrid = ({ className, board }: CellGridProps) => (
  <div className={className}>
    {board.flatMap((cells, row) =>
      cells.map((cell, col) => (
        <div key={`${row}-${col}`} data-piece={cell ?? undefined} />
      )),
    )}
  </div>
);

export default CellGrid;
