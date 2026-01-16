'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  id: number;
  Title: string;
  Description: string;
  ButtonText: string;
  ButtonLink: string;
  FeaturedImage: {
    data: {
      attributes: {
        url: string;
        alternativeText?: string;
      };
    };
  };
}

export default function ServicesGridScroll({ services }: { services: ServiceItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${services.length * 100}%`,
          scrub: true,
          pin: true,
        },
      });

      contentRefs.current.forEach((content, i) => {
        if (i < contentRefs.current.length - 1) {
          tl.to(content, { autoAlpha: 0, duration: 0.5 }, i);
          tl.to(contentRefs.current[i + 1], { autoAlpha: 1, duration: 0.5 }, i + 0.5);
        }
      });

      gsap.set(contentRefs.current[0], { autoAlpha: 1 }); // Show first one
    }, containerRef);

    return () => ctx.revert();
  }, [services]);

  const CMS_BASE = process.env.NEXT_PUBLIC_STRAPI_API_BASE || 'https://cms.yoursite.com';

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-[#0E0D1C] text-white overflow-hidden py-20 px-20"
    >
      {/* Background Title */}
      <div className="grid grid-cols-12 h-full w-full gap-px relative pointer-events-none">
        <div className="col-span-12 flex items-center justify-center border-r">
          <h1 className="text-[17vw] font-extrabold text-white/5 select-none">Services</h1>
        </div>
      </div>

      {/* Slides Layered */}
      {services.map((item, index) => {
        const imgUrl = item.FeaturedImage.data.attributes.url;
        const fullImage = imgUrl.startsWith('http') ? imgUrl : `${CMS_BASE}${imgUrl}`;
        const isReversed = index % 2 !== 0;

        return (
          <div
            key={item.id}
            className="absolute inset-0 flex items-center justify-center"
            style={{ zIndex: services.length - index }}
          >
            <div
              ref={(el) => {
                contentRefs.current[index] = el;
              }}
              className="content-wrapper opacity-0 transition-opacity duration-500 w-full"
            >
              <div className="grid grid-cols-12 h-full w-full gap-px">
                {/* Title + Image Row */}
                {isReversed ? (
                  <>
                    <div className="col-span-6 flex items-center justify-center border-r">
                      <div className="relative w-full max-w-md h-[300px] md:h-[400px] shadow-2xl rounded-xl overflow-hidden">
                        <Image src={fullImage} alt={item.Title} fill className="object-cover" />
                      </div>
                    </div>
                    <div className="col-span-6 flex items-center justify-center border-l text-center">
                      <h3 className="text-xl md:text-2xl font-semibold">{item.Title}</h3>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-span-6 flex items-center justify-center border-r text-center">
                      <h3 className="text-xl md:text-2xl font-semibold">{item.Title}</h3>
                    </div>
                    <div className="col-span-6 flex items-center justify-center border-l">
                      <div className="relative w-full max-w-md h-[300px] md:h-[400px] shadow-2xl rounded-xl overflow-hidden">
                        <Image src={fullImage} alt={item.Title} fill className="object-cover" />
                      </div>
                    </div>
                  </>
                )}

                {/* Description + Button Row */}
                {isReversed ? (
                  <>
                    <div className="col-span-6 flex items-center justify-center border-t px-6">
                      <div>
                        <p className="text-gray-300 mb-4">{item.Description}</p>
                        <a
                          href={item.ButtonLink}
                          className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md text-white font-medium transition"
                        >
                          {item.ButtonText}
                        </a>
                      </div>
                    </div>
                    <div className="col-span-6 border-t" />
                  </>
                ) : (
                  <>
                    <div className="col-span-6 border-t" />
                    <div className="col-span-6 flex items-center justify-center border-t px-6">
                      <div>
                        <p className="text-gray-300 mb-4">{item.Description}</p>
                        <a
                          href={item.ButtonLink}
                          className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md text-white font-medium transition"
                        >
                          {item.ButtonText}
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
