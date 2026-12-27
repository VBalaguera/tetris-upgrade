type GameHeaderProps = {
  score: number;
  level: number;
  rows: number;
};

const GameHeader = ({ score, level, rows }: GameHeaderProps) => (
  <header className="game-header">
    <h1>Now, play</h1>
    <p className="stats">
      {Object.entries({ Score: score, Level: level, Rows: rows }).map(
        ([label, value]) => (
          <span key={label}>
            {label}: <b>{value}</b>
          </span>
        ),
      )}
    </p>
  </header>
);

export default GameHeader;
