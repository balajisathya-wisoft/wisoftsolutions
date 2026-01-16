'use client';

import Image from 'next/image';
import styles from './CTATeamSection.module.css';
import { CtaButton } from '@/components/ui/CTAButton/CtaButton';

type CTATeamSectionData = {
  Headline: string;
  CTALabel: string;
  CTAURL: string;
  Illustration: {
    url: string;
    alternativeText: string | null;
  };
};

type Props = {
  data: CTATeamSectionData;
};

export default function CTATeamSection({ data }: Props) {
  return (
    <section className={`${styles.wrapper} relative text-white text-center pt-10 pb-5 md:py-20 lg:py-20 overflow-hidden`}>
      <div className='xl:max-w-6xl 2xl:max-w-7xl mx-auto mx-auto px-6'>
        <div className="relative z-10">
          <h2
            className=" font-semibold leading-tight mb-6"
            dangerouslySetInnerHTML={{ __html: data.Headline }}
          />

          <CtaButton text={data.CTALabel} href={data.CTAURL} className="cta-button" />
        </div>

        {/* Illustration - behind or below */}
        {data.Illustration?.url && (
          <div className="mt-12 relative z-0">
            <Image
              src={process.env.NEXT_PUBLIC_STRAPI_API_BASE + data.Illustration.url}
              alt={data.Illustration.alternativeText || 'Team Illustration'}
              width={1200}
              height={600}
              className="mx-auto object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
}
