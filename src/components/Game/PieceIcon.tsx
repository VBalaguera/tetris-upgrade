import { FLAT_ROTATION, ROTATIONS, type PieceType } from "../../game/pieces";

type PieceIconProps = {
  type: PieceType;
};

const PieceIcon = ({ type }: PieceIconProps) => {
  const shape = ROTATIONS[type][FLAT_ROTATION[type]];
  const top = Math.min(...shape.map(([row]) => row));
  const left = Math.min(...shape.map(([, col]) => col));
  return (
    <span className="dev-icon">
      {shape.map(([row, col]) => (
        <span
          key={`${row}-${col}`}
          style={{ gridArea: `${row - top + 1} / ${col - left + 1}` }}
        />
      ))}
    </span>
  );
};

export default PieceIcon;
