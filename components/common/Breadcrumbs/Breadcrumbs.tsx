import Link from "next/link";
import styles from "./Breadcrumbs.module.css";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
};


export default function Breadcrumbs({ items = [], className = "" }: BreadcrumbsProps) {
  if (!items.length) {
    return null;
  }

  const navClassName = [className].filter(Boolean).join(" ").trim();

  return (
    <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto py-4 md:py-4 xl:py-4  ">
      <nav className={`${styles.wrapper} ${navClassName} flex px-4 py-3 text-white   `} aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={`${item.label}-${index}`} className="inline-flex items-center">
                {index > 0 && (
                  <svg
                    className="rtl:rotate-180 block w-3 h-3 mx-1 text-white"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 9 4-4-4-4"
                    />
                  </svg>
                )}
                {index === 0 && (
                  <svg
                    className="w-3 h-3 me-2.5 "
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                  </svg>
                )}

                {isLast || !item.href ? (
                  <span className="text-sm font-medium  ">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="text-sm font-medium  hover:text-blue-600  "
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
