import { ROTATIONS, type PieceType } from "../../game/pieces";
import CellGrid from "./CellGrid";

const PANEL_SIZE = 4;

type PiecePanelProps = {
  label: string;
  type: PieceType | null;
  isDimmed?: boolean;
};

const PiecePanel = ({ label, type, isDimmed = false }: PiecePanelProps) => {
  const shape = type ? ROTATIONS[type][0] : [];
  const board = Array.from({ length: PANEL_SIZE }, (_, row) =>
    Array.from({ length: PANEL_SIZE }, (_, col) =>
      shape.some(([r, c]) => r === row && c === col) ? type : null,
    ),
  );
  return (
    <div className={isDimmed ? "panel panel--dimmed" : "panel"}>
      <h4>{label}</h4>
      <CellGrid className="mini-grid" board={board} />
    </div>
  );
};

export default PiecePanel;
