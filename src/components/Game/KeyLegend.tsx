const KEYS = {
  A: "Left",
  D: "Right",
  S: "Down",
  W: "Rotate",
  E: "Hold",
  Space: "Drop",
  P: "Start / Pause",
  R: "Restart",
  ...(import.meta.env.DEV_TOOLS && { Q: "Style" }),
};

const KeyLegend = () => (
  <dl className="legend">
    {Object.entries(KEYS).map(([key, action]) => (
      <div key={key} className="legend__key">
        <dt>{key}</dt>
        <dd>{action}</dd>
      </div>
    ))}
  </dl>
);

export default KeyLegend;
