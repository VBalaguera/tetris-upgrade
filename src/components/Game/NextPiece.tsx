import { ROTATIONS, type PieceType } from "../../game/pieces";
import CellGrid from "./CellGrid";

const PREVIEW_SIZE = 4;

type NextPieceProps = {
  type: PieceType | null;
};

const NextPiece = ({ type }: NextPieceProps) => {
  const shape = type ? ROTATIONS[type][0] : [];
  const board = Array.from({ length: PREVIEW_SIZE }, (_, row) =>
    Array.from({ length: PREVIEW_SIZE }, (_, col) =>
      shape.some(([r, c]) => r === row && c === col) ? type : null,
    ),
  );
  return <CellGrid className="mini-grid" board={board} />;
};

export default NextPiece;
