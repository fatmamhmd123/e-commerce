// import React from 'react'
// import { motion } from 'framer-motion'


// function PageTransition({children}) {
//   return (
//     <motion.div
//     initial ={{opacity :0 , y:20}}
//     animate={{opacity:1 , y:0}}
//     exit={{opacity:0 , y:-20}}
//     transition={{duration:.3}}
//     >
        
//         {children}
//     </motion.div>
//   )
    
// }

// export default PageTransition

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'

import { Autoplay, Pagination } from 'swiper/modules'
import { Link } from 'react-router-dom'

import hero1 from '../img/banner_Hero1.jpg'
import hero2 from '../img/banner_Hero2.jpg'
import hero3 from '../img/banner_Hero3.jpg'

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
          {[hero1, hero2, hero3].map((image, index) => (
            <SwiperSlide key={index}>
              <div className="content">
                <h4>Introducing the new</h4>
                <h3>Microsoft Xbox</h3>
                <p>Windows Xp/10/7/8 Ps3 , Tv Box</p>
                <Link to="/" className="btn">Shop Now</Link>
              </div>

              <img src={image} alt="slider hero" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}
