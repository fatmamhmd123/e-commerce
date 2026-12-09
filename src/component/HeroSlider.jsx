
import React from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import required modules
import { Autoplay, Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';

// Import slider images
import hero1 from '../img/banner_Hero1.jpg';
import hero2 from '../img/banner_Hero2.jpg';
import hero3 from '../img/banner_Hero3.jpg';

export default function HeroSlider() {
  return (
    <div className="hero">
      <div className="container">
        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={true}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>Microsoft Xbox</h3>
              <p>Windows Xp/10/7/8 Ps3 , Tv Box</p>
              <Link to="/" className="btn">Shop Now</Link>
            </div>
            <img src={hero1} alt="slider hero" />
          </SwiperSlide>

          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>Microsoft Xbox</h3>
              <p>Windows Xp/10/7/8 Ps3 , Tv Box</p>
              <Link to="/" className="btn">Shop Now</Link>
            </div>
            <img src={hero2} alt="slider hero" />
          </SwiperSlide>

          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>Microsoft Xbox</h3>
              <p>Windows Xp/10/7/8 Ps3 , Tv Box</p>
              <Link to="/" className="btn">Shop Now</Link>
            </div>
            <img src={hero3} alt="slider hero" />
          </SwiperSlide>

        </Swiper>
      </div>
    </div>
  );
}
