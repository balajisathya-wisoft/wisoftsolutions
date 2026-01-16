"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import Image from "next/image";

interface ServiceItem {
  id: number;
  Title: string;
  Description: string;
  ButtonText: string;
  ButtonLink: string;
  FeaturedImage: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    Title: "Performance Marketing",
    Description: "At Wisoft Solutions, we don't just offer services...",
    ButtonText: "View More Works",
    ButtonLink: "/",
    FeaturedImage: "/uploads/desktop_3_c61802f3d8.webp",
  },
  {
    id: 2,
    Title: "Social Media Marketing",
    Description: "Our social media experts create engagement-driven strategies.",
    ButtonText: "View More Works",
    ButtonLink: "/#",
    FeaturedImage: "/uploads/desktop_3_c61802f3d8.webp",
  },
  // Add more...
];

export default function ServiceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const handleChange = () => {
    // Animate current out
    gsap.to([titleRef.current, descRef.current, imageRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => {
        setActiveIndex((prev) => (prev + 1) % services.length);
      },
    });
  };

  useEffect(() => {
    // Animate new content in
    gsap.fromTo(
      [titleRef.current, descRef.current, imageRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, delay: 0.1 }
    );
  }, [activeIndex]);

  const current = services[activeIndex];

  return (
    <section className="grid grid-cols-2 items-center min-h-[60vh] bg-gradient-to-r from-[#0a0a1f] to-[#001d35] px-16 py-12 gap-8 relative overflow-hidden">
      <div className="space-y-6">
        <h2 ref={titleRef} className="text-white text-4xl font-semibold">
          {current.Title}
        </h2>
        <p ref={descRef} className="text-gray-300 max-w-md">
          {current.Description}
        </p>
        <a href={current.ButtonLink}>
          <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded">
            {current.ButtonText}
          </button>
        </a>
      </div>
      <div ref={imageRef} className="w-full max-w-md ml-auto">
        <Image
          src={process.env.NEXT_PUBLIC_STRAPI_API_BASE + current.FeaturedImage}
          alt={current.Title}
          width={414}
          height={490}
          className="rounded-lg shadow-lg"
        />
      </div>
      <button
        onClick={handleChange}
        className="absolute bottom-10 right-16 text-sm text-white bg-slate-800 hover:bg-slate-700 px-4 py-1 rounded"
      >
        Next Service
      </button>
    </section>
  );
}
