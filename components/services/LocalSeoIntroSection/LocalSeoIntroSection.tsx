import styles from "./LocalSeoIntroSection.module.css";

export type LocalSeoIntroSectionData = {
  Title: string;
  Description?: string;
};

type Props = {
  data: LocalSeoIntroSectionData;
};

export default function LocalSeoIntroSection({ data }: Props) {
  if (!data?.Title && !data?.Description) {
    return null;
  }

  return (
    <section className={`${styles.section} py-10 pb-0`}>
    
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
        {data?.Title && (
          <h2
            className={styles.title}
            dangerouslySetInnerHTML={{ __html: data.Title }}
          />
        )}
        {data?.Description && (
          <div
            className={styles.description}
            dangerouslySetInnerHTML={{ __html: data.Description }}
          />
        )}
      </div>
    </section>
  );
}
