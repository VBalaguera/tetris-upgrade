type SourceLink = {
  label: string;
  href: string;
  sameTab?: boolean;
};

export type Source = {
  before?: string;
  link?: SourceLink;
  after?: string;
};

export const sources: Source[] = [
  { before: "BBC's Tetris - From Russia with Love" },
  {
    before: "Electronika 60's first Tetris build screenshot from ",
    link: {
      label: "this video",
      href: "https://www.youtube.com/watch?v=omXjhq7DqQY",
    },
    after: ".",
  },
  {
    before: "Tetris for the ",
    link: {
      label: "Nintendo Entertainment System",
      href: "https://en.wikipedia.org/wiki/Tetris_(NES_video_game)",
    },
    after: ".",
  },
  {
    before: "Alexey Pajitnov's picture from ",
    link: {
      label: "NintendoLife",
      href: "https://www.nintendolife.com/news/2019/06/feature_tetris_creator_alexey_pajitnov_on_tetris_99_tetris_comics_and_his_favourite_tetris_piece",
    },
    after: ".",
  },
  {
    before: "Tetris Arcade machine by Kichigai Mentat via ",
    link: {
      label: "Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/File:Tetris_Arcade_Machine.jpg",
    },
    after: ".",
  },
  {
    before: "Screenshot from Tetris Effect, from ",
    link: {
      label: "Sony",
      href: "https://www.playstation.com/en-us/games/tetris-effect-ps4/",
    },
    after: ".",
  },
  {
    before:
      "Screenshot from Kristin Leutwyler's Tetris Dream article, from the ",
    link: {
      label: "Scientific American",
      href: "https://www.scientificamerican.com/article/tetris-dreams/",
    },
    after: ".",
  },
  {
    before: "Tetrominos/Tetrominoes via ",
    link: {
      label: "Tetris.wiki",
      href: "https://tetris.wiki/Tetromino",
      sameTab: true,
    },
  },
  {
    before: "Keycode information from ",
    link: { label: "keycode.info", href: "https://keycode.info/" },
    after: ".",
  },
  {
    link: {
      label: "Retrogames.cz",
      href: "https://www.retrogames.cz/play_1030-NES.php",
    },
  },
];
