const nextConfig = {
   images: {
      unoptimized: true,
      domains: ['cms-m38.wisoftsolutions.com'],
   },
   reactStrictMode: false,
   async redirects() {
      return [
         {
            source: '/services',
            destination: '/',
            permanent: true,
         },
         {
            source: '/services/social-media-campaigns-dubai',
            destination: '/services/social-media-marketing-dubai',
            permanent: true,
         },
         {
            source: '/services/campaign-designing-dubai',
            destination: '/services/creative-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/ui-ux-dubai',
            destination: '/services/creative-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/industrial-designing-dubai',
            destination: '/services/creative-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/art-direction-dubai',
            destination: '/services/creative-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/video-production-dubai',
            destination: '/services/creative-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/concept-designing-dubai',
            destination: '/services/creative-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/on-page-optimization-dubai',
            destination: '/services/seo-agency-dubai',
            permanent: true,
         },
         {
            source: '/services/authority-link-building-dubai',
            destination: '/services/seo-agency-dubai',
            permanent: true,
         },
         {
            source: '/services/google-penalty-recovery-dubai',
            destination: '/services/seo-agency-dubai',
            permanent: true,
         },
         {
            source: '/services/global-sms-platform-dubai',
            destination: '/services/sms-and-whatsapp-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/sms-marketing-dubai',
            destination: '/services/sms-and-whatsapp-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/2-way-sms--dubai',
            destination: '/services/sms-and-whatsapp-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/whatsapp-api-for-business-dubai',
            destination: '/services/sms-and-whatsapp-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/corporate-website-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/dynamic-websites-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/mobile-application-development-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/ios-app-development-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/android-app-development-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/react-app-development-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/magento-website-development',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/woocommerce-website-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/crm-integration-dubai',
            destination: '/services/technology-solutions-dubai',
            permanent: true,
         },
         {
            source: '/services/conversion-rate-optimization-dubai',
            destination: '/services/seo-agency-dubai',
            permanent: true,
         },
         {
            source: '/services/online-reputation-management-dubai',
            destination: '/services/seo-agency-dubai',
            permanent: true,
         },
         {
            source: '/services/technology-solutions-dubai',
            destination: '/services/website-development-company-dubai',
            permanent: true,
         },
         {
            source: '/services/digital-marketing-agency-dubai',
            destination: '/',
            permanent: true,
         }
      ];
   },
};

module.exports = nextConfig;
