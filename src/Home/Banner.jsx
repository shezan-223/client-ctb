import React from 'react';
import bag1 from "../assets/bag1.png";
import gymBag from "../assets/gym-bag.png"
import schoolBag from "../assets/school-bag.png"

// 1. IMPORT SWIPER STYLES (Crucial)
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

const Banner = () => {
  return (
    // Changed h-100 to h-auto or a specific height like h-[500px]
    <div className="border-2 border-red-500 min-h-[500px] max-w-7xl mx-auto mt-10 p-10 flex flex-col lg:flex-row items-center justify-between gap-10">
      
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          TENDER SOLUTION
        </h1>
        <h1 className="text-3xl md:text-5xl font-bold mt-4 text-gray-700">
          FOR BAGS
        </h1>
        <p className="mt-4 text-gray-500">Track your gear and your expenses in one place.</p>
      </div>

      <div className='right w-full lg:w-1/2 overflow-hidden rounded-xl'>
        <Swiper 
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          className="mySwiper h-[400px]" // Set a specific height for the slider
        >
          <SwiperSlide>
            <img src={bag1} alt="slide 1" className='w-full h-full object-contain' />
          </SwiperSlide>
          <SwiperSlide>
            <img src={gymBag} alt="slide 2" className='w-full h-full object-contain' />
          </SwiperSlide>
          <SwiperSlide>
            <img src={schoolBag} alt="slide 3" className='w-full h-full object-contain' />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default Banner;