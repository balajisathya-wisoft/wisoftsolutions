import styles from "./CaseStudyTextBlock.module.css"
interface Props {
    title: string;
    content: string;
    showDivider?: boolean;
    borderBottom?: boolean;
    borderTop?: boolean;
}

export default function CaseStudyTextBlock({ title, content, showDivider = true, borderBottom = false, borderTop = false }: Props) {
    return (
        <section className={`${styles.wrapper}   ${borderBottom === true ? styles.border_bottom : ""} ${borderTop === true ? styles.border_top : ""}  w-full py-8 md:py-8 xl:py-0`}>
            <div className={`${styles.grid_Wrapper} xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 `}>
                <div className={`grid ${styles.grid_main} grid-cols-1 md:grid-cols-1 xl:grid-cols-2 items-stretch `}>
                    
                    <h2 className={`${styles.main_heading} text-white text-2xl md:text-3xl leading-snug`}>
                        {title}
                    </h2>

                    <div
                        className={` ${styles.description} text-[#D1D5DB] text-base leading-relaxed space-y-4`}
                        dangerouslySetInnerHTML={{ __html: content }}
                    />
                </div>
            </div>
        </section>
    );
}
