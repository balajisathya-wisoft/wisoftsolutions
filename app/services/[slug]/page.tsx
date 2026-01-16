export const dynamic = 'force-dynamic';

import BrandTransformations from "@/components/sections/BrandTransformations/BrandTransformations";
import { BlogPreviewSection } from "@/components/services/BlogPreviewSection/BlogPreviewSection";
import CaseStudySection from "@/components/services/CaseStudySection/CaseStudySection";
import ClientLogoSlider from "@/components/services/ClientLogoSlider/ClientLogoSlider";
import DifferentiatorSection from "@/components/services/DifferentiatorSection/DifferentiatorSection";
import { FaqSection } from "@/components/services/FaqSection/FaqSection";
import HeroSection from "@/components/services/HeroSection/HeroSection";
import InsightSection from "@/components/services/InsightSection/InsightSection";
import ServiceAccordionSection from "@/components/services/ServiceAccordionSection/ServiceAccordionSection";
import StatsSection from "@/components/services/StatsSection/StatsSection";
import { TestimonialsSection } from "@/components/services/TestimonialsSection/TestimonialsSection";
import WisoftAdvantage from "@/components/services/WisoftAdvantage/WisoftAdvantage";
import { getServiceBundle } from "@/lib/api/services";
import { API_BASE_URL, SITE_URL } from "@/lib/config";
import { Metadata } from 'next';
import Script from "next/script";
import WebExpertiseGrid from "@/components/services/WebExpertiseGrid/WebExpertiseGrid";
import FrameworksGrid from "@/components/services/FrameworksGrid/FrameworksGrid";
import ListWithMedia from "@/components/services/ListWithMedia/ListWithMedia";
import ProcessSection from "@/components/services/ProcessSection/ProcessSection";
import LocalSeoNarrativeSection from "@/components/services/LocalSeoNarrativeSection/LocalSeoNarrativeSection";
import LocalServiceHighlights from "@/components/services/LocalServiceHighlights/LocalServiceHighlights";
import LocalSeoIntroSection from "@/components/services/LocalSeoIntroSection/LocalSeoIntroSection";



export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {

  const { slug } = await params;

  const { service } = await getServiceBundle(slug);

  const seo = service?.attributes?.SEO;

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
      url: `${SITE_URL}/services/${params.slug}`,
      type: "website",
      images: image?.url
        ? [
          {
            url: `${API_BASE_URL}${image.url}`,
            width: image?.width,
            height: image?.height,
            alt: image?.alternativeText,
          },
        ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.OGTitle || seo?.MetaTitle,
      description: seo?.OGDescription || seo?.MetaDescription,
      images: image?.url ? [`${API_BASE_URL}${image?.url}`] : [],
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

  const data = await getServiceBundle(slug);


  const serviceTitle = data?.service?.attributes?.Title;

  const seo = data?.service?.attributes?.SEO;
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
        "name": "Service",
        "item": `${SITE_URL}/services/`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": serviceTitle,
        "item": `${SITE_URL}/services/${slug}/`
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

      {data?.service?.attributes?.IsThisSubServicePage === true &&
        <>
          {data?.service?.attributes?.NarrativeSectionContent && (
            <LocalSeoNarrativeSection serviceTitle={serviceTitle} data={data?.service?.attributes?.NarrativeSectionContent} />
          )}

          {data?.clients && (
            <ClientLogoSlider clients={data?.clients} />
          )}

          {data?.service?.attributes?.HighlightsBoxContent && (
            <LocalServiceHighlights data={data?.service?.attributes?.HighlightsBoxContent} />
          )}

          {data?.service?.attributes?.NarrativeSectionContentTwo && (
            <LocalSeoIntroSection data={data?.service?.attributes?.NarrativeSectionContentTwo} />
          )}

           {data?.service?.attributes?.FaqSection?.FAQs && (
            <FaqSection
              title={data?.service?.attributes?.FaqSection?.Title}
              faqs={data?.service?.attributes?.FaqSection?.FAQs}
              image={data?.service?.attributes?.FaqSection?.FeaturedImage?.data?.attributes?.url || ""}
            />
          )}
        </>
      }



      {data?.service?.attributes?.IsThisSubServicePage === false &&
        <>
          {data?.service?.attributes?.HeroSection && (
            <HeroSection data={data?.service.attributes.HeroSection} />
          )}


          {data?.service?.attributes?.InsightSection && (
            <InsightSection data={data?.service.attributes.InsightSection} />
          )}

          {data?.service?.attributes?.AdvantagesSection && (
            <WisoftAdvantage data={data?.service?.attributes?.AdvantagesSection} />
          )}

          {data?.service?.attributes?.StatsSection && (
            <StatsSection data={data?.service.attributes.StatsSection} />
          )}

          {data?.service?.attributes?.ExpertiseSection &&
            <ListWithMedia
              data={data?.service?.attributes?.ExpertiseSection}
            />
          }

          {data?.service?.attributes?.ProcessStep && (
            <ProcessSection data={data?.service?.attributes?.ProcessStep} />
          )}

          {data?.service?.attributes?.OurExpertise && (
            <WebExpertiseGrid data={data.service.attributes.OurExpertise} />
          )}

          {data?.service?.attributes?.frameworksSection && (
            <FrameworksGrid items={data.service.attributes.frameworksSection} />
          )}

          {data?.service?.attributes?.ServiceAccordion?.Items && (
            <ServiceAccordionSection
              title={data?.service?.attributes?.ServiceAccordion?.SectionTitle}
              intro={data?.service?.attributes?.ServiceAccordion?.IntroText}
              items={data?.service?.attributes?.ServiceAccordion?.Items}
            />
          )}

          {data?.service?.attributes?.ExperienceBanner && (
            <BrandTransformations data={data?.service?.attributes?.ExperienceBanner} padding_bottom={"xl:pb-10"} />
          )}

          {data?.service?.attributes?.DifferentiatorSection?.Items && (
            <DifferentiatorSection
              title={data?.service?.attributes?.DifferentiatorSection?.SectionTitle}
              description={data?.service?.attributes?.DifferentiatorSection?.Description}
              items={data?.service?.attributes?.DifferentiatorSection?.Items}
            />
          )}

          {data?.service?.attributes?.CaseStudySection?.case_studies?.data && (
            <CaseStudySection
              title={data?.service?.attributes?.CaseStudySection?.SectionTitle}
              items={
                data?.service?.attributes?.CaseStudySection?.case_studies?.data.map((cs: any) => ({
                  id: cs?.id,
                  Title: cs?.attributes.Title,
                  Excerpt: cs?.attributes.Excerpt,
                  ReadMoreLink: cs?.attributes.ReadMoreLink,
                  GalleryImages: cs?.attributes.GalleryImages,
                  CoverImage: cs?.attributes.CoverImage,
                  Slug: cs?.attributes.Slug,
                }))
              }
            />
          )}

          {data?.service?.attributes?.ServiceTestimonials && (
            <TestimonialsSection data={data?.service?.attributes?.ServiceTestimonials} />
          )}

          {data?.blogs && (
            <BlogPreviewSection blogs={data?.blogs} />
          )}

          {data?.service?.attributes?.FaqSection?.FAQs && (
            <FaqSection
              title={data?.service?.attributes?.FaqSection?.Title}
              faqs={data?.service?.attributes?.FaqSection?.FAQs}
              image={data?.service?.attributes?.FaqSection?.FeaturedImage?.data?.attributes?.url || ""}
            />
          )}
        </>
      }

    </>
  );
}
