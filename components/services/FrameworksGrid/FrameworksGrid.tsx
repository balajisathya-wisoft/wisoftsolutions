import React from "react";
import style from "./FrameworksGrid.module.css"
import Image from "next/image";

type FrameworkItem = {
  name: string;
  Icon: any;
  id?: number;
}

type Framework = {
  MainTitle: string,
  Frameworks: FrameworkItem[],
  id: number
};

interface FrameworksGridProps {
  title?: string;
  items: Framework;
  className?: string;
}

export default function FrameworksGrid({
  title = "Built on the Best Frameworks",
  items,
  className = "",
}: FrameworksGridProps) {

  return (
    <section className={`${style.wrapper} relative isolate `}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-6 py-12 lg:px-4">
        <h2 className={`${style.main_title} mb-8 xl:mb-10  text-white`}>
          {items?.MainTitle}
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items?.Frameworks.map((fw, i) => (
            <div
              key={i}
              className="group flex items-center gap-4 rounded-xl border-2 border-[#008BCE] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              aria-label={fw.name}
            >
              <div className="relative inline-flex h-full shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_1px_0_#e5e7eb,0_8px_20px_rgba(0,0,0,0.06)] ring-1 ring-zinc-100">

                <Image
                  src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${fw?.Icon?.data?.attributes?.url}`}
                  alt={fw?.Icon?.data?.attributes?.alternativeText}
                  className={`object-contain ${style.image_item} `}
                  loading="lazy"
                  width={100}
                  height={100}
                  unoptimized={true}
                />
              </div>
              <span dangerouslySetInnerHTML={{ __html: fw?.name }} className={`text-base tech-title ${style.tech_title}`}>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
