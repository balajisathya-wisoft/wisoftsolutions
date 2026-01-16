import { cache } from 'react';
import { Service } from "@/types/contact";
import { fetchFromStrapi } from "./strapi";
import { StrapiServiceResponse } from "@/types/StrapiServiceResponse";


export async function getContactUsBySlug(slug: string): Promise<Service | null> {

  const contactRes = await fetchFromStrapi(`/pages?slug=contact&populate=deep`) as { data: StrapiServiceResponse };
  const contact_us = contactRes.data;

  return {
    contact_us
  };
}

export const getContactUsBundle = cache(getContactUsBySlug);


