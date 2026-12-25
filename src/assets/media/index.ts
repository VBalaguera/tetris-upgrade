import firstBuild from "./tetris-first-build.png";
import creator from "./tetris-creator.jpg";
import arcade from "./tetris-arcade.jpg";
import nesCover from "./tetris-nes-cover.jpg";
import effectStudy from "./tetris-effect-study.png";
import effect from "./tetris-effect.jpg";
import perfectTetris from "./perfect-tetris.gif";
import I from "./I.svg";
import J from "./J.svg";
import L from "./L_1.svg";
import O from "./o.svg";
import S from "./S.svg";
import T from "./T.svg";
import Z from "./Z.svg";

export const images = {
  firstBuild,
  creator,
  arcade,
  nesCover,
  effectStudy,
  effect,
  perfectTetris,
};

export const tetrominoes = { I, J, L, O, S, T, Z };

export type ImageName = keyof typeof images;
export type TetrominoName = keyof typeof tetrominoes;
