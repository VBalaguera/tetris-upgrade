export const LEVELS_PER_SKIN = 3;

export const SKIN_DETAILS = {
  elektronika: { label: "Elektronika 60", year: 1984 },
  ibm: { label: "IBM PC", year: 1988 },
  atari: { label: "Atari", year: 1988 },
  gameboy: { label: "Game Boy", year: 1989 },
  nes: { label: "NES", year: 1989 },
  grandmaster: { label: "The Grand Master", year: 1998 },
  dx: { label: "Tetris DX", year: 1998 },
  newtetris: { label: "The New Tetris", year: 1999 },
  ds: { label: "Tetris DS", year: 2006 },
  puyo: { label: "Puyo Puyo Tetris", year: 2014 },
  effect: { label: "Tetris Effect", year: 2018 },
  tetris99: { label: "Tetris 99", year: 2019 },
};

export type Skin = keyof typeof SKIN_DETAILS;

export const SKINS = Object.keys(SKIN_DETAILS) as Skin[];

export const getSkin = <Name extends string>(
  level: number,
  skins: readonly Name[],
): Name => skins[Math.floor((level - 1) / LEVELS_PER_SKIN) % skins.length];

export const getSkinStep = (level: number): number =>
  (level - 1) % LEVELS_PER_SKIN;

export const stepSkin = <Name extends string>(
  current: Name,
  step: -1 | 1,
  skins: readonly Name[],
): Name =>
  skins[(skins.indexOf(current) + step + skins.length) % skins.length];
