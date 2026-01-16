export const dynamic = 'force-dynamic';


import HeroSection from "@/components/banner/BlogCategorySingleBlogListingBanner/HeroSection";
import { BlogPreviewSection } from "@/components/services/BlogPreviewSection/BlogPreviewSection";
import { getCategoriesDetailsPageDataBundle } from "@/lib/api/blog";

import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";


export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {

  const resolvedParams = await params;

  const data = await getCategoriesDetailsPageDataBundle(resolvedParams.slug);

  const seo = data?.blog_single_page_data.attributes.SEO;

  const image = seo?.OGImage?.data?.attributes === undefined ? data?.blog_single_page_data?.attributes?.FeaturedImage?.data?.attributes : seo?.OGImage?.data?.attributes;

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
      url: `${SITE_URL}/blog/${resolvedParams?.slug}`,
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

export default async function BlogPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const data = await getCategoriesDetailsPageDataBundle(slug);
  
  const seo = data?.blog_single_page_data?.attributes?.SEO;
  const blogTitle = data?.blog_single_page_data?.attributes?.Title;

  const schemaData = seo?.Schema;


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
        "name": "Blog",
        "item": `${SITE_URL}/blog/`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": blogTitle,
        "item": `${SITE_URL}/blog/${slug}`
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
  
      <HeroSection data={{ title: data?.blogs?.data?.Name === undefined ? "Category" : data?.blogs?.data?.Name, subTitle: "" }} blogsData={data?.blogs.data.blogs} />
     
    </>
  );
}
