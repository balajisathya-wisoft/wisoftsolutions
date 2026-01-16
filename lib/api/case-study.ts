import { cache } from 'react';
import { fetchFromStrapi } from "./strapi";



export async function getPageDataBySlug(slug: string): Promise<any | null> {


   const [caseStudyPageRes, caseStudiesRes] = await Promise.all([
    fetchFromStrapi(`/pages?slug=case-studies&populate=deep`) as Promise<{ data: any }>,
    fetchFromStrapi(`/case-studies?populate=deep&pagination[pageSize]=20`) as Promise<{ data: any }>,
  ]);

  const case_study_page_data = caseStudyPageRes.data;
  const case_studies = caseStudiesRes;

  return {
    case_study_page_data,
    case_studies,
  };
}


export async function getSingleBySlug(slug: string): Promise<any | null> {

  const [ResCaseStudyDetailsPage] = await Promise.all([
    fetchFromStrapi(`/case-studies?slug=${slug}`) as Promise<{ data: any }>,
  ]);

  const case_study_single_data = ResCaseStudyDetailsPage.data;

  return {
    case_study_single_data,
  };
}





export const getPageDataBundle = cache(getPageDataBySlug);







