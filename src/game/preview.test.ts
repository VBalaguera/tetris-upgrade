import { describe, expect, it } from "vitest";
import { PIECE_TYPES } from "./pieces";
import { getPreview, PREVIEW_SIZE } from "./preview";

describe("preview", () => {
  it("is empty and centered without a piece", () => {
    const { board, shiftRow, shiftCol } = getPreview(null);
    expect(board.flat().every((cell) => cell === null)).toBe(true);
    expect([shiftRow, shiftCol]).toEqual([0, 0]);
  });

  it.each(PIECE_TYPES)("centers %s", (type) => {
    const { board, shiftRow, shiftCol } = getPreview(type);
    const cells = board.flatMap((row, y) =>
      row.flatMap((cell, x) => (cell ? [[y + shiftRow, x + shiftCol]] : [])),
    );
    expect(cells).toHaveLength(4);
    [0, 1].forEach((axis) => {
      const positions = cells.map((cell) => cell[axis]);
      expect(Math.min(...positions) + Math.max(...positions)).toBe(
        PREVIEW_SIZE - 1,
      );
    });
  });
});
