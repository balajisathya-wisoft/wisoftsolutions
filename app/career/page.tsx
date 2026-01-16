

export const dynamic = 'force-dynamic';

import HeroSection from "@/components/banner/CareersListingBanner/HeroSection";
import { getCareerSingleDetailsBundle, getJobsAndDepartmentsDataBundle, getPageDataBundle } from "@/lib/api/career";

import missionData from "../../lib/data/career.json";
import statisticsData from "../../lib/data/careersStats.json";


import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";
import MissionSection from "@/components/careers/MissionSection/MissionSection";
import StatisticsSection from "@/components/careers/StatisticsSection/StatisticsSection";

export async function generateMetadata(): Promise<Metadata> {

  const data = await getPageDataBundle("career");

  const seo = data?.career_page_data?.attributes?.content.find(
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
      url: `${SITE_URL}/blog`,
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

type PageProps = {
  params: any;
  searchParams: any;
};

type Params = Promise<{ slug: string }>;

export default async function Career({ params, searchParams }: PageProps) {

  const { slug } = params;

  const page = Math.max(1, Number(searchParams.page ?? 1));
  const pageSize = Math.max(1, Number(searchParams.pageSize ?? 6));

  const data = await getPageDataBundle(slug, page, pageSize);

  const JobsAndDepartments = await getJobsAndDepartmentsDataBundle(slug);

  const seo = data?.career_page_data?.attributes?.content.find(
    (item: any) => item.__component === "seo.seo-fields"
  );
  const schemaData = seo?.Schema;

  const CareerPageData = data?.career_page_data?.attributes?.content[0];


  const CareerPostsData = data?.carees_post;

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
        "name": "Author",
        "item": `${SITE_URL}/blog/`
      }
    ]
  };

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <HeroSection data={CareerPageData} blogsData={CareerPostsData} JobsAndDepartments={JobsAndDepartments} />

    </>
  );
}
