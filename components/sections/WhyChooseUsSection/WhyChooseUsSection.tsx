'use client';

import Image from "next/image";
import styles from "./WhyChooseUs.module.css";

interface ReasonItem {
    id: number;
    Title: string;
    Description: string;
    Icon: {
        url: string;
        alternativeText?: string;
    };
}

interface WhyChooseUsProps {
    whyChooseUs: {
        SectionTitle: string;
        Reasons: ReasonItem[];
    };
}

export default function WhyChooseUsSection({ whyChooseUs }: WhyChooseUsProps) {
    const titleHTML = whyChooseUs.SectionTitle.replace(/<br\s*\/?>/gi, "<br />");

    const card1 = whyChooseUs.Reasons[0];
    const card7 = whyChooseUs.Reasons[5];
    const middleCards = whyChooseUs.Reasons.slice(1, 5);

    return (
        <section className={`${styles.wrapper} py-20 px-4 relative overflow-x-hidden `} >

            <div className={`${styles.ballGlow} hidden md:block lg:block`}></div>

            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto lg:px-4">

                <h2
                    className={` text-white text-3xl sm:text-4xl font-semibold text-left mb-16 leading-tight`}
                    dangerouslySetInnerHTML={{ __html: titleHTML }}
                />


                <div className={`${styles.card_wrapper} flex flex-col md:flex-col xl:flex-col 2xl:flex-row gap-8 justify-center items-center md:items-center lg:items-center`}>

                    <div className="flex-1 flex justify-center lg:justify-end">
                        <WhyChooseCard item={card1} />
                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
                        {middleCards.map((item) => (
                            <WhyChooseCard key={item.id} item={item} />
                        ))}
                    </div>


                    <div className="flex-1 flex justify-center lg:justify-start">
                        <WhyChooseCard item={card7} />
                    </div>
                </div>
            </div>
        </section>
    );
}


function WhyChooseCard({ item, highlight = false }: { item: ReasonItem; highlight?: boolean }) {

    return (
        <div
            className={`${styles.card} ${highlight ? styles.cardHighlight : ""
                } bg-gradient-to-b from-[#101525] to-[#0e0d1c] text-white  p-6 w-full max-w-sm border  hover:shadow-lg transition-all duration-300`}
        >
            <div className={styles.card1}>
                <div className="flex items-center gap-4 mb-4 relative">

                    <div className={styles.icon_wrapper} >
                        <Image
                            src={process.env.NEXT_PUBLIC_STRAPI_API_BASE + item?.Icon?.url}
                            alt={item?.Icon?.alternativeText || item?.Title}
                            width={40}
                            height={40}
                            className={`${styles.icon_image} "object-contain"`}
                        />

                    </div>


                </div>
                <h3 className="text-lg font-semibold pb-3">{item?.Title}</h3>
                <p className="text-sm text-gray-300">{item?.Description}</p>

            </div>


        </div>
    );
}
