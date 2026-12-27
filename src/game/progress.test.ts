import { describe, expect, it } from "vitest";
import { getInterval, getLevel } from "./levels";
import { getPoints } from "./scoring";
import { getSkin, getSkinStep, SKINS } from "./skins";

describe("levels", () => {
  it.each([
    [0, 1],
    [9, 1],
    [10, 2],
    [99, 10],
    [330, 34],
  ])("%i rows reach level %i", (rows, level) => {
    expect(getLevel(rows)).toBe(level);
  });

  it.each([
    ["easy", 1, 1000],
    ["easy", 10, 630],
    ["easy", 34, 184],
    ["normal", 22, 272],
    ["extreme", 1, 100],
    ["extreme", 34, 50],
  ] as const)("%s at level %i falls every %i ms", (difficulty, level, ms) => {
    expect(getInterval(difficulty, level)).toBe(ms);
  });
});

describe("points", () => {
  it.each([
    [0, 5, 18, "extreme", 0],
    [1, 1, 0, "easy", 40],
    [2, 1, 0, "easy", 100],
    [3, 1, 0, "easy", 300],
    [4, 1, 0, "easy", 1200],
    [2, 3, 10, "easy", 450],
    [2, 3, 10, "hard", 2700],
    [2, 1, 1, "hardest", 788],
  ] as const)(
    "%i rows at level %i dropped %i on %s give %i",
    (cleared, level, dropped, difficulty, points) => {
      expect(getPoints({ cleared, level, dropped, difficulty })).toBe(points);
    },
  );
});

describe("skins", () => {
  it("change every three levels and start again", () => {
    const skins = ["a", "b"] as const;
    const sequence = Array.from({ length: 8 }, (_, i) => getSkin(i + 1, skins));
    expect(sequence.join("")).toBe("aaabbbaa");
  });

  it("follow the historical order and return to the first at level 37", () => {
    const sequence = SKINS.map((_, index) => getSkin(index * 3 + 1, SKINS));
    expect(sequence).toEqual(SKINS);
    expect(SKINS).toHaveLength(12);
    expect(getSkin(36, SKINS)).toBe("tetris99");
    expect(getSkin(37, SKINS)).toBe("elektronika");
  });

  it("count the levels inside each skin", () => {
    expect([13, 14, 15, 16].map(getSkinStep)).toEqual([0, 1, 2, 0]);
  });
});
