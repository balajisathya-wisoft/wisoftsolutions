export interface ServiceItem {
  label: string;
  path: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export interface ServiceGroup {
  group: string;
  categories: ServiceCategory[];
}

export const servicesMenu: ServiceGroup[] = [
  {
    group: "Performance Marketing",
    categories: [
      {
        title: "Performance Marketing",
        items: [
          { label: "Lead Generation", path: "/services/lead-generation" },
          { label: "Content Marketing", path: "/services/content-marketing" },
          { label: "Marketing Automation", path: "/services/marketing-automation" },
          { label: "PPC Advertising", path: "/services/ppc-advertising" },
          { label: "Programmatic Ads", path: "/services/programmatic-ads" },
        ],
      },
      {
        title: "Search Engine Optimisation (SEO)",
        items: [
          { label: "Local SEO", path: "/services/local-seo" },
          { label: "Content Optimization", path: "/services/content-optimization" },
          { label: "On-page Optimization", path: "/services/on-page-optimization" },
          { label: "Authority Link Building", path: "/services/authority-link-building" },
        ],
      },
    ],
  },
  {
    group: "Creative Solutions",
    categories: [
      {
        title: "Creative Solutions",
        items: [
          { label: "Logo Design", path: "/services/logo-design" },
          { label: "Brand Identity", path: "/services/brand-identity" },
          { label: "Graphic Design", path: "/services/graphic-design" },
          { label: "UI/UX", path: "/services/ui-ux" },
          { label: "Campaign Designing", path: "/services/campaign-designing" },
          { label: "Industrial Designing", path: "/services/industrial-designing" },
          { label: "Art Direction", path: "/services/art-direction" },
          { label: "Video Production", path: "/services/video-production" },
          { label: "Concept Designing", path: "/services/concept-designing" },
        ],
      },
    ],
  },
  {
    group: "SMS & WhatsApp Solutions",
    categories: [
      {
        title: "SMS & WhatsApp Solutions",
        items: [
          { label: "Global SMS Platform", path: "/services/global-sms-platform" },
          { label: "SMS Marketing", path: "/services/sms-marketing" },
          { label: "2 Way SMS System", path: "/services/2-way-sms-system" },
          { label: "WhatsApp API for Business", path: "/services/whatsapp-api-business" },
        ],
      },
      {
        title: "Website Development",
        items: [
          { label: "Corporate Website", path: "/services/corporate-website" },
          { label: "Dynamic Websites", path: "/services/dynamic-websites" },
          { label: "Custom App Development", path: "/services/custom-app-development" },
          { label: "Wordpress Development", path: "/services/wordpress-development" },
          { label: "Magento Development", path: "/services/magento-development" },
          { label: "Ecommerce Website Design", path: "/services/ecommerce-website-design" },
          { label: "Woocommerce Website", path: "/services/woocommerce-website" },
          { label: "Dot Net Development", path: "/services/dot-net-development" },
          { label: "CRM Integration", path: "/services/crm-integration" },
        ],
      },
    ],
  },
  {
    group: "Social Media Marketing",
    categories: [
      {
        title: "Social Media Marketing",
        items: [
          { label: "Facebook Marketing", path: "/services/facebook-marketing" },
          { label: "Instagram Management", path: "/services/instagram-management" },
          { label: "Twitter Management", path: "/services/twitter-management" },
          { label: "LinkedIn Management", path: "/services/linkedin-management" },
          { label: "Snapchat Marketing", path: "/services/snapchat-marketing" },
          { label: "Social Media Campaigns", path: "/services/social-media-campaigns" },
          { label: "Facebook Management", path: "/services/facebook-management" },
          { label: "Pinterest Marketing", path: "/services/pinterest-marketing" },
        ],
      },
    ],
  },
];
