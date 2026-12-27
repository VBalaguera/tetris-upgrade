import { PIECE_TYPES, type PieceType } from "../../game/pieces";
import PieceIcon from "./PieceIcon";

type PiecePickerProps = {
  selected: PieceType | null;
  select: (piece: PieceType | null) => void;
};

const PiecePicker = ({ selected, select }: PiecePickerProps) => (
  <>
    <p className="dev__title">Next piece</p>
    <div className="dev__pieces">
      <button
        type="button"
        aria-pressed={selected === null}
        onClick={() => select(null)}
      >
        Rand
      </button>
      {PIECE_TYPES.map((type) => (
        <button
          key={type}
          type="button"
          aria-label={type}
          aria-pressed={selected === type}
          onClick={() => select(type)}
        >
          <PieceIcon type={type} />
        </button>
      ))}
    </div>
  </>
);

export default PiecePicker;
