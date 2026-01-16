'use client';

import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import style from "./StatisticsSection.module.css"
import Image from 'next/image';
import Link from 'next/link';

interface StatisticsSectionProps {
  data: any;
  totalJobs: number;
}

const statisticsList = [
  { highlightedStat: "15+", subText: "Explore " }
];

const StatisticsSection: React.FC<StatisticsSectionProps> = ({ data,totalJobs  }) => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentStat = statisticsList[currentIndex];

  const statRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);


  const { title, highlightedStat, subText } = data;


  return (
    <div className={`${style.wrapper} text-white py-5 mb-40 md:mb-2 xl:mb-10  md:pb-40  md:py-10 lg:py-15  px-4`}>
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
          
              <Image
                src={"/images/logo/circle.png"}
                alt="Zoom Overlay"
                width={100}
                height={100}
                className={""}
              />
           

          </div>

          <div className={style.wisoft_content} >
            {/* Title */}
            {title && (
              <h2
                className="text-2xl md:text-4xl font-bold mb-6"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}

            {/* Highlighted Number */}
            <div className="relative flex justify-center items-center mt-10">
              <h3
                ref={statRef}
                className={`${style.highlightedStat} text-[100px] md:text-[140px] font-extrabold bg-gradient-to-r from-sky-500 via-indigo-500 to-pink-600 text-transparent bg-clip-text leading-none `}
              >
                {totalJobs}
              </h3>
              <p
                ref={subTextRef}
                className={`${style.subText}  text-white font-semibold text-xl md:text-2xl`}
              >
                {currentStat.subText}
              </p>

               <p
                ref={subTextRef}
                className={`${style.subTextBottom}  text-white font-semibold text-xl md:text-2xl`}
              >
                available roles!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsSection;
