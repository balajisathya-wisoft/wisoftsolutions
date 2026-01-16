

import Image from "next/image";
import styles from "./CaseStudyHeader.module.css";

interface Props {
    title: string;
    category: string;
    banner: string;
}

export default function CaseStudyHeader({ title, category, banner }: Props) {
    return (
        <section className={`${styles.wrapper} w-full py-6 md:py-8  xl:py-16`}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
                <h1 className={`${styles.banner_main_text} text-white text-4xl font-semibold mb-2`}>{title}</h1>
                <p className="text-[#9CA3AF] text-lg mb-8">{category}</p>
                <div className="w-full overflow-hidden rounded-xl border border-white/10">
                    <Image
             
                        src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${banner}`}
                        alt={title}
                        width={100}
                        height={50}
                        className={styles.featuredImage}
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
