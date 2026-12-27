import {
  getJoins,
  OPPOSITE_SIDES,
  SIDE_OFFSETS,
  type Offset,
  type PieceType,
  type Side,
} from "./pieces";

export const COLUMNS = 10;
export const ROWS = 20;

export type Block = {
  type: PieceType;
  joins: readonly Side[];
  isActive?: boolean;
};

export type Cell = Block | null;
export type Board = readonly (readonly Cell[])[];

const createRow = (): Cell[] => Array<Cell>(COLUMNS).fill(null);

export const createBoard = (): Board => Array.from({ length: ROWS }, createRow);

const cutJoins = (cell: Cell, cut: readonly Side[]): Cell =>
  cell && { ...cell, joins: cell.joins.filter((side) => !cut.includes(side)) };

const cutCoveredJoins = (board: Cell[][], covered: readonly Offset[]) =>
  covered.forEach(([row, col]) =>
    board[row][col]?.joins.forEach((side) => {
      const [down, right] = SIDE_OFFSETS[side];
      const linked = board[row + down];
      linked[col + right] = cutJoins(linked[col + right], [
        OPPOSITE_SIDES[side],
      ]);
    }),
  );

export const placeBlocks = (
  board: Board,
  type: PieceType,
  cells: readonly Offset[],
  isActive = false,
): Board => {
  const merged = board.map((row) => [...row]);
  cutCoveredJoins(merged, cells);
  cells.forEach((cell) => {
    const [row, col] = cell;
    const block: Block = { type, joins: getJoins(cells, cell) };
    merged[row][col] = isActive ? { ...block, isActive } : block;
  });
  return merged;
};

const isFull = (row: readonly Cell[] | undefined): boolean =>
  row !== undefined && row.every((cell) => cell !== null);

export const clearRows = (board: Board): { board: Board; cleared: number } => {
  const remaining = board.flatMap((row, index) => {
    if (isFull(row)) return [];
    const cut: Side[] = [];
    if (isFull(board[index - 1])) cut.push("n");
    if (isFull(board[index + 1])) cut.push("s");
    return [cut.length > 0 ? row.map((cell) => cutJoins(cell, cut)) : row];
  });
  const cleared = ROWS - remaining.length;
  return {
    board: [...Array.from({ length: cleared }, createRow), ...remaining],
    cleared,
  };
};
