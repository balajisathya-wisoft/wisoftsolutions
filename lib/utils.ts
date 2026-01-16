import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export function calculateReadTime(htmlContent: string, wordsPerMinute = 200): string {
  const text = htmlContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = text.split(' ').length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min `;
}

export function formatPublishedDate(dateStr: string): string {
  const date = new Date(dateStr);
  const formatted = date.toLocaleDateString("en-US", {
    month: "short", // Jun
    day: "numeric", // 7
    year: "numeric", // 2025
  });
  return `Updated on ${formatted}`;
}

