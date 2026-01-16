import styles from "./LocalServiceHighlights.module.css";

type HighlightItem = {
  id: number | string;
  Title: string;
  Description?: string;
};

export type LocalServiceHighlightsData = {
  Items: HighlightItem[];
};

type Props = {
  data: LocalServiceHighlightsData;
};

export default function LocalServiceHighlights({ data }: Props) {
  const items = data?.Items || [];

  if (!items.length) {
    return null;
  }

  return (
    <section className={`${styles.section}  pt-20 pb-12`}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 ">
        <div className={styles.grid}>
          {items.map((item) => (
            <div key={item.id} className={styles.card}>
              <h3 className={styles.cardTitle}>{item.Title}</h3>
              {item.Description && (
                <p className={styles.cardDescription}>{item.Description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
