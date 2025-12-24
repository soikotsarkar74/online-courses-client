import React from "react";
import banner from '../../../assets/banner.jpg'
import banner2 from '../../../assets/banner2.jpg'
import banner3 from '../../../assets/banner3.jpg'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; 
import "swiper/css";

const Banner = () => {
  return (
    <div>
      {/* Swiper Slider - Full Hero Area */}
      <Swiper
        spaceBetween={0}        
        slidesPerView={1}        
        loop={true}              
        autoplay={{              
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]} 
        className="w-full min-h-screen"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="w-full min-h-screen flex items-center justify-center text-white text-2xl"
            style={{
              backgroundImage: `url(${banner})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h2 className="bg-black bg-opacity-50 p-4 rounded-lg">
             You can Take This Course
            </h2>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="w-full min-h-screen flex items-center justify-center text-white text-2xl"
            style={{
              backgroundImage: `url(${banner2})`,  
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h2 className="bg-black bg-opacity-50 p-4 rounded-lg">
              Our Office Facelity
            </h2>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="w-full min-h-screen flex items-center justify-center text-white text-2xl"
            style={{
              backgroundImage: `url(${banner3})`,  
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h2 className="bg-black bg-opacity-50 p-4 rounded-lg">
              Make Difference Today
            </h2>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;