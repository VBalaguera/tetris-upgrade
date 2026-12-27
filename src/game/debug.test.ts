import { describe, expect, it } from "vitest";
import { createTetris, tetrisReducer, type TetrisAction } from "./debug";
import { createGame } from "./engine";
import { getLevel } from "./levels";
import { stepSkin } from "./skins";

const run = (...actions: TetrisAction[]) =>
  actions.reduce(tetrisReducer, createTetris(createGame()));

const START: TetrisAction = { type: "start", first: "T", next: "L" };
const DROP: TetrisAction = { type: "drop", following: "S" };

describe("start and difficulty", () => {
  it("starts, pauses and resumes with the chosen difficulty", () => {
    const chosen = run({ type: "nextDifficulty" }, { type: "nextDifficulty" });
    expect(chosen.game).toMatchObject({ status: "idle", difficulty: "hard" });
    const playing = tetrisReducer(chosen, START);
    expect(playing.game).toMatchObject({
      status: "playing",
      difficulty: "hard",
      next: "L",
    });
    const paused = tetrisReducer(playing, START);
    expect(paused.game.status).toBe("paused");
    expect(tetrisReducer(paused, START).game).toEqual(playing.game);
  });

  it("keeps the difficulty while playing and cycles back to the first", () => {
    const playing = run(START);
    expect(tetrisReducer(playing, { type: "nextDifficulty" }).game).toBe(
      playing.game,
    );
    const cycled = run(
      ...Array.from({ length: 5 }, () => ({ type: "nextDifficulty" }) as const),
    );
    expect(cycled.game.difficulty).toBe("easy");
  });

  it("keeps the chosen difficulty after a restart", () => {
    const restarted = run({ type: "nextDifficulty" }, START, DROP, {
      type: "restart",
    });
    expect(restarted.game).toEqual({ ...createGame(), difficulty: "normal" });
  });
});

describe("debug tools", () => {
  it("shows the chosen piece at once and repeats it until it is random", () => {
    const chosen = run(START, { type: "debugPiece", piece: "I" });
    expect(chosen.game).toMatchObject({ piece: { type: "T" }, next: "I" });
    const dropped = [DROP, DROP].reduce(tetrisReducer, chosen);
    expect(dropped.game).toMatchObject({ piece: { type: "I" }, next: "I" });
    const random = [
      { type: "debugPiece", piece: null } as const,
      DROP,
    ].reduce<typeof dropped>(tetrisReducer, dropped);
    expect(random.game).toMatchObject({ piece: { type: "I" }, next: "S" });
  });

  it("starts a new game with the chosen piece", () => {
    const { game } = run({ type: "debugPiece", piece: "Z" }, START);
    expect(game).toMatchObject({ piece: { type: "Z" }, next: "Z" });
  });

  it("changes the level only during a game and never below the first", () => {
    const up = { type: "debugLevel", step: 1 } as const;
    const down = { type: "debugLevel", step: -1 } as const;
    expect(run(up).game.rows).toBe(0);
    expect(getLevel(run(START, up, up).game.rows)).toBe(3);
    expect(getLevel(run(START, up, down, down).game.rows)).toBe(1);
  });

  it("returns to the skin of the level after a restart", () => {
    const changed = run({ type: "debugSkin", step: 1 });
    expect(changed.debug.skin).toBe("ibm");
    const restarted = tetrisReducer(changed, { type: "restart" });
    expect(restarted.debug.skin).toBeNull();
  });

  it("returns to the skin of the level in a new game after losing", () => {
    const changed = run(START, { type: "debugSkin", step: 1 });
    const lost = Array.from({ length: 20 }, () => DROP).reduce(
      tetrisReducer,
      changed,
    );
    expect(lost.game.status).toBe("over");
    expect(lost.debug.skin).toBe("ibm");
    expect(tetrisReducer(lost, START).debug.skin).toBeNull();
  });

  it("keeps the skin chosen before the first game", () => {
    const started = run({ type: "debugSkin", step: 1 }, START);
    expect(started.debug.skin).toBe("ibm");
  });

  it("steps through the skins in both directions", () => {
    const skins = ["a", "b", "c"];
    expect(stepSkin("c", 1, skins)).toBe("a");
    expect(stepSkin("a", -1, skins)).toBe("c");
  });

  it("switches gravity without touching the game", () => {
    const playing = run(START);
    const floating = tetrisReducer(playing, { type: "debugGravity" });
    expect(floating.debug.hasGravity).toBe(false);
    expect(floating.game).toBe(playing.game);
  });
});
