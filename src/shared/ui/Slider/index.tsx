import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { SliderTypes } from "./type";
import style from './style.module.scss'

function Slider({ images }: SliderTypes) {
  return (
    <Swiper
      style={{ width: "100%", maxWidth: "600px" }}
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      spaceBetween={20}
      slidesPerView={1}
      speed={800}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      loop={true}
    >
      {images.map((img, idx) => (
        <SwiperSlide key={idx}>
          <img src={img} alt={`slide-${idx}`} className={style.images} />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default Slider