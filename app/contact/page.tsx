export const dynamic = 'force-dynamic';

import HeroSection from "@/components/banner/ContactUs/HeroSection";
import LocationsSection from "@/components/contact-us/LocationsSection/LocationsSection";
import { getContactUsBundle } from "@/lib/api/contact-us";
import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {

  const data = await getContactUsBundle("contact-us");

  const seo = data?.contact_us.attributes.content?.find(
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
      url: `${SITE_URL}/contact`,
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

export default async function ServicesPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;


  const data = await getContactUsBundle(slug);

  const seo = data?.contact_us?.attributes?.content?.find(
    (item: any) => item.__component === "seo.seo-fields"
  );
  const schemaData = seo?.Schema;

  const locations = data?.contact_us.attributes.content[0].OfficeLocations;
  const contactBanner = data?.contact_us.attributes.content[0].ContactBanner;
  const imageUrl = process.env.NEXT_PUBLIC_STRAPI_API_BASE + contactBanner.coverImage.data.attributes.url;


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
        "name": "Contact",
        "item": `${SITE_URL}/contact/`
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
      <HeroSection data={contactBanner} />
      <LocationsSection locations={locations} imageUrl={imageUrl} />
    </>
  );
}
