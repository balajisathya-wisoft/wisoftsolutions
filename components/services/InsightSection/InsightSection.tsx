import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import style from "./InsightSection.module.css"

interface InsightSectionProps {
  data: {
    MainHeading: string;
    MainText: string;
    ButtonText: string;
    ButtonLink: string;
    FeaturedImage?: {
      data: {
        attributes: {
          url: string;
          width: number;
          height: number;
        };
      };
    };
  };
}

export default function InsightSection({ data }: { data: InsightSectionProps["data"] }) {
  const imageUrl = data?.FeaturedImage?.data?.attributes?.url
    ? `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${data.FeaturedImage.data.attributes.url}`
    : null;

  return (
    <section className={`${style.insight_section} text-white  py-20`} >
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 items-center gap-12 px-4">
        {/* Text Block */}
        <div className="md:col-span-2 lg:col-span-2">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight" dangerouslySetInnerHTML={{ __html: data.MainHeading }} />

          <div
            className="text-base text-gray-300 space-y-4 mb-6"
            dangerouslySetInnerHTML={{ __html: data.MainText }}
          />

          {data.ButtonText && (
             <CtaButton text={data.ButtonText} href={data.ButtonLink} className="cta-button" />
          )}
        </div>

        {/* Image Block */}
        {imageUrl && (
          <div className="flex justify-center md:justify-end">
            <Image
              src={imageUrl}
              alt="Insight Visual"
              width={data?.FeaturedImage?.data.attributes.width}
              height={data?.FeaturedImage?.data.attributes.height}
              className="max-w-full h-auto"
              unoptimized
            />
          </div>
        )}
      </div>
    </section>
  );
}
