"use client";

import CountUp from "react-countup";
import Image from "next/image";
import style from "./StatsSection.module.css";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

interface Stat {
  id: number;
  StatValue: string;
  Label: string;
}

interface StatsSectionProps {
  data: {
    SectionTitle?: string | null;
    Stats: Stat[];
  };
}

export default function StatsSection({ data }: { data: StatsSectionProps["data"] }) {
  const { ref, inView } = useInView({ triggerOnce: true,threshold: 0.3 });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (inView) {
      setStartCount(true);
    }
  }, [inView]);

  const splitStat = (value:string) => {
  const match = value.trim().match(/^([+-]?\d*\.?\d+)\s*(.*)$/);

  return {
    number: match?.[1] ?? "",
    suffixExtra: match?.[2].trim() ?? ""
  };
};

  if (!data?.Stats?.length) return null;

  return (
    <section
      ref={ref}
      className={`${style.stats_section} text-black px-4 md:py-8  lg:py-16`}
    >
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-4 md:grid-cols-2 xl:grid-cols-4  gap-3 lg:gap-0 divide-x divide-y md:divide-y-0 overflow-hidden px-0 md:px-4 lg:px-4">
        {data.Stats.map((stat, index) => {
          const { id, StatValue, Label } = stat;
          const parsedValue = parseFloat(splitStat(StatValue).number);
          const hasPlus = StatValue.includes("+");

          return (
            <div
              key={id}
              className={`${style.stats_block} ${style.card} col-span-2  md:col-span-1 bg-white lg:col-span-1 px-3 pb-4 md:px-6 md:pb-8 flex flex-col justify-end text-left ${
                index < data.Stats.length - 1 ? style.add_border : ""
              }`}
            >
              <div
                className={`text-4xl md:text-7xl font-bold mb-2 ${style.vibrateText}`}
              >
                {startCount && (
                  <CountUp
                    end={parsedValue}
                    duration={4}
                    separator=","
                    //suffix={hasPlus ? "+" : "M"}
                    suffix={splitStat(StatValue).suffixExtra}
                    decimals={StatValue.includes(".") ? 1 : 0}
                  />
                )}
                
              </div>

              <div className={`${style.card_label_wrapper} text-sm md:text-base text-gray-800`}>
                <p className={style.card_label}>{Label}</p>
              </div>

              <div className={`${style.animatedImage}`}>
                <Image
                  src="/images/services/stats_section/speaker.svg"
                  alt="Megaphone"
                  width={300}
                  height={300}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
