import { fetchFromStrapi } from "./strapi";

interface Client {
  id: number;
  attributes: {
    Name: string;
    Slug: string;
    Website: string | null;
    Logo: {
      data: {
        attributes: {
          url: string;
        };
      };
    };
  };
}

export async function getAllClients(): Promise<{ id: number; name: string; logoUrl: string }[]> {
  const res = await fetchFromStrapi<{ data: Client[] }>("clients?populate=deep");

  return (res?.data ?? []).map((client) => ({
    id: client.id,
    name: client.attributes.Name,
    logoUrl: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${client.attributes.Logo.data.attributes.url}`,
  }));
}
