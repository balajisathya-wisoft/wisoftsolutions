export const dynamic = 'force-dynamic';

import MissionSection from "@/components/about-us/MissionSection/MissionSection";
import StatisticsSection from "@/components/about-us/StatisticsSection/StatisticsSection";
import HeroSection from "@/components/banner/AboutUs/HeroSection";
import { BlogPreviewSection } from "@/components/services/BlogPreviewSection/BlogPreviewSection";
import { getAboutUsBundle } from "@/lib/api/about-us";
import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";


export async function generateMetadata(): Promise<Metadata> {

  const data = await getAboutUsBundle("about-us");


  const seo = data?.about_us?.attributes?.content?.find(
    (item: any) => item.__component === "seo.seo-fields"
  );

  const image = seo?.OGImage?.data?.attributes;

  return {
    title: seo?.MetaTitle || "About Us",
    description: seo?.MetaDescription || "",
    robots: seo?.SearchEnginesIndexing === false ? "noindex" : "index,follow",
    alternates: {
      canonical: seo?.CanonicalURL,
    },
    openGraph: {
      title: seo?.OGTitle || seo?.MetaTitle,
      description: seo?.OGDescription || seo?.MetaDescription,
      url: `${SITE_URL}/about-us`,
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

export default async function AboutUs() {

  const data = await getAboutUsBundle("about-us");

  const seo = data?.about_us?.attributes?.content?.find(
    (item: any) => item.__component === "seo.seo-fields"
  );
  const schemaData = seo?.Schema;

  const contactBanner = data?.about_us.attributes.content[0].Banner;
  const highlightsData = data?.about_us.attributes.content[0]?.HighlightsSection;
  const missionData = data?.about_us.attributes.content[0].MissionSection;
  const statisticsData = data?.about_us.attributes.content[0].Statistics;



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
        "name": "About Us",
        "item": `${SITE_URL}/about-us`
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

      <HeroSection data={contactBanner} clients={data?.clients} highlights={highlightsData} />
      <MissionSection
        data={missionData}
      />
      <StatisticsSection data={statisticsData} />
      <BlogPreviewSection blogs={data?.blogs} />

    </>
  );
}
