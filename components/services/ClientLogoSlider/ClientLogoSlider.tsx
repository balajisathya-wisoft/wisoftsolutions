"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";
import style from "./ClientLogoSlider.module.css"



interface Client {
  id: number;
  name: string;
  logoUrl: string;
}

interface ClientLogoSliderProps {
  clients: Client[];
}

export default function ClientLogoSlider({ clients }: ClientLogoSliderProps) {


  if (!clients || clients.length === 0) return null;

  return (
    <section className={`${style.client_logo_slider} py-2 `}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
        <Swiper
          className="client-slider-banner"
          modules={[Autoplay]}
          slidesPerView={2} 
          spaceBetween={10}
          loop={true}
          speed={5000}
          autoplay={{ delay: 5, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
        >
          {clients.map((client) => (
            <SwiperSlide key={client.id}>
              <div className={`${style.client_wrapper} bg-[#151522] flex items-center justify-center h-[80px] px-2 md:px-5 lg:px-6 rounded-md`}>
                <Image
                  src={client.logoUrl}
                  alt={client.name}
                  width={193} 
                  height={60} 
                  className={`${style.client_img} object-contain h-[60px] w-auto max-w-full `}
                  unoptimized 
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
