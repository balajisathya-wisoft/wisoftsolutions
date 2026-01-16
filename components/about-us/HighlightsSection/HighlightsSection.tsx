'use client';

import React from 'react';
import Image from 'next/image';

interface HighlightsSectionProps {
  data: any; 
}

const HighlightsSection: React.FC<HighlightsSectionProps> = ({ data }) => {
  if (!data) return null;

  const {
    tagLine,
    title,
    description,
    ctaText,
    ctaLink,
    FeaturedImage,
  } = data;

  const image = FeaturedImage?.data?.attributes;
  const imageUrl = image?.url ? (image.url.startsWith('http') ? image.url : `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${image.url}`) : '';
  const imageAlt = image?.alternativeText || 'Highlights image';

  return (
    <section className="bg-[#0F111C] text-white py-20 px-4 md:px-16">
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Text Block */}
        <div className="flex-1">
          {tagLine && <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">{tagLine}</p>}
          {title && (
            <h2
              className="text-3xl md:text-5xl font-bold leading-tight mb-6"
              dangerouslySetInnerHTML={{ __html: title }}
            />
          )}
          {description && <p className="text-lg text-gray-300 mb-8">{description}</p>}
          {ctaText && ctaLink && (
            <a
              href={ctaLink}
              className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-medium px-6 py-3 rounded-xl transition"
            >
              {ctaText}
            </a>
          )}
        </div>

        {/* Image Block */}
        {imageUrl && (
          <div className="flex-1">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={imageUrl}
                alt={imageAlt}
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HighlightsSection;
