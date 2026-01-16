'use client';

import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import style from "./StatisticsSection.module.css"
import Image from 'next/image';
import Link from 'next/link';

interface StatisticsSectionProps {
  data: [];
}



const StatisticsSection: React.FC<StatisticsSectionProps> = ({ data }) => {

  const [currentIndex, setCurrentIndex] = useState(0);
 
 const currentStat: any = data[currentIndex]; 

  const statRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);


  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to([statRef.current, subTextRef.current], {
        opacity: 0,
        y: -20,
        duration: 0.5,
        onComplete: () => {
          setCurrentIndex((prev) => (prev + 1) % data.length);
        },
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      [statRef.current, subTextRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }
    );
  }, [currentIndex]);




  return (
    <section className={`${style.wrapper} text-white py-15 pb-40 md:pb-40 md:py-20 lg:py-50  px-4`}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto text-center relative z-10 px-4">
        <div className={style.content_wrapper}>
          <div className={style.wisoft_logo} >
            <Image
              src={"/images/logo/wisoft-big.png"}
              alt="Zoom Overlay"
              width={200}
              height={100}
              className={style.wisoft_logo_head}
            />
          </div>

          <div className={style.wisoft_ball} >
            <Link href={"/contact"} >
              <Image
                src={"/images/logo/circle.png"}
                alt="Zoom Overlay"
                width={100}
                height={100}
                className={""}
              />
            </Link>

          </div>

          <div className={style.wisoft_content} >


            {/* Highlighted Number */}
            <div className="relative flex justify-center items-center mt-10">
              <h3
                ref={statRef}
                className={`${style.highlightedStat} text-[100px] md:text-[140px] font-extrabold bg-gradient-to-r from-sky-500 via-indigo-500 to-pink-600 text-transparent bg-clip-text leading-none `}
              >
                {currentStat?.highlightedStat}
              </h3>
              <p
                ref={subTextRef}
                className={`${style.subText} absolute text-white font-semibold text-xl md:text-2xl`}
              >
                {currentStat?.subText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
