"use client";

import React from "react";
import style from "./BenefitsSection.module.css";

interface BenefitItem {
  id: number;
  Item: string;
}

interface BenefitsSectionProps {
  data: {
    title: string;
    Benefitsitems: BenefitItem[];
  };
}

export default function BenefitsSection({ data }: BenefitsSectionProps) {
  return (
    <section className={`py-20 text-white ${style.wrapper}`}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">{data.title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.Benefitsitems.map((item) => (
            <div
              key={item.id}
              className={`${style.benafitsItem} bg-[#141422] rounded-md p-10 flex items-center justify-center text-center shadow-md hover:shadow-lg transition`}
            >
              <p className="font-semibold text-sm md:text-base leading-snug whitespace-pre-line">
                {item.Item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
