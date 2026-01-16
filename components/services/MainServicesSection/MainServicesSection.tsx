"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import styles from "./MainServicesSection.module.css"; // Custom CSS

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Lead Generation",
    description:
      "We help businesses find high-quality leads through targeted campaigns and data-driven strategies.",
    image: "/images/services/lead-generation.png",
  },
  {
    title: "Marketing Automation",
    description:
      "Automate repetitive marketing tasks with intelligent workflows and boost your campaign efficiency.",
    image: "/images/services/marketing-automation.png",
  },
  {
    title: "PPC Advertising",
    description:
      "Run paid ad campaigns across platforms like Google, Facebook, and LinkedIn for maximum ROI.",
    image: "/images/services/ppc.png",
  },
  {
    title: "Programmatic Ads",
    description:
      "Use AI to buy and place ads in real-time across multiple digital platforms.",
    image: "/images/services/programmatic.png",
  },
  {
    title: "Social Media Marketing",
    description:
      "Grow your audience, engagement, and brand visibility through data-backed social strategies.",
    image: "/images/services/social-media.png",
  },
  {
    title: "Email Marketing",
    description:
      "Send compelling email campaigns with automation, A/B testing, and analytics tracking.",
    image: "/images/services/email-marketing.png",
  },
];

export default function StickyServicesSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${services.length * 300}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const index = Math.min(
            services.length - 1,
            Math.floor(self.progress * services.length)
          );

          if (index !== activeIndex) {
            setExitingIndex(activeIndex + 1); // Set which is leaving the stack
            setTimeout(() => setExitingIndex(null), 400); // Reset after animation
            setActiveIndex(index);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const visibleStack = services.slice(activeIndex + 1);

  return (
    <section ref={sectionRef} className="relative bg-[#0F0F20] text-white">
      {activeIndex < services.length && (
        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 py-20 min-h-screen flex items-center">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <h2 className="text-3xl font-semibold mb-4">
                {services[activeIndex].title}
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                {services[activeIndex].description}
              </p>
              <a href="#" className="underline text-white">
                Read More
              </a>
            </div>

            {/* Image */}
            <div className="flex justify-center">
              <Image
                src={services[activeIndex].image}
                alt={services[activeIndex].title}
                width={300}
                height={300}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating stack titles */}
      <div className="absolute bottom-0 w-full">
        {visibleStack.map((service, idx) => {
          const globalIndex = activeIndex + 1 + idx;
          const isExiting = exitingIndex === globalIndex;

          return (
            <div
              key={globalIndex}
              className={`transition-all duration-300 ease-in-out px-4 py-3 text-lg font-light bg-gradient-to-r from-cyan-600 to-black text-white ${
                isExiting ? styles["animate-slideOutDownFade"] : ""
              }`}
            >
              {service.title}
            </div>
          );
        })}
      </div>
    </section>
  );
}
