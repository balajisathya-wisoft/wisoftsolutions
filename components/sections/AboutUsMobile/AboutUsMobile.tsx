'use client';

import Image from "next/image";
import Link from "next/link";

interface AboutUsProps {
    AboutUs: {
        Headline: string;
        Description: string;
        CTAButtonLabel: string;
        CTAButtonURL: string;
        LogoText: string;
        FeaturedImage: {
            data: {
                attributes: {
                    url: string;
                    alternativeText?: string;
                };
            };
        };
        LogoImage: {
            data: {
                attributes: {
                    url: string;
                    alternativeText?: string;
                };
            };
        };
    };
}

export default function AboutUsMobile({ AboutUs }: { AboutUs: AboutUsProps['AboutUs'] }) {



    const headlineHTML = AboutUs.Headline.replace(/<br\s*\/?>/gi, "<br/>");

    return (
        <section className="block  bg-[#0e0d1c] text-white px-5 py-10">
            {/* Heading */}
            <h2 className="text-2xl font-semibold mb-4">About Us</h2>

            {/* Image */}
            <div className="w-full rounded-md overflow-hidden mb-6">
                <Image
                     src={process.env.NEXT_PUBLIC_STRAPI_API_BASE + AboutUs.FeaturedImage.data.attributes.url}
                    alt="About Us"
                    width={500}
                    height={300}
                    className="object-cover w-full h-auto rounded-md"
                />
            </div>

            {/* Headline */}
            <h2
                className={` text-white text-3xl sm:text-5xl font-light leading-tight pr-10`}
                dangerouslySetInnerHTML={{ __html: headlineHTML }}
            />

            {/* Description */}
            <p className="text-gray-300 text-sm leading-relaxed mb-6">{AboutUs.Description}</p>

            {/* CTA */}
            <Link
                href={AboutUs.CTAButtonURL}
                className="inline-block bg-[#008BCE] text-white text-sm px-5 py-3 rounded-md"
            >
                {AboutUs.CTAButtonLabel}
            </Link>
        </section>
    );
}
