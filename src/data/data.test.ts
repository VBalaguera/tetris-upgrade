import { expect, it } from "vitest";
import { images, tetrominoes } from "../assets/media";
import data from "./data.json";

it.each(data)("$title uses images that exist", ({ img, tetromino }) => {
  expect(images).toHaveProperty(img);
  expect(tetrominoes).toHaveProperty(tetromino);
});
