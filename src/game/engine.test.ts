import { describe, expect, it } from "vitest";
import { COLUMNS, ROWS, type Cell } from "./board";
import { DIFFICULTY_NAMES } from "./difficulties";
import {
  createGame,
  getPieceCells,
  getVisibleBoard,
  hardDrop,
  holdPiece,
  moveDown,
  moveSideways,
  rotate,
  selectDifficulty,
  type GameState,
} from "./engine";
import {
  PIECE_TYPES,
  ROTATIONS,
  type Offset,
  type PieceType,
  type Shape,
} from "./pieces";
import { getPoints } from "./scoring";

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
    board[row][col] = { type: "T", joins: [] };
  });
  return { ...state, board };
};

const rowExcept = (row: number, gaps: number[]): [number, number][] =>
  Array.from({ length: COLUMNS }, (_, col): [number, number] => [
    row,
    col,
  ]).filter(([, col]) => !gaps.includes(col));

const fall = (state: GameState): GameState => moveDown(state, "O");

const PIVOTS: Record<Exclude<PieceType, "O">, Offset> = {
  I: [1, 1],
  J: [1, 1],
  L: [1, 2],
  S: [1, 1],
  T: [1, 1],
  Z: [1, 1],
};

const turnAround = (shape: Shape, [row, col]: Offset, side: 1 | -1): string[] =>
  shape
    .map(([r, c]) => String([row + side * (c - col), col - side * (r - row)]))
    .sort();

const columnsOf = ({ piece }: GameState): number[] => [
  ...new Set(getPieceCells(piece!).map(([, col]) => col)),
].sort((a, b) => a - b);

describe("pieces", () => {
  it.each(PIECE_TYPES)("%s has four distinct cells per rotation", (type) => {
    ROTATIONS[type].forEach((shape) => {
      expect(new Set(shape.map(String)).size).toBe(4);
    });
  });

  it.each(Object.entries(PIVOTS))(
    "%s turns around the same cell in every rotation",
    (type, pivot) => {
      const shapes = ROTATIONS[type as PieceType];
      const side = shapes.length === 4 ? 1 : -1;
      shapes.slice(1).forEach((shape, index) => {
        expect(shape.map(String).sort()).toEqual(
          turnAround(shapes[index], pivot, side),
        );
      });
    },
  );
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

  it.each(PIECE_TYPES)("%s returns to its place after a full turn", (type) => {
    ([-1, 1] as const).forEach((delta) => {
      ROTATIONS[type].forEach((_, turns) => {
        const turned = repeat(fall(start(type)), turns, rotate);
        const pushed = repeat(turned, COLUMNS, (s) => moveSideways(s, delta));
        const complete = repeat(pushed, ROTATIONS[type].length, rotate);
        expect(complete.piece).toEqual(pushed.piece);
      });
    });
  });

  it.each([
    ["J", -1, [0, 1], [0, 1, 2]],
    ["L", 1, [8, 9], [7, 8, 9]],
  ] as const)(
    "keeps %s touching the wall while it turns",
    (type, delta, upright, flat) => {
      const pushed = repeat(start(type), COLUMNS, (s) =>
        moveSideways(s, delta),
      );
      const turns = [0, 1, 2, 3, 4].map((times) =>
        columnsOf(repeat(pushed, times, rotate)),
      );
      expect(turns).toEqual([upright, flat, upright, flat, upright]);
    },
  );

  it("turns from the current column after moving away from the wall", () => {
    const pushed = repeat(start("L"), COLUMNS, (s) => moveSideways(s, 1));
    const moved = moveSideways(rotate(pushed), -1);
    expect(columnsOf(moved)).toEqual([6, 7, 8]);
    expect(columnsOf(rotate(moved))).toEqual([7, 8]);
  });

  it("stays off the wall when its cells there are occupied", () => {
    const pushed = repeat(start("L"), COLUMNS, (s) => moveSideways(s, 1));
    const blocked = withCells(repeat(pushed, 3, rotate), [[0, 9]]);
    const turned = rotate(blocked);
    expect(turned.piece!.rotation).toBe(0);
    expect(columnsOf(turned)).toEqual([7, 8]);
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
    expect(locked.board[0][3]?.type).toBe("O");
    expect(locked.board[1][3]?.type).toBe("O");
    expect(locked.board[2][3]?.type).toBe("T");
  });
});

describe("next piece", () => {
  it("enters with its initial rotation", () => {
    const state = repeat(rotate(start("T", "I")), 17, fall);
    expect(state.piece).toMatchObject({ type: "I", rotation: 0, row: 0, col: 4 });
    expect(state.next).toBe("O");
  });
});

describe("rows and score", () => {
  it.each(DIFFICULTY_NAMES)("scores two rows at once on %s", (difficulty) => {
    const base = selectDifficulty(createGame(), difficulty, "O", "O");
    const ready = withCells(base, [
      ...rowExcept(18, [4, 5]),
      ...rowExcept(19, [4, 5]),
    ]);
    const cleared = repeat(ready, 18, fall);
    expect(cleared.score).toBe(
      getPoints({ cleared: 2, level: 1, dropped: 0, difficulty }),
    );
    expect(cleared.rows).toBe(2);
    expect(cleared.board.flat().every((cell) => cell === null)).toBe(true);
    expect(getVisibleBoard(cleared).flat().filter(Boolean)).toHaveLength(4);
  });

  it("moves the remaining cells down", () => {
    const ready = withCells(start("O"), [
      [17, 0],
      ...rowExcept(19, [4, 5]),
    ]);
    const cleared = repeat(ready, 18, fall);
    expect(cleared.board[18][0]?.type).toBe("T");
    expect(cleared.board[19][4]?.type).toBe("O");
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

describe("hard drop", () => {
  it("locks the piece at the bottom and brings the next one", () => {
    const dropped = hardDrop(start("O", "T"), "I");
    expect(dropped.board[ROWS - 1][4]?.type).toBe("O");
    expect(dropped.board[ROWS - 2][5]?.type).toBe("O");
    expect(dropped.board.flat().filter(Boolean)).toHaveLength(4);
    expect(dropped.piece).toMatchObject({ type: "T", rotation: 0, row: 0, col: 4 });
    expect(dropped.next).toBe("I");
  });

  it("does not change the score without cleared rows", () => {
    expect(hardDrop(start("O"), "I").score).toBe(0);
  });

  it("rewards the height only on cleared rows", () => {
    const ready = withCells(start("O"), rowExcept(19, [4, 5]));
    expect(hardDrop(ready, "I").score).toBe(76);
    const lowered = repeat(ready, 10, fall);
    expect(hardDrop(lowered, "I").score).toBe(56);
    expect(repeat(ready, 18, fall).score).toBe(40);
  });

  it("scores with the level held before clearing the row", () => {
    const ready = withCells(start("O"), rowExcept(19, [4, 5]));
    const almost = { ...ready, rows: 19 };
    const cleared = repeat(almost, 18, fall);
    expect(cleared.rows).toBe(20);
    expect(cleared.score).toBe(80);
  });

  it("is ignored unless the game is running", () => {
    const idle = createGame();
    const paused = selectDifficulty(start("T"), "easy", "I", "I");
    expect(hardDrop(idle, "O")).toBe(idle);
    expect(hardDrop(paused, "O")).toBe(paused);
  });
});

describe("hold", () => {
  it("stores the first piece and brings the next one", () => {
    const held = holdPiece(repeat(rotate(start("T", "L")), 5, fall), "S");
    expect(held).toMatchObject({
      held: "T",
      next: "S",
      canHold: false,
      piece: { type: "L", rotation: 0, row: 0, col: 4 },
    });
  });

  it("works once until a piece is locked", () => {
    const held = holdPiece(start("T", "L"), "S");
    expect(holdPiece(held, "I")).toBe(held);
    expect(hardDrop(held, "I").canHold).toBe(true);
  });

  it("swaps with the stored piece and keeps the next one", () => {
    const locked = hardDrop(holdPiece(start("T", "L"), "S"), "I");
    const swapped = holdPiece(rotate(locked), "O");
    expect(swapped).toMatchObject({
      held: "S",
      next: "I",
      canHold: false,
      piece: { type: "T", rotation: 0, row: 0, col: 4 },
    });
    expect(swapped.board).toBe(locked.board);
  });

  it("ends the game when the incoming piece does not fit", () => {
    const blocked = withCells(start("O", "I"), [[2, 5]]);
    expect(holdPiece(blocked, "S").status).toBe("over");
  });

  it("is ignored unless the game is running", () => {
    const idle = createGame();
    const paused = selectDifficulty(start("T"), "easy", "I", "I");
    expect(holdPiece(idle, "O")).toBe(idle);
    expect(holdPiece(paused, "O")).toBe(paused);
  });

  it("starts empty in a new game", () => {
    const over = { ...holdPiece(start("T"), "S"), status: "over" as const };
    expect(selectDifficulty(over, "easy", "O", "I")).toMatchObject({
      held: null,
      canHold: true,
      rows: 0,
    });
  });
});

describe("spawn count", () => {
  it("changes only when a new piece enters", () => {
    const state = start("T");
    expect(fall(state).spawns).toBe(state.spawns);
    expect(moveSideways(state, 1).spawns).toBe(state.spawns);
    expect(hardDrop(state, "I").spawns).toBe(state.spawns + 1);
    expect(holdPiece(state, "I").spawns).toBe(state.spawns + 1);
  });
});

describe("joins", () => {
  const joinsAt = (state: GameState, row: number, col: number) =>
    state.board[row][col]?.joins;

  it("keep the outline of a locked piece", () => {
    const dropped = hardDrop(start("O"), "O");
    expect(joinsAt(dropped, ROWS - 2, 4)).toEqual(["e", "s"]);
    expect(joinsAt(dropped, ROWS - 1, 5)).toEqual(["n", "w"]);
  });

  it("do not link two pieces of the same type", () => {
    const stacked = hardDrop(hardDrop(start("O"), "O"), "O");
    expect(joinsAt(stacked, ROWS - 3, 4)).toEqual(["n", "e"]);
    expect(joinsAt(stacked, ROWS - 2, 4)).toEqual(["e", "s"]);
  });

  it("close the cut side when the row below is completed", () => {
    const state = withCells(start("O"), rowExcept(ROWS - 1, [4, 5]));
    const cleared = hardDrop(state, "O");
    expect(cleared.rows).toBe(1);
    expect(joinsAt(cleared, ROWS - 1, 4)).toEqual(["e"]);
    expect(joinsAt(cleared, ROWS - 1, 5)).toEqual(["w"]);
  });

  it("close the cut side when the row above is completed", () => {
    const state = withCells(start("O"), rowExcept(ROWS - 2, [4, 5]));
    const cleared = hardDrop(state, "O");
    expect(cleared.rows).toBe(1);
    expect(joinsAt(cleared, ROWS - 1, 4)).toEqual(["e"]);
  });

  it("close the side of a locked piece covered at the end of the game", () => {
    const locked = hardDrop(rotate(start("I", "O")), "O");
    const board = createGame().board.map((row): Cell[] => [...row]);
    board[1][5] = { type: "I", joins: ["s"] };
    board[2][5] = { type: "I", joins: ["n", "s"] };
    board[3][5] = { type: "I", joins: ["n"] };
    const visible = getVisibleBoard({ ...locked, board });
    expect(visible[2][5]?.joins).toEqual(["s"]);
    expect(visible[3][5]?.joins).toEqual(["n"]);
    expect(board[2][5]?.joins).toEqual(["n", "s"]);
  });

  it("mark only the falling piece as active", () => {
    const visible = getVisibleBoard(hardDrop(start("O", "T"), "O"));
    const active = visible.flat().filter((cell) => cell?.isActive);
    expect(active.map((cell) => cell?.type)).toEqual(["T", "T", "T", "T"]);
  });
});
