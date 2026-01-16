export const dynamic = 'force-dynamic';

import HeroSection from "@/components/banner/CaseStudyListingBanner/HeroSection";
import { getPageDataBundle } from "@/lib/api/case-study";
import TestimonialsSlider from "@/components/sections/TestimonialsSlider/TestimonialsSlider";


import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {

  const data = await getPageDataBundle("case-studies");

  const seo = data?.case_study_page_data?.attributes?.content.find(
    (item: any) => item.__component === "seo.seo-fields"
  );

  const image = seo?.OGImage?.data?.attributes;

  return {
    title: seo?.MetaTitle,
    description: seo?.MetaDescription || "",
    robots: seo?.SearchEnginesIndexing === false ? "noindex" : "index,follow",
    alternates: {
      canonical: seo?.CanonicalURL,
    },
    openGraph: {
      title: seo?.OGTitle || seo?.MetaTitle,
      description: seo?.OGDescription || seo?.MetaDescription,
      url: `${SITE_URL}/case-studies`,
      type: "website",
      images: image?.url
        ? [
          {
            url: `${API_BASE_URL}${image.url}`,
            width: image.width,
            height: image.height,
            alt: image.alternativeText,
          },
        ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.OGTitle || seo?.MetaTitle,
      description: seo?.OGDescription || seo?.MetaDescription,
      images: image?.url ? [`${API_BASE_URL}${image.url}`] : [],
    },
  };
}

type Params = Promise<{ slug: string }>;

export default async function AboutUs({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;

  const data = await getPageDataBundle(slug);

  const seo = data?.case_study_page_data?.attributes?.content.find(
    (item: any) => item.__component === "seo.seo-fields"
  );
  const schemaData = seo?.Schema;

  const caseStudyPageData = data?.case_study_page_data.attributes.content[0];
  const caseStudiesData = data?.case_studies;

   const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Case Studies",
        "item": `${SITE_URL}/case-studies/`
      }
    ]
  };


  return (
    <>
      <Script
        id="about-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: schemaData }}
      />

      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <HeroSection data={caseStudyPageData} blogsData={caseStudiesData} />
      {/* <TestimonialsSlider data={blogsData} /> */}
    </>
  );
}
