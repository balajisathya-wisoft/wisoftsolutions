/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.wisoftsolutions.com",          
  outDir: 'public',
  generateRobotsTxt: false,
  generateIndexSitemap: false,            
  sitemapSize: 45000,                   
  exclude: ['/thank-you'],            

  transform: async (config, url) => {
    // mirror your example priorities
    return {
      loc: url,
      changefreq: 'daily',
      priority: url === '/' ? 1.0 : 0.8,
      lastmod: new Date().toISOString(),
      alternateRefs: config.alternateRefs ?? [],
    };
  },

  additionalPaths: async (config) => {
    const result = [];

    const STRAPI = process.env.STRAPI_API_URL; 
    const TOKEN  = process.env.STRAPI_API_TOKEN;

    const safeFetchJson = async (endpoint) => {
      try {
        const res = await fetch(endpoint, {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
            'Content-Type': 'application/json',
          },
          cache: 'no-store',
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      } catch (e) {
        console.error('Sitemap fetch failed:', endpoint, e?.message || e);
        return null;
      }
    };

    // Helpers
    const toEntry = (url, priority = 0.8) => ({
      loc: url,
      changefreq: 'daily',
      priority,
      lastmod: new Date().toISOString(),
    });


    const staticPaths = [
      '/',                 // home
      '/about-us',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
      '/testimonial',
      '/blog',
      '/case-studies',
      '/services',
    ];
    staticPaths.forEach((p) => result.push(toEntry(p, p === '/' ? 1.0 : 0.8)));

 
    const blogsJson = await safeFetchJson(`${STRAPI}/blogs?populate=deep&sort=createdAt:desc`);
    const blogSlugs = blogsJson?.data.map((it) => it?.attributes?.Slug).filter(Boolean) || [];
    blogSlugs.forEach((slug) => result.push(toEntry(`/blog/${slug}`)));

   
    // const csJson = await safeFetchJson(`${STRAPI}/case-studies?populate=deep`);
    // const csSlugs = csJson?.data?.map((it) => it?.attributes?.slug).filter(Boolean) || [];
    // csSlugs.forEach((slug) => result.push(toEntry(`/case-studies/${Slug}`)));

    const case_studiesJson = await safeFetchJson(`${STRAPI}/case-studies?populate=deep`);
    const case_studiesJsonSlugs = case_studiesJson?.data?.map((it) => it?.attributes?.Slug).filter(Boolean) || [];
    case_studiesJsonSlugs.forEach((slug) => result.push(toEntry(`/case-studies/${slug}`)));
    
    const servicesJson = await safeFetchJson(`${STRAPI}/services?populate=deep`);
    const serviceSlugs = servicesJson?.data?.map((it) => it?.attributes?.Slug).filter(Boolean) || [];
    serviceSlugs.forEach((slug) => result.push(toEntry(`/services/${slug}`)));

    const authorsJson = await safeFetchJson(`${STRAPI}/authors?populate=deep`);
    const authorSlugs = authorsJson?.data?.map((it) => it?.attributes?.slug).filter(Boolean) || [];
    authorSlugs.forEach((slug) => result.push(toEntry(`/author/${slug}`)));

    return result;
  },

  // Robots.txt (custom policy)
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', disallow: '/' } 
    ],
  },
};
