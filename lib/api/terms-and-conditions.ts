import { cache } from 'react';
import { fetchFromStrapi } from "./strapi";
import { StrapiServiceResponse } from "@/types/StrapiServiceResponse";


export async function getPageDataBySlug(slug: string): Promise<any | null> {

  const PageDataRes = await fetchFromStrapi(`/pages?slug=terms-and-conditions&populate=deep`) as { data: StrapiServiceResponse };


  const page_data = PageDataRes.data;

  return {
    page_data,
  };
}

export const getPageDataBundle = cache(getPageDataBySlug);








