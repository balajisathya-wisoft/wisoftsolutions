

export const dynamic = 'force-dynamic';

import HeroSection from "@/components/banner/BlogListingBanner/HeroSection";
import { getPageDataBundle } from "@/lib/api/blog";


import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {

  const data = await getPageDataBundle("blog");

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
  params: { slug: string };
  searchParams: Promise<{ page?: string; pageSize?: string }>;
};



export default async function BlogPage({ params, searchParams }: PageProps) {

  const { slug } = params;

  const pageParams = await searchParams;
  const page = Math.max(1, Number(pageParams.page ?? 1));
  const pageSize = Math.max(1, Number(pageParams.pageSize ?? 6));

  const data = await getPageDataBundle(slug, page, pageSize);


  const seo = data?.blog_page_data?.attributes?.content.find(
    (item: any) => item.__component === "seo.seo-fields"
  );
  const schemaData = seo?.Schema;

  const blogPageData = data?.blog_page_data.attributes.content[0].Content;
  const blogsData = data?.blogs;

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
      <HeroSection data={blogPageData} blogsData={blogsData} />
    </>
  );
}
