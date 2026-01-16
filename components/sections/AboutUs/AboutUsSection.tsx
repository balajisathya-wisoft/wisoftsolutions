'use client';

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import styles from "./AboutUs.module.css";

import CircularTextLogo from "@/components/common/CircularTextLogo/CircularTextLogo";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

gsap.registerPlugin(ScrollTrigger);

interface AboutUsProps {
  AboutUs: {
    Headline: string;
    Description: string;
    CTAButtonLabel: string;
    CTAButtonURL: string;
    LogoText: string;
    FeaturedImage: {
      url: string;
      alternativeText?: string;
    };
    LogoImage: {
      url: string;
      alternativeText?: string;
    };
  };
}

export default function AboutUsSection({ AboutUs }: { AboutUs: AboutUsProps['AboutUs'] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);


  function isIPadPro() {
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua);

    const isMacWithTouch = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;

    return isIOS || isMacWithTouch;
  }

  useLayoutEffect(() => {

    if (typeof window === "undefined") return;


    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const isIPad = (() => {
      if (typeof window === "undefined") return true;

      const ua = navigator.userAgent;
      const isiOS = /iPad|iPhone|iPod/.test(ua);
      const isMacTouch = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;


      const width = Math.min(window.innerWidth, window.innerHeight);
      const height = Math.max(window.innerWidth, window.innerHeight);


      const isTabletSize = width >= 768 && width <= 1366 && height <= 1366;

      return isTabletSize;
    })();



    if (isIPad) return;

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const overlay = overlayRef.current;
      const image = overlay?.querySelector("img");

      if (!section || !overlay || !image) return;

      gsap.set(overlay, { opacity: 1, visibility: "visible" });

      gsap.set(image, {
        scale: 3.5,
        top: "50%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        width: "100vw",
        height: "100vh",
        position: "absolute",
        objectFit: "contain",
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=120%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      })
        .to(image, {
          scale: 1,
          width: "200px",
          height: "200px",
          ease: "power4.out",
        })
        .to(
          overlay,
          {
            opacity: 0,
            pointerEvents: "none",
            ease: "power2.out",
            immediateRender: false,
          },
          "<+0.1"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);



  const headlineHTML = AboutUs.Headline.replace(/<br\s*\/?>/gi, "<br/>");

  return (
    <section ref={sectionRef} className={`${styles.wrapper} relative  overflow-hidden `}>

      <div
        ref={overlayRef}
        className={`${styles.wisoft_logo} absolute inset-0 z-30 flex items-center justify-center overflow-hidden  hidden lg:block `}
      >
        <Image
          src={"/images/logo/blue-logo.svg"}
          alt="Zoom Overlay"
          fill
          className="will-change-transform "
        />
      </div>

      {/* Main Content */}
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 lg:px-4 py-5 md:py-24 lg:py-24 z-10 relative">
        {/* Heading Row */}

        <div className="lg:hidden text-white mb-8">
          <h2 className=" mb-2 md:mb-4 xl:mb-4">About Us</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8 md:mb-8 lg:mb-8">

          <div className="lg:col-span-9">
            <h2
              className={`${styles.headline} text-white text-3xl sm:text-5xl font-light leading-tight lg:pr-10`}
              dangerouslySetInnerHTML={{ __html: headlineHTML }}
            />
          </div>
          <div className="lg:col-span-3 hidden lg:flex justify-end">
            <div className=" ">
              <CircularTextLogo
                text="Wisoft Solutions | Digital Marketing Agency • "
                imageSrc={process.env.NEXT_PUBLIC_STRAPI_API_BASE + AboutUs.LogoImage.url}
                size={250}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className={`${styles.why_choose_us_grid} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
          <div className="rounded-lg overflow-hidden">
            <Image
              src={process.env.NEXT_PUBLIC_STRAPI_API_BASE + AboutUs.FeaturedImage.url}
              alt="About"
              width={800}
              height={600}
              className={`${styles.about_us_img} rounded-md object-cover w-full h-auto`}
            />
          </div>
          <div>
            <p className="text-gray-300 mb-10">{AboutUs.Description}</p>

            <CtaButton text={AboutUs.CTAButtonLabel} href={AboutUs.CTAButtonURL} className="cta-button" />
          </div>
        </div>
      </div>
    </section>
  );
}
