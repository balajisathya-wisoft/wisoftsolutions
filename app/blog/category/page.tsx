

export const dynamic = 'force-dynamic';

import HeroSection from "@/components/banner/BlogCategoriesListingBanner/HeroSection";
import { getCategoryPageDataBySlug } from "@/lib/api/blog";
import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {

  const data = await getCategoryPageDataBySlug("category");

  const seo = data?.blog_page_data?.attributes?.content.find(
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

export default async function AboutUs({ params, searchParams }: PageProps) {
  const { slug } = params;

  const page = Math.max(1, Number(searchParams.page ?? 1));
  const pageSize = Math.max(1, Number(searchParams.pageSize ?? 6));

  const data = await getCategoryPageDataBySlug(slug, page, pageSize);

  const seo = data?.blog_page_data?.attributes?.content.find(
    (item: any) => item.__component === "seo.seo-fields"
  );

  const categoryPageData = data?.blog_page_data.attributes.content[0].Content;
  const categories = data?.categories;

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
      <HeroSection data={categoryPageData} categories={categories} />
    </>
  );
}
