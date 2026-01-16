export interface ServiceItem {
  label: string;
  path: string;
}

type MegaMenuSection = {
  title: string;
  link: string;
  image: string;
  items: ServiceItem[];
};

export const megaMenu: Record<string, MegaMenuSection[]> = {
  Services: [
    {
      title: "Creative Solutions",
      link: "/services/creative-solutions-dubai",
      image: "/images/menu/service/lxdjpqynjzrwwlhl9ppq.webp",
      items: [
        { label: "Lead Generation", path: "/services/lead-generation" },
        { label: "Content Marketing", path: "/services/content-marketing" },
        { label: "Marketing Automation", path: "/services/marketing-automation" },
        { label: "PPC Advertising", path: "/services/ppc-advertising" },
        { label: "Programmatic Ads", path: "/services/programmatic-ads" },
      ],
    },
    {
      title: "Performance Marketing",
      link: "/services/performance-marketing-agency",
      image: "/images/menu/service/w71uilyma6inrmv8okt5.webp",
      items: [
        { label: "Local SEO", path: "/services/local-seo" },
        { label: "Content Optimization", path: "/services/content-optimization" },
        { label: "On-page Optimization", path: "/services/on-page-optimization" },
        { label: "Authority Link Building", path: "/services/authority-link-building" },
      ],
    },
    {
      title: "Search Engine Optimisation (SEO)",
      link: "/services/seo-agency-dubai",
      image: "/images/menu/service/znd2vuczhsshyeynlmit.webp",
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
    {
      title: "SMS & WhatsApp Solutions",
      link: "/services/sms-and-whatsapp-solutions-dubai",
      image: "/images/menu/service/sms.webp",
      items: [
        { label: "Global SMS Platform", path: "/services/global-sms-platform" },
        { label: "SMS Marketing", path: "/services/sms-marketing" },
        { label: "2 Way SMS System", path: "/services/2-way-sms-system" },
        { label: "WhatsApp API for Business", path: "/services/whatsapp-api-business" },
      ],
    },
    {
      title: "Social Media Marketing",
      link: "/services/social-media-marketing-dubai",
      image: "/images/menu/service/whyqetlgnhoplssngezg.webp",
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
     {
      title: "Website Development",
      link: "/services/website-development-company-dubai",
      image: "/images/menu/service/whyqetlgnhoplssngezg.webp",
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
     {
      title: "Mobile App Development",
      link: "/services/custom-app-development-dubai",
      image: "/images/menu/service/xocdlgf5tjqtoop8kyet.webp",
      items: [
        { label: "Local SEO", path: "/services/local-seo" },
        { label: "Content Optimization", path: "/services/content-optimization" },
        { label: "On-page Optimization", path: "/services/on-page-optimization" },
        { label: "Authority Link Building", path: "/services/authority-link-building" },
      ],
    },
  ],
  "About Us": [],
  "Testimonials": [],
  "Blogs": [],
  "Case Studies": [],
  // Newsletter: [],
  // Careers: [],
  "Contact Us": [],
};
