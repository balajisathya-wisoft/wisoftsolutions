export const dynamic = 'force-dynamic';

import HeroSection from "@/components/banner/BlogSingleBanner/HeroSection";
import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader/CaseStudyHeader";
import CaseStudyImageGrid from "@/components/case-studies/CaseStudyImageGrid/CaseStudyImageGrid";
import CaseStudyTextBlock from "@/components/case-studies/CaseStudyTextBlock/CaseStudyTextBlock";
import { BlogPreviewSection } from "@/components/services/BlogPreviewSection/BlogPreviewSection";
import { CaseStudyPreviewSection } from "@/components/services/CaseStudyPreviewSection/CaseStudyPreviewSection";
import { getSingleBySlug } from "@/lib/api/case-study";
import { Metadata } from 'next';
import { API_BASE_URL, SITE_URL } from "@/lib/config";

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {

  const resolvedParams = await params;

  const data = await getSingleBySlug(resolvedParams.slug);

  const seo = data.case_study_single_data.attributes.SEO;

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

  const data = await getSingleBySlug(slug);

  const { Title, Category, FeaturedImage, CaseStudyTextBlocksOne, CaseStudyTextBlocksTwo, CaseStudiesGallery } = data?.case_study_single_data?.attributes;

  return (
    <>

      <CaseStudyHeader
        title={Title}
        category={Category}
        banner={FeaturedImage?.data?.attributes?.url}
      />
      {CaseStudyTextBlocksOne?.length >= 1 &&
        <CaseStudyTextBlock
          title={CaseStudyTextBlocksOne[0]?.title}
          content={CaseStudyTextBlocksOne[0]?.description}
          borderBottom={true}
          borderTop={true}
        />
      }
      {CaseStudyTextBlocksOne?.length >= 2 &&
        <CaseStudyTextBlock
          title={CaseStudyTextBlocksOne[1]?.title}
          content={CaseStudyTextBlocksOne[1]?.description}
          borderBottom={true}
          borderTop={false}
        />
      }

      {CaseStudyTextBlocksOne?.length >= 3 &&
        <CaseStudyTextBlock
          title={CaseStudyTextBlocksOne[2]?.title}
          content={CaseStudyTextBlocksOne[2]?.description}
          borderBottom={true}
          borderTop={false}
        />
      }
      {CaseStudiesGallery?.data?.length >= 5 &&
        <CaseStudyImageGrid
          images={CaseStudiesGallery?.data?.map((ele: any) => (
            { src: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${ele?.attributes?.url}`, alt: ele?.attributes?.alternativeText, title: ele?.attributes?.alternativeText }
          ))}
        />
      }

      {CaseStudyTextBlocksTwo?.length >= 1 &&
        <CaseStudyTextBlock
          title={CaseStudyTextBlocksTwo[0]?.title}
          content={CaseStudyTextBlocksTwo[0]?.description}
          borderBottom={true}
          borderTop={true}
        />
      }
      {CaseStudyTextBlocksTwo?.length >= 2 &&
        <CaseStudyTextBlock
          title={CaseStudyTextBlocksTwo[1]?.title}
          content={CaseStudyTextBlocksTwo[1]?.description}
          borderBottom={true}
          borderTop={false}
        />
      }
      {CaseStudyTextBlocksTwo?.length >= 3 &&
        <CaseStudyTextBlock
          title={CaseStudyTextBlocksTwo[2]?.title}
          content={CaseStudyTextBlocksTwo[2]?.description}
          borderBottom={true}
          borderTop={false}
        />
      }
      <CaseStudyPreviewSection blogs={[]} currentBlog={data?.case_study_single_data?.id} />
    </>
  );
}
