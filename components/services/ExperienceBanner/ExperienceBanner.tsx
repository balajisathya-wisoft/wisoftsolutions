"use client"

import Image from "next/image";
import style from "./ExperienceBanner.module.css";

interface ExperienceBannerProps {
  years: number
  yearsLabel: string
  leftText: string
  partnerLogos: {
    id: number
    url: string
    alt: string
  }[]
}

export default function ExperienceBanner({
  years,
  yearsLabel,
  leftText,
  partnerLogos,
}: ExperienceBannerProps) {
  return (
    <section className={`${style.experience_banner}  text-white pt-50 pb-5 lg:pb-12 md:pb-14  md:py-0 lg:py-45 relative overflow-hidden`}>
      <Image
        src="/images/services/experince/left_blur_half_circle.svg"
        alt="decorative blob"
        height={150}
        width={120}
        className={`${style.left_blur_half_circle} absolute bottom-0 invisible  md:visible lg:visible`}
      />
      <Image
        src="/images/services/experince/left_blur_half_circle.svg"
        alt="decorative blob"
        height={150}
        width={120}
        className={`${style.right_blur_half_circle} absolute right-0 top-2 rotate-180 invisible  md:visible lg:visible`}
      />
      {/* <div className="absolute right-[-120px] bottom-0 w-96 h-96 bg-gradient-to-tr from-blue-600 via-cyan-400 to-transparent blur-3xl opacity-30 rounded-full" /> */}

      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 md:gap-0 lg:gap-12 items-center ">
        {/* Left Side */}
        <div className="flex justify-center md:justify-center lg:justify-center gap-6 lg-pl-50 relative">

          <Image
            src="/images/services/experince/wisoft_blur.svg"
            alt="decorative blob"
            height={300}
            width={300}
            className={`${style.experience_number_background} `}
          />

          <div className={` text-[120px] leading-none font-extrabold text-white relative`} >

            <div className={`${style.main_text_left_side} flex flex-col justify-center items-start text-left text-lime-400 font-bold text-lg rotate-[-90deg] origin-left whitespace-nowrap`}>
              {leftText.split("<br>").map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </div>

            <span className={`${style.experience_main_number} text-[280px] bg-white bg-clip-text text-transparent `}>
              {years}
            </span>

            <div className={`${style.year_text_bottom_side} text-xl text-white mt-2 font-semibold`}><p>Years</p></div>

          </div>
        </div>

        <div className="grid grid-rows-2 gap-y-0 lg:gap-y-0  md:gap-y-0 sm:gap-y-0 w-full max-w-xl mx-auto">
          {/* First Row: Left-aligned icons */}
          <div className="flex gap-3 sm:gap-8 lg:gap-0 justify-center md:justify-center lg:justify-start">
            {partnerLogos.slice(0, 2).map((logo) => (
              <div
                key={logo.id}
                className=" px-2 lg:px-6 py-4 flex items-center md:justify-center  lg:justify-center"
              >
                <Image
                  src={logo.url}
                  alt={logo.alt}
                  width={140}
                  height={50}
                  className="object-contain h-auto"
                />
              </div>
            ))}
          </div>

          {/* Second Row: Right-aligned icons */}
          <div className="flex gap-3 sm:gap-8 lg:gap-0 justify-center lg:justify-end">
            {partnerLogos.slice(2, 4).map((logo) => (
              <div
                key={logo.id}
                className=" px-2 lg:px-6 py-4 flex items-center lg:justify-center"
              >
                <Image
                  src={logo.url}
                  alt={logo.alt}
                  width={140}
                  height={50}
                  className="object-contain h-auto"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
