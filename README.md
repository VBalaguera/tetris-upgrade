# Тетрис APP

## an unapologetic Tetris project made out of love, and with React

```sh
pnpm install && pnpm dev
```

This project was inspired by this [original tutorial](https://www.youtube.com/watch?v=rAUn1Lom6dw&ab_channel=freeCodeCamp.org).

The objective was to implement upon the original project as many useful functions as possible. Some of them are pretty obvious (like the amount of new difficulty levels or how depending on which one you're playing the score ), from subtle necessitites like recreating absent tetrominoes.

## How to play

| Key | Action |
| --- | --- |
| `A` / `D` | Move left / right |
| `S` | Move down |
| `W` | Rotate |
| `Space` | Drop the piece at once |
| `E` | Hold a piece, or swap it for the one on hold (once per piece) |
| `P` | Start or pause |
| `R` | Restart |

Touch screens get a console-like gamepad: the cross moves and drops, `A` rotates, `B` holds, `START` starts or pauses and `SELECT` changes the difficulty.

- The level goes up every 10 rows, and each level is 5% faster.
- The score depends on the rows cleared at once, the level, the height of the drop and the difficulty.

## Historic styles

The board changes its look every 3 levels, in chronological order, and starts again at level 37. Everything is drawn with CSS.

| Levels | Style | Year |
| --- | --- | --- |
| 1-3 | Elektronika 60 | 1984 |
| 4-6 | IBM PC | 1988 |
| 7-9 | Atari | 1988 |
| 10-12 | Game Boy | 1989 |
| 13-15 | NES | 1989 |
| 16-18 | The Grand Master | 1998 |
| 19-21 | Tetris DX | 1998 |
| 22-24 | The New Tetris | 1999 |
| 25-27 | Tetris DS | 2006 |
| 28-30 | Puyo Puyo Tetris | 2014 |
| 31-33 | Tetris Effect | 2018 |
| 34-36 | Tetris 99 | 2019 |

To add a style, create its CSS file in [skins](src/components/Game/skins) and add a line to [skins.ts](src/game/skins.ts).

## Development

```sh
pnpm test
pnpm lint
pnpm build
```

`pnpm dev` also shows a `DEV` menu to choose the next piece, the level, the style and the gravity. The `Q` key switches to the next style. None of this reaches the published build.

## Tetrominoes

- O: [o.svg](src/assets/media/o.svg)
- Z: [Z.svg](src/assets/media/Z.svg)
- T: [T.svg](src/assets/media/T.svg)
- S: [S.svg](src/assets/media/S.svg)
- L v1: [L_1.svg](src/assets/media/L_1.svg)
- J: [J.svg](src/assets/media/J.svg)
- I: [I.svg](src/assets/media/I.svg)

All tetrominoes created with Adobe Illustrator. And their movements were inspired by the [1989 Game Boy version](https://www.youtube.com/watch?v=VNbo1AGqKrI&ab_channel=WorldofLongplays).

Copyright (c) all respective creators.

Created in 2022 by [Víctor Balaguera](https://www.vbalaguera.com).
