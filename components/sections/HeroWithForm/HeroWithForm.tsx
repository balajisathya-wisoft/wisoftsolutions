// components/HeroWithForm.tsx
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Image from 'next/image';

const clientLogos = [
  { src: "/clients/alfuttaim.png", alt: "Al Futtaim" },
  { src: "/clients/haushaus.png", alt: "haus & haus" },
  { src: "/clients/emaar.png", alt: "Emaar" },
  { src: "/clients/manipal.png", alt: "Manipal" },
  { src: "/clients/sobha.png", alt: "Sobha Realty" },
  { src: "/clients/henry.png", alt: "Henry Wiltshire" },
];

export default function HeroWithForm() {
  return (
    <section className="bg-black text-white">
      {/* Top Content */}
      <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center justify-between py-16 px-6 lg:px-12">
        {/* Text */}
        <div className="lg:w-1/2 mb-10 lg:mb-0">
          <span className="inline-block bg-lime-400 text-black px-3 py-1 rounded font-medium text-sm mb-4">
            A strategic
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Digital Marketing<br />
            Consulting Agency in <span className="text-sky-400">India</span>
          </h1>
          <p className="text-sm mt-4 text-gray-300 max-w-lg">
            Work with an award-winning digital marketing agency in Dubai that turns clicks into conversions and brands into market leaders.
          </p>
        </div>

        {/* Form */}
        <div className="lg:w-2/5 bg-[#111927] p-6 rounded-md border border-blue-600 shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-white">
            Have any questions?
          </h3>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Enter Your Name" className="p-3 rounded text-black" />
            <input type="email" placeholder="Enter Your Email" className="p-3 rounded text-black" />
            <input type="tel" placeholder="Mobile Number" className="p-3 rounded text-black" />
            <textarea rows={4} placeholder="Tell us about the project" className="p-3 rounded text-black" />
            <button type="submit" className="bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Client Logo Swiper */}
      <div className="bg-neutral-900 py-6">
        <Swiper
          spaceBetween={30}
          slidesPerView={2}
          loop
          autoplay={{ delay: 2000 }}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
        >
          {clientLogos.map((logo, idx) => (
            <SwiperSlide key={idx} className="flex justify-center items-center h-16">
              <Image src={logo.src} alt={logo.alt} width={120} height={40} className="object-contain grayscale hover:grayscale-0 transition" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
