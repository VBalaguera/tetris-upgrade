import { PIECE_COLORS } from "../../game/pieces";
import type { Board } from "../../game/engine";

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
          style={cell ? { backgroundColor: PIECE_COLORS[cell] } : undefined}
        />
      )),
    )}
  </div>
);

export default CellGrid;
