import { HomePageData } from "@/types/HomePageData";
import { fetchFromStrapi } from "./strapi";
import { cache } from 'react';

export async function getHomePageMergedData(): Promise<HomePageData> {
  const [homeRes] = await Promise.all([
    fetchFromStrapi("/home-bundle") as Promise<any>,
  ]);

  const {homepage,clients,case_studies} = homeRes;

  const clientslist = clients.map((client:any) => ({
    id: client.id,
    name: client.Name,
    logoUrl: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${client.Logo.url}`,
  }));

  return {
    homepage: homepage,
    clients:clientslist,
    case_studies:case_studies,
  };
}

export const getHomeMergedDataBundle = cache(getHomePageMergedData);

