import { describe, expect, it } from "vitest";
import { DIFFICULTIES, DIFFICULTY_NAMES } from "./difficulties";
import {
  COLUMNS,
  ROWS,
  createGame,
  getPieceCells,
  getVisibleBoard,
  moveDown,
  moveSideways,
  rotate,
  selectDifficulty,
  type Cell,
  type GameState,
} from "./engine";
import { PIECE_TYPES, ROTATIONS, type PieceType } from "./pieces";

const start = (first: PieceType, next: PieceType = "O"): GameState =>
  selectDifficulty(createGame(), "easy", first, next);

const repeat = (
  state: GameState,
  times: number,
  step: (current: GameState) => GameState,
): GameState =>
  Array.from({ length: times }).reduce<GameState>(
    (current) => step(current),
    state,
  );

const withCells = (
  state: GameState,
  cells: readonly (readonly [number, number])[],
): GameState => {
  const board = state.board.map((row): Cell[] => [...row]);
  cells.forEach(([row, col]) => {
    board[row][col] = "T";
  });
  return { ...state, board };
};

const rowExcept = (row: number, gaps: number[]): [number, number][] =>
  Array.from({ length: COLUMNS }, (_, col): [number, number] => [
    row,
    col,
  ]).filter(([, col]) => !gaps.includes(col));

const fall = (state: GameState): GameState => moveDown(state, "O");

describe("pieces", () => {
  it.each(PIECE_TYPES)("%s has four distinct cells per rotation", (type) => {
    ROTATIONS[type].forEach((shape) => {
      expect(new Set(shape.map(String)).size).toBe(4);
    });
  });
});

describe("start and pause", () => {
  it("ignores the controls before starting", () => {
    const state = createGame();
    expect(fall(state)).toBe(state);
    expect(rotate(state)).toBe(state);
    expect(moveSideways(state, 1)).toBe(state);
  });

  it("ignores the controls while paused", () => {
    const paused = selectDifficulty(start("T"), "easy", "I", "I");
    expect(paused.status).toBe("paused");
    expect(fall(paused)).toBe(paused);
    expect(rotate(paused)).toBe(paused);
    expect(moveSideways(paused, -1)).toBe(paused);
  });

  it("resumes with the same pieces and the selected difficulty", () => {
    const playing = start("T", "L");
    const paused = selectDifficulty(playing, "easy", "I", "I");
    const resumed = selectDifficulty(paused, "hard", "I", "I");
    expect(resumed).toEqual({ ...playing, difficulty: "hard" });
  });
});

describe("movement", () => {
  it.each(PIECE_TYPES)("%s stays inside the walls", (type) => {
    ([-1, 1] as const).forEach((delta) => {
      ROTATIONS[type].forEach((_, turns) => {
        const turned = repeat(fall(start(type)), turns, rotate);
        const pushed = repeat(turned, COLUMNS, (s) => moveSideways(s, delta));
        const rotated = rotate(pushed);
        [pushed, rotated].forEach(({ piece }) => {
          const cols = getPieceCells(piece!).map(([, col]) => col);
          expect(Math.min(...cols)).toBeGreaterThanOrEqual(0);
          expect(Math.max(...cols)).toBeLessThan(COLUMNS);
        });
        expect(rotated.piece!.rotation).toBe(
          (turns + 1) % ROTATIONS[type].length,
        );
      });
    });
  });

  it("does not rotate into occupied cells", () => {
    const state = withCells(start("I"), [[1, 4]]);
    expect(rotate(state)).toBe(state);
  });

  it("does not rotate an I piece through the floor", () => {
    const flat = repeat(rotate(start("I")), 17, fall);
    expect(getPieceCells(flat.piece!).every(([row]) => row === 18)).toBe(true);
    expect(rotate(flat)).toBe(flat);
    expect(fall(flat).board[ROWS - 1].filter(Boolean)).toHaveLength(4);
  });

  it("locks a piece that was moved on top of another", () => {
    const state = withCells(start("O"), [[2, 3]]);
    const moved = moveSideways(state, -1);
    const locked = fall(moved);
    expect(locked.board[0][3]).toBe("O");
    expect(locked.board[1][3]).toBe("O");
    expect(locked.board[2][3]).toBe("T");
  });
});

describe("next piece", () => {
  it("enters with its initial rotation", () => {
    const state = repeat(rotate(start("T", "I")), 17, fall);
    expect(state.piece).toEqual({ type: "I", rotation: 0, row: 0, col: 4 });
    expect(state.next).toBe("O");
  });
});

describe("rows and score", () => {
  it.each(DIFFICULTY_NAMES)("scores each cleared row on %s", (difficulty) => {
    const base = selectDifficulty(createGame(), difficulty, "O", "O");
    const ready = withCells(base, [
      ...rowExcept(18, [4, 5]),
      ...rowExcept(19, [4, 5]),
    ]);
    const cleared = repeat(ready, 18, fall);
    expect(cleared.score).toBe(2 * DIFFICULTIES[difficulty].pointsPerRow);
    expect(cleared.board.flat().every((cell) => cell === null)).toBe(true);
    expect(getVisibleBoard(cleared).flat().filter(Boolean)).toHaveLength(4);
  });

  it("moves the remaining cells down", () => {
    const ready = withCells(start("O"), [
      [17, 0],
      ...rowExcept(19, [4, 5]),
    ]);
    const cleared = repeat(ready, 18, fall);
    expect(cleared.board[18][0]).toBe("T");
    expect(cleared.board[19][4]).toBe("O");
    expect(cleared.board.flat().filter(Boolean)).toHaveLength(3);
  });
});

describe("game over", () => {
  it("stops when the new piece does not fit and allows a new game", () => {
    const over = repeat(start("O"), 500, fall);
    expect(over.status).toBe("over");
    expect(fall(over)).toBe(over);
    const restarted = selectDifficulty(over, "normal", "T", "L");
    expect(restarted).toMatchObject({
      status: "playing",
      score: 0,
      difficulty: "normal",
      next: "L",
    });
    expect(restarted.board.flat().every((cell) => cell === null)).toBe(true);
  });
});
