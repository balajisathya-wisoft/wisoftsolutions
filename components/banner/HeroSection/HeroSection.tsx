"use client";

import Image from "next/image";
import styles from "./HeroSection.module.css";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

interface Statistic {
  id: number;
  Value: string;
  Label: string;
}

interface HeroSectionProps {
  data: {
    Title: string;
    Subtitle: string;
    CTALabel: string;
    CTAURL: string;
    BackgroundImage: {
      url: string;
    };
    Statistics: Statistic[];
    BoxItems: any;
  };
}

const HeroSection = ({ data }: HeroSectionProps) => {
  const imageUrl = `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${data.BackgroundImage.url}`;

  return (
    <section className={`${styles.heroSection} relative text-white overflow-hidden`}>
      <div className={`${styles.content_wrapper}  z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto px-6  lg:px-4 md:py-60 py-28 grid md:grid-cols-12 justify-between items-start gap-8 `}>

        <div className={`${styles.ball_Wrapper} absolute top-[-0%] left-1/2 transform -translate-x-1/2 z-0`}>

          <div className={styles.ballGlow}></div>

          <div className="relative w-[800px] h-[800px]">
            {/* Ball Image */}
            <Image
              src="/images/home/banner/banner_top_ball.webp"
              alt="Rotating Ball"
              width={800}
              height={800}
              className={`${styles.ball_image} object-contain animate-spin-slow`}
              priority
            />

            {/* Overlay Text Labels */}
            {data.Statistics.map((stat, idx) => (
              <div
                key={stat.id}
                className={`${styles[`item${idx + 1}`]} absolute px-6 py-1 text-sm text-white border border-[#ffffff] backdrop-blur-md`}
              >
                {stat.Value} {stat.Label}
              </div>
            ))}
          </div>
        </div>

        {/* Text Content */}
        <div className="max-w-full space-y-6 md:col-span-6 lg:col-span-6">
          <h1 className={`${styles.mainTitle} text-4xl lg:text-5xl font-bold leading-tight animate-fade-in-up`}  dangerouslySetInnerHTML={{ __html: data.Title }}>
          
          </h1>
          <p className={`${styles.Subtitle} text-lg opacity-90 animate-fade-in-up`} >{data.Subtitle}</p>
          <CtaButton text={data.CTALabel} href={data.CTAURL} className="cta-button animate-fade-in-up" />
        </div>

        <div className={`${styles.right_stats_wrapper}  space-y-6 md:col-span-6  md:py-0 lg:py-0 lg:col-span-6 `} >
          {/* Right Stats */}
          <div className={`${styles.right_stats} grid  grid-cols-2 lg:grid-rows-2 gap-4 place-content-evenly w-full lg:gap-0 md:w-fit xl:w-fit`}>
            {/* Top-Right Box */}
            <div className="lg:row-start-1 lg:col-start-2 h-[200px] lg:h-[200px] lg:w-[200px] border border-white rounded-lg lg:pt-20 p-6 text-white grid place-items-center lg:place-items-start animate-fade-in-up">
              <p className="text-3xl font-bold animate-fade-in-up">{data.BoxItems.BoxValueOne}</p>
              <p
                className="text-sm leading-tight animate-fade-in-up"
                dangerouslySetInnerHTML={{ __html: data.BoxItems.BoxDescriptionOne }}
              />
            </div>

            {/* Bottom-Left Box */}
            <div className="lg:row-start-2 lg:col-start-1 h-[200px] lg:h-[200px] lg:w-[200px] border border-white rounded-lg lg:pt-20 p-6 text-white grid place-items-center lg:place-items-start animate-fade-in-up">
              <p className="text-3xl font-bold animate-fade-in-up">{data.BoxItems.BoxValueTwo}</p>
              <p
                className="text-sm leading-tight animate-fade-in-up"
                dangerouslySetInnerHTML={{ __html: data.BoxItems.BoxDescriptionTwo }}
              />
            </div>
          </div>
        </div>
      </div>



    </section>
  );
};

export default HeroSection;
