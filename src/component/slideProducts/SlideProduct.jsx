


import React from 'react'
import Product from './Product'
import './slideProduct.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,  Autoplay } from 'swiper/modules';



export default function SlideProduct({data,title}) {
  return (
    <div className='slide-products slide'>
        <div className="container">
            <div className="top-slide">
                <h2>{title}</h2>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quibusdam, optio!</p>
            </div>

    <Swiper
      loop={true}
      autoplay={{
        delay:2500,
        disableOnInteraction:false,
      }}
      navigation={true}
      modules={[Navigation ,  Autoplay]}
      className="mySwiper"
      slidesPerView={1.5}
      spaceBetween={12}
      breakpoints={{
        480:  { slidesPerView: 2, spaceBetween: 12 },
        768:  { slidesPerView: 3, spaceBetween: 15 },
        1024: { slidesPerView: 4, spaceBetween: 15 },
        1280: { slidesPerView: 5, spaceBetween: 0 },
      }}
    >

        {data.map((item)=>(
        <SwiperSlide key={item.id}><Product item={item}/></SwiperSlide>

    ))}
        </Swiper>

        </div>
    </div>
  )
}
