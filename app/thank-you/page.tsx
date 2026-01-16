import { AnimatedThankYou } from "@/components/thankyou/AnimatedThankYou";

import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import { getPageDataBundle } from "@/lib/api/thank-you";
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {

  const data = await getPageDataBundle("thank-you");

  const seo = data?.page_data?.attributes?.content?.find(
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
      url: `${SITE_URL}/thank-you`,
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

export default async function ThankYouPage() {

  const data = await getPageDataBundle("thank-you");

  const seo = data?.page_data?.attributes?.content?.find(
    (item: any) => item.__component === "seo.seo-fields"
  );
  const schemaData = seo?.Schema;


  return (
    <>
      <Script
        id="about-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: schemaData }}
      />
      <AnimatedThankYou />
    </>

  );
};
