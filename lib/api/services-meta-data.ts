import { Service1 } from "@/types/service";
import { Service } from "@/types/service";
import { fetchFromStrapi } from "./strapi";
import { StrapiServiceResponse } from "@/types/StrapiServiceResponse";


export async function getServiceMetaBySlug(slug: string): Promise<any> {

  const serviceRes = await fetchFromStrapi(`/services?slug=${slug}&populate=deep`) as { data: StrapiServiceResponse };
  const service = serviceRes.data;

  return {
    service
  };
}


