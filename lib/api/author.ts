import { fetchFromStrapi } from "./strapi";
import { cache } from 'react';


export async function fetchBundle(slug: string): Promise<any | null> {

 const AuthorPageRes = await fetchFromStrapi(`/author/${slug}?populate=deep`) as { data: any };
 const author_single_page_data = AuthorPageRes.data;

  return {
    author_single_page_data,
  };
}

export const getAuthorBundle = cache(fetchBundle);








