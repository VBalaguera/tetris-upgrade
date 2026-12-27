import type { CSSProperties } from "react";
import type { PieceType } from "../../game/pieces";
import { getPreview } from "../../game/preview";
import CellGrid from "./CellGrid";

type PiecePanelProps = {
  label: string;
  type: PieceType | null;
  isDimmed?: boolean;
};

const PiecePanel = ({ label, type, isDimmed = false }: PiecePanelProps) => {
  const { board, shiftRow, shiftCol } = getPreview(type);
  const centering = {
    "--shift-row": shiftRow,
    "--shift-col": shiftCol,
  } as CSSProperties;

  return (
    <div className={isDimmed ? "panel panel--dimmed" : "panel"}>
      <h2>{label}</h2>
      <div className="panel__frame" style={centering}>
        <CellGrid className="mini-grid" board={board} />
      </div>
    </div>
  );
};

export default PiecePanel;
