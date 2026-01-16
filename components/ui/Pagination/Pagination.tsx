"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";


export type PaginationProps = {
  page: number;
  pageCount: number;
  total?: number;
  pageSize?: number;
  siblingCount?: number; 
  className?: string;
};

export default function Pagination({
  page,
  pageCount,
  total,
  pageSize,
  siblingCount = 1,
  className = "",
}: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

   const search = Number(searchParams.get('page')?? 1);


  const buildHref = (p: number) => {
    const params = new URLSearchParams(searchParams?.toString());
    params.set("page", String(p));
    return `${pathname}?${params.toString()}`;
  };

  const pages = useMemo(() => getPageRange(page, pageCount, siblingCount), [page, pageCount, siblingCount]);



  if (!pageCount || pageCount <= 1) return null;

  const start = total && pageSize ? (page - 1) * pageSize + 1 : undefined;
  const end = total && pageSize ? Math.min(page * pageSize, total) : undefined;

  return (
    <nav
      className={`flex flex-col gap-3 items-center ${className}`}
      role="navigation"
      aria-label="Pagination"
    >
      {typeof start === "number" && typeof end === "number" && total !== undefined && (
        <p className="text-sm text-muted-foreground">Showing <span className="font-medium">{start}</span>–<span className="font-medium">{end}</span> of <span className="font-medium">{total}</span></p>
      )}

      <ul className="inline-flex items-center gap-1">
        {/* Prev */}
        <li>
          <Link
            aria-label="Previous page"
            href={page > 1 ? buildHref(page - 1) : buildHref(1)}
            aria-disabled={page <= 1}
            className={`px-3 py-2 rounded-xl border text-sm hover:no-underline ${
              page <= 1 ? "pointer-events-none opacity-50" : "hover:bg-muted"
            }`}
          >
            ← Prev
          </Link>
        </li>


        {pages.map((item, idx) => (
          <li key={`${item}-${idx}`}>
            {item === "…" ? (
              <span className="px-3 py-2 text-sm text-muted-foreground select-none">…</span>
            ) : (
              <Link
                href={buildHref(item as number)}
                aria-current={item === page ? "page" : undefined}
                className={`px-3 py-2 rounded-xl border text-sm hover:no-underline  ${search == item ? "bg-[#008BCE]" : "" } ${
                  item === page ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                }`}
              >
                {item}
              </Link>
            )}
          </li>
        ))}

        {/* Next */}
        <li>
          <Link
            aria-label="Next page"
            href={page < pageCount ? buildHref(page + 1) : buildHref(pageCount)}
            aria-disabled={page >= pageCount}
            className={`px-3 py-2 rounded-xl border text-sm hover:no-underline ${
              page >= pageCount ? "pointer-events-none opacity-50" : "hover:bg-muted"
            }`}
          >
            Next →
          </Link>
        </li>
      </ul>
    </nav>
  );
}


function getPageRange(current: number, totalPages: number, siblingCount: number): (number | "…")[] {
  const totalNumbers = siblingCount * 2 + 1;
  if (totalPages <= totalNumbers) {
    return range(1, totalPages);
  }

  const leftSibling = Math.max(current - siblingCount, 1);
  const rightSibling = Math.min(current + siblingCount, totalPages);

  const showLeftDots = leftSibling > 2;
  const showRightDots = rightSibling < totalPages - 1;

  const firstPage = 1;
  const lastPage = totalPages;

  if (!showLeftDots && showRightDots) {

    const leftItems = range(1, 3 * siblingCount);
    return [...leftItems, "…", totalPages];
  } else if (showLeftDots && !showRightDots) {

    const rightItems = range(totalPages - (2 + 2 * siblingCount), totalPages);
    return [firstPage, "…", ...rightItems];
  } else {

    const middleItems = range(leftSibling, rightSibling);
    return [firstPage, "…", ...middleItems, "…", lastPage];
  }
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}
