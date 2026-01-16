"use client";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import { FormBox } from "@/components/forms/FormBox/FormBox";
 
interface HeroSectionProps {
  data: {
    BannerText: string;
    BannerDescription: string;
    ctaText: string;
    ctaLink: string;
    formTitle: string;
  };
}

export default function HeroSection({ data }: { data: HeroSectionProps["data"] }) {

  return (
    <section className={`relative overflow-hidden text-white py-10 md:py-15 lg:py-20  ${style.hero_section}`}>

      <div className={style.ballGlow}></div>

      <div className={` relative z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center px-4`}>
        {/* Left: Text (9/12) */}
        <div className="md:col-span-12 xl:col-span-6 space-y-6 pt-8">

          {/* Heading */}
          <h1 className={`${style.banner_main_text} text-4xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl main-title animate-fade-in-up`} dangerouslySetInnerHTML={{ __html: data.BannerText }}> 
          </h1>

          {/* Subtitle */}
          <p className={`${style.main_description} text-base text-gray-300 max-w-2xl main-description animate-fade-in-up `}>
            {data.BannerDescription}
          </p>

         
        </div>

        {/* Right: Form (3/12) */}
        <div className={`${style.form_grid} md:col-span-8 xl:col-span-6 self-center lg:px-0 relative`}>
          <FormBox title={"Let’s get in touch"} />
        </div>
      </div>
    </section>
  );
}
