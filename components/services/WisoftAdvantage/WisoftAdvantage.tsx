'use client';

import styles from './WisoftAdvantage.module.css';

interface AdvantageItem {
    text: string;
}

interface WisoftAdvantageProps {
    data: {
        title: string;
        columnLayout: 'one-column' | 'two-column';
        advantages: any;
        id:number;
    }
}
export default function WisoftAdvantage({ data }: { data: WisoftAdvantageProps["data"] }) {


    if(data?.advantages?.length == 0 || data?.advantages == undefined) {
        return (<></>)
    }

    return (
        <section className={`${styles.wrapper} text-white px-4 py-10 md:py-0 lg:py-0 `} >
            <div className={`xl:max-w-6xl 2xl:max-w-7xl mx-auto mb-10 px-4`}>
                <h2 className={`${styles.title} text-start`}>{data?.title}</h2>
            </div>
            <div className={`xl:max-w-6xl 2xl:max-w-7xl mx-auto grid ${data?.columnLayout === 'one-column' ? "md:grid-cols-1 lg:grid-cols-1" : "md:grid-cols-2 lg:grid-cols-2"} items-center gap-5`}>
                {data?.advantages.map((item: any, index: number) => (
                    <div key={index} className={styles.item}>
                        <span className={styles.icon}>▶</span>
                        <p className={styles.text}>{item?.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
