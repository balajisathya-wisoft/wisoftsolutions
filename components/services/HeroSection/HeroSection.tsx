"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import { FloatingLabel } from "@/components/ui/FloatingLabel/FloatingLabel";
import { FormBox } from "@/components/forms/FormBox/FormBox";

interface HeroSectionProps {
  data: {
    Title: string;
    Subtitle: string;
    CTAText: string;
    Link: string;
    FormTitle: string;
    TickerText: string;
  };
}

export default function HeroSection({ data }: { data: HeroSectionProps["data"] }) {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      phone: Yup.string().required("Required"),
      message: Yup.string().required("Required"),
    }),
    onSubmit: (values) => {

    },
  });

  return (
    <section className={`relative overflow-hidden text-white px-2 py-15 md:py-15 xl:py-30 md:px-4 ${style.hero_section}`}>
     
      {/* Radial BG */}
      <Image
        src="/images/services/banner/light-top.webp"
        alt="Shape"
        width={200}
        height={200}
        className={style.positioned_image}
      />

      <div className={` relative z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center px-4`}>
        {/* Left: Text (9/12) */}
        <div className="md:col-span-12 xl:col-span-6 space-y-6 pt-8">
          {/* Floating Badge */}

          {/* <FloatingLabel
            text={data.TickerText}
            bgColor="#FF0066"
            textColor="#fff"
            className="top-[-22px] left-[0px]"
            rotate="-12deg"
            animate
          /> */}

          {/* Heading */}
          <h1 className={`${style.banner_main_text} text-4xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl main-title animate-fade-in-up`} dangerouslySetInnerHTML={{ __html: data.Title }}>
          </h1>

          {/* Subtitle */}
          <p className={`${style.main_description} text-base text-gray-300 max-w-2xl main-description animate-fade-in-up `}>
            {data.Subtitle}
          </p>

          {/* CTA */}
          <CtaButton text={data.CTAText} href={data.Link} className="cta-button animate-fade-in-up" />
        </div>

        {/* Right: Form (3/12) */}
        <div className={`${style.form_grid} md:col-span-8 xl:col-span-6 self-center lg:px-0 relative`}>
         <FormBox title={"Let’s Get in Touch"} />
        </div>
      </div>
    </section>
  );
}
