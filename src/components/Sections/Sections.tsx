import "./Sections.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import type { ImageName, TetrominoName } from "../../assets/media";
import Slide from "./Slide";
import SourceList from "./SourceList";

export type SectionContent = {
  title: string;
  subtitle: string;
  text: string;
  img: ImageName;
  imgcaption: string;
  tetromino: TetrominoName;
};

type SectionsProps = {
  contents: SectionContent[];
};

const Sections = ({ contents }: SectionsProps) => (
  <Swiper
    modules={[Pagination, Keyboard]}
    pagination
    spaceBetween={50}
    slidesPerView={1}
    keyboard
  >
    {contents.map(({ title, subtitle, text, img, imgcaption, tetromino }) => (
      <SwiperSlide key={title}>
        <Slide
          title={title}
          caption={imgcaption}
          img={img}
          tetromino={tetromino}
        >
          <p className="section-right__bottom__subtitle">{subtitle}</p>
          <p className="section-right__bottom__text">{text}</p>
        </Slide>
      </SwiperSlide>
    ))}
    <SwiperSlide>
      <Slide
        title="Sources and resources"
        caption="You know what's coming. How about you play some now? Scroll down and see."
        img="perfectTetris"
        tetromino="I"
      >
        <SourceList />
      </Slide>
    </SwiperSlide>
  </Swiper>
);

export default Sections;
