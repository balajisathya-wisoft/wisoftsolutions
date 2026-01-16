import { HomePageData } from "@/types/HomePageData";
import { fetchFromStrapi } from "./strapi";



export async function getHomeMetaData(): Promise<any> {
  const [homeRes] = await Promise.all([
    fetchFromStrapi("/homepage?populate=deep") as Promise<{ data: HomePageData["homepage"] }>,
  ]);

  return {
    homepage: homeRes,
  };
}

//, projectsRes, testimonialsRes, blogsRes, clientsRes

