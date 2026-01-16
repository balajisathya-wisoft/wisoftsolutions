'use client'

import Image from 'next/image'
import styles from './ServicesLayoutShell.module.css';

export default function CustomGridLayout() {
    return (
        <section className={styles.wrapper}>
            <div className='py-20'>
                <div className="grid grid-cols-2 gap-0 auto-rows-auto bg-gradient-to-br border-white/10 ">
                    {/* Title Row */}
                    <div className="col-span-2 bg-white/5 rounded flex items-center justify-center text-center shadow-lg">
                        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto py-10">
                            <h1 className={`${styles.main_background_text} text-white text-4xl font-semibold tracking-wide`}>
                                Services
                            </h1>
                        </div>
                    </div>

                    {/* Image + Title Row */}
                    <div className="col-span-2 bg-white/5 rounded shadow-lg text-white h-60 border-t  border-r border-white/50">
                        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full w-full">
                            <div className="grid grid-cols-2 gap-0 h-full w-full">
                                <div className="flex items-end justify-center flex-col pr-20 border-r border-r-white/50 ">
                                    <h2 className={`${styles.main_title} text-white  text-right leading-snug px-4`}>
                                        Digital Marketing <br /> Services
                                    </h2>
                                </div>
                                <div className="relative">
                                    <div className={styles.imageWrapper}>
                                        <Image
                                            src="/images/mock/sample.png"
                                            alt="VR team working"
                                            width={700}
                                            height={300}
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description + Button Row */}
                    <div className="col-span-2 bg-white/5 rounded shadow-lg text-white  h-60 border-t border-b border-r border-white/50">
                        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full w-full">
                            <div className="grid grid-cols-2 gap-0 h-full w-full">
                                <div className="flex items-center justify-center border-r border-r-white/50">

                                </div>
                                <div className="flex items-center justify-start px-6">
                                    <div className="flex flex-col items-left justify-center gap-5 h-full pl-18">

                                        <div className="content">
                                            <p className="text-white ">
                                                At Wisoft Solutions, we don’t just offer services; we deliver digital marketing
                                                solutions that resonate with the unique pulse of your business.
                                            </p>
                                        </div>
                                        <div className="btn">
                                            <button className="bg-[#008BCE] hover:bg-[#00a2e5] text-white px-6 py-3 lg:py-4  rounded-md text-sm">
                                                View More Works
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}
