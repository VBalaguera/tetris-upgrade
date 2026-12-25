type GameHeaderProps = {
  score: number;
  isOver: boolean;
};

const GameHeader = ({ score, isOver }: GameHeaderProps) => (
  <div>
    <h1>Now, play</h1>
    <h3>
      Score:
      <span className="score">{isOver ? "end" : score}</span>.
    </h3>
    <h5>
      This is an unfinished build. Basic controls are linked to specific
      keystroks on desktop. Touch controls are also available on mobile.
    </h5>
  </div>
);

export default GameHeader;
