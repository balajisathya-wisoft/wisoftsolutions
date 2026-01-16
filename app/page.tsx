export const dynamic = 'force-dynamic';
import HeroSection from "@/components/banner/HeroSection/HeroSection";
import AboutUsSection from "@/components/sections/AboutUs/AboutUsSection";
import AnimatedServiceSection from "@/components/sections/AnimatedServiceSection/AnimatedServiceSection";
import BrandTransformations from "@/components/sections/BrandTransformationsNew/BrandTransformations";
import CaseStudiesGrid from "@/components/sections/CaseStudiesGrid/CaseStudiesGrid";
import CTATeamSection from "@/components/sections/CTATeamSection/CTATeamSection";
import ImpactSection from "@/components/sections/ImpactSection/ImpactSection";
import ServiceCarousel from "@/components/sections/ServiceCarousel/ServiceCarousel";
import TestimonialsSlider from "@/components/sections/TestimonialsSlider/TestimonialsSlider";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection/WhyChooseUsSection";
import { BlogPreviewSection } from "@/components/services/BlogPreviewSectionNew/BlogPreviewSection";
import ClientLogoSlider from "@/components/services/ClientLogoSlider/ClientLogoSlider";
import { FaqSection } from "@/components/services/FaqSection/FaqSection";
import { getHomePageMergedData } from "@/lib/api/home";
import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";



export async function generateMetadata(): Promise<Metadata> {

  const { homepage } = await getHomePageMergedData();

  const seo = homepage.SEO;

  const image = seo?.OGImage;

  return {
    title: seo?.MetaTitle,
    description: seo?.MetaDescription || "",
    robots: seo?.SearchEnginesIndexing === false ? "noindex" : "index,follow",
    alternates: {
      canonical: seo?.CanonicalURL,
      languages: JSON.parse(homepage?.SEO?.hreflangTags || '{}'),
    },
    openGraph: {
      title: seo?.OGTitle || seo?.MetaTitle,
      description: seo?.OGDescription || seo?.MetaDescription,
      url: `${SITE_URL}`,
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

export default async function HomePage() {

  const { homepage, clients, case_studies } = await getHomePageMergedData();

  const seo = homepage.SEO;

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
      }
    ]
  };

  return (<>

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

    <HeroSection data={homepage?.HeroSection} />
    <ClientLogoSlider clients={clients} />
    <CaseStudiesGrid data={case_studies} />
    <AnimatedServiceSection services={homepage?.Services?.serviceItems} />
    <ServiceCarousel services={homepage?.Services?.serviceItems} />
    <AboutUsSection AboutUs={homepage?.AboutUs} />
    <WhyChooseUsSection whyChooseUs={homepage?.whyChooseUs} />
    <BrandTransformations data={homepage?.BrandTransformations} />
    <TestimonialsSlider data={homepage?.Testimonials} />
    <ImpactSection data={homepage?.ImpactHighlights} />
    <CTATeamSection data={homepage?.CTATeamSection} />
    <BlogPreviewSection blogs={[]} />
    <FaqSection
      title={homepage?.FaqSection?.Title}
      faqs={homepage?.FaqSection?.FAQs}
      image={homepage?.FaqSection?.FeaturedImage?.url || ""}
    />
  </>
  );
}
