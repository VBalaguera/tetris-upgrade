export const LEVELS_PER_SKIN = 3;

export const SKINS = ["elektronika"] as const;

export const getSkin = <Skin extends string>(
  level: number,
  skins: readonly Skin[],
): Skin => skins[Math.floor((level - 1) / LEVELS_PER_SKIN) % skins.length];
