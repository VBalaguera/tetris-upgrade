import type { ReactNode } from "react";
import {
  images,
  tetrominoes,
  type ImageName,
  type TetrominoName,
} from "../../assets/media";

type SlideProps = {
  title: string;
  caption: string;
  img: ImageName;
  tetromino: TetrominoName;
  children: ReactNode;
};

const Slide = ({ title, caption, img, tetromino, children }: SlideProps) => (
  <div className="section">
    <div className="section-left">
      <div className="section-left__caption">{caption}</div>
      <img className="section-left__img" src={images[img]} alt="" />
    </div>
    <div className="section-right">
      <div className="section-right__top">
        <h1>{title}</h1>
        <div className="section-right__top__tetromino">
          <img src={tetrominoes[tetromino]} alt="tetromino" />
        </div>
      </div>
      <div className="section-right__bottom">{children}</div>
    </div>
  </div>
);

export default Slide;
