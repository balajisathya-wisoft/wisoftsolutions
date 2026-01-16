import Image from "next/image";
import styles from "./LocalSeoNarrativeSection.module.css";
import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";

type StrapiImageAttributes = {
  url: string;
  width?: number;
  height?: number;
  alternativeText?: string;
};

type StrapiImage = {
  data?: {
    attributes?: StrapiImageAttributes;
  };
};

export type LocalSeoNarrativeSectionData = {
  Title: string;
  Description?: string;
  PrimaryImage?: StrapiImage;
  SecondaryImage?: StrapiImage;
};

type Props = {
  data: LocalSeoNarrativeSectionData;
  serviceTitle: string;
};

const buildImageUrl = (image?: StrapiImage) => {
  const path = image?.data?.attributes?.url;
  if (!path) return null;
  return `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${path}`;
};

export default function LocalSeoNarrativeSection({ data, serviceTitle }: Props) {
  const primaryImageUrl = buildImageUrl(data?.PrimaryImage);
  const secondaryImageUrl = buildImageUrl(data?.SecondaryImage);

  return (
    <section className={`${styles.section} py-6 pb-15 md:py-12 md:pb-30 xl:py-12 xl:pb-30  `}>
      <div className={styles.ballGlow}></div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: serviceTitle },
        ]}
      />

      <div className={` px-4  xl:max-w-6xl 2xl:max-w-7xl mx-auto`}>
        <div className={""}>
          <h2
            className={styles.title}
            dangerouslySetInnerHTML={{ __html: data?.Title || "" }}
          />

          {data?.Description && (
            <div
              className={styles.copy}
              dangerouslySetInnerHTML={{ __html: data.Description }}
            />
          )}
        </div>
      </div>
      <div className={`px-4 xl:max-w-6xl 2xl:max-w-7xl mx-auto`}>
        <div className={styles.mediaCol}>
          {primaryImageUrl && (
            <div className={`${styles.mediaCard} ${styles.primaryCard}`}>
              <Image
                src={primaryImageUrl}
                alt={
                  "Service illustration"
                }
                width={
                  data?.PrimaryImage?.data?.attributes?.width || 560
                }
                height={
                  data?.PrimaryImage?.data?.attributes?.height || 460
                }
                className={styles.mediaImage}
                unoptimized
              />
            </div>
          )}

          {secondaryImageUrl && (
            <div className={`${styles.mediaCard} ${styles.secondaryCard}`}>
              <Image
                src={secondaryImageUrl}
                alt="Performance visualization"
                width={
                  data?.SecondaryImage?.data?.attributes?.width || 420
                }
                height={
                  data?.SecondaryImage?.data?.attributes?.height || 420
                }
                className={styles.mediaImage}
                unoptimized
              />
            </div>
          )}
        </div>
     </div>
    </section>
  );
}
