'use client';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import Image from 'next/image';

import styles from './faqSection.module.css';

type FaqItem = {
    id: number;
    Question: string;
    Answer: string;
};

type FaqSectionProps = {
    title: string;
    faqs: FaqItem[];
    image: string;
};

export function FaqSection({ title, faqs, image }: FaqSectionProps) {

    return (
        <section className={`${styles.faq_section} pt-10 pb-25 md:py-25 lg:py-25  text-white`}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start px-4 md:px-4 lg:px-4">
                <div className="hidden md:hidden xl:flex justify-center h-full w-full">
                    <Image
                        src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${image}`}
                        alt="FAQ Icon"
                        width={600}
                        height={300}
                        className="animate-pulse object-contain"
                    />
                </div>

                <div className='md:col-span-3  xl:col-span-2'>
                    <h2 className="text-3xl font-semibold mb-8 py-2">{title}</h2>

                    <Accordion type="multiple" className="space-y-4">
                        {faqs.map((faq) => (
                            <AccordionItem
                                key={faq.id}
                                value={`faq-${faq.id}`}
                                className={` border-0  overflow-hidden relative ${styles.accordin_item}` }
                            >
                                <AccordionTrigger className={` "px-0 bg-[#1E1E1E] rounded-xl py-2 px-4 text-left hover:no-underline"`}>
                                    <div className="flex items-center">
                                        <div className="w-2 h-10  mr-4" />
                                        <span>{faq.Question}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-6 pb-4 text-gray-300">
                                    <div className='py-5' dangerouslySetInnerHTML={{ __html: faq.Answer }} />
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
