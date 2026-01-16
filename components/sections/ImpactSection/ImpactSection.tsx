'use client';

import Image from 'next/image';
import style from './ImpactSection.module.css'
import { CtaButton } from '@/components/ui/CTAButton/CtaButton';

type Stat = { Value: string; Label: string };

type ImpactData = {
    Title: string;
    Description: string;
    CTALabel: string;
    CTAURL: string;
    Highlights: Stat[];
    BackgroundWord: string;
};

type Props = {
    data: ImpactData;
};

export default function ImpactSection({ data }: Props) {
    const {
        Title,
        Description,
        CTALabel,
        CTAURL,
        Highlights,
        BackgroundWord,
    } = data;
   

    return (
        <section className={`${style.wrapper}  text-white relative pb-0 py-20 md:py-20 lg:pb-8  lg:py-40 overflow-hidden`} >
            {/* Stats */}
            <Image src="/images/home/ImpactSection/wisoft-w.png" alt="wisoft" className={style.wisoft_w} width={100} height={100} />

            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-12 md:grid-cols-12 text-center lg:gap-8 mb-10 md:mb-10 lg:mb-30 px-4 md:px-0 lg:px-4">

                {Highlights.map((item: any, idx) => (
                    <div className={`${style.highlights_wrapper} col-span-4 lg:col-span-2 lg:text-left`} key={idx}>
                        <p className="text-3xl font-bold text-[#00AEEF]">{item.value}</p>
                        <p className="mt-2">{item.label}</p>
                    </div>
                ))}
            </div>

            {/* Main Text + CTA */}
            <div className="xl:max-w-5xl 2xl:max-w-6xl mx-auto text-left px-6 relative z-10 mb-10 md:mb-10 lg:mb-15">
                <h2 className="text-2xl md:text-3xl font-bold leading-snug mb-6">
                    {Title}
                </h2>
                <p className="text-gray-300 leading-relaxed mb-6">{Description}</p>

                <CtaButton text={CTALabel} href={CTAURL} className="cta-button" />
            </div>

            {/* Large Background Text */}

            <div className={style.marqueeContainer}>
                <div className={style.marqueeTrack}>
                    <span className={style.marqueeText}>{BackgroundWord}</span>
                    <span className={style.marqueeText}>{BackgroundWord}</span>
                </div>
            </div>
        </section>
    );
}
