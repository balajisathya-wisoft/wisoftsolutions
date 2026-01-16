// data/services.ts

interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  imageUrl: string; // Path to the image for this service
  imageAlt: string;
}

export const servicesData: ServiceDetail[] = [
  {
    id: 'lead-generation',
    title: 'Lead Generation',
    description: 'Our lead generation strategies focus on identifying and nurturing potential customers through various channels, converting prospects into valuable leads for your business.',
    imageUrl: '/images/lead-gen-details.png', // Placeholder
    imageAlt: 'Lead Generation process',
  },
  {
    id: 'marketing-automation',
    title: 'Marketing Automation',
    description: 'Streamline your marketing efforts with automation tools. From email campaigns to social media scheduling, we help you automate repetitive tasks to boost efficiency and personalization.',
    imageUrl: '/images/marketing-auto-details.png', // Placeholder
    imageAlt: 'Marketing Automation dashboard',
  },
  {
    id: 'ppc-advertising',
    title: 'PPC Advertising',
    description: 'Maximize your ROI with targeted Pay-Per-Click campaigns. We manage your bids, keywords, and ad copy to ensure your ads reach the right audience at the right time.',
    imageUrl: '/images/ppc-details.png', // Placeholder
    imageAlt: 'PPC Advertising analysis',
  },
  {
    id: 'programmatic-ads',
    title: 'Programmatic Ads',
    description: 'Leverage data and algorithms for automated ad buying. Our programmatic advertising solutions optimize your ad spend by delivering highly relevant ads to specific user segments.',
    imageUrl: '/images/programmatic-details.png', // Placeholder
    imageAlt: 'Programmatic Advertising concept',
  },
  {
    id: 'social-media-marketing-1', // Unique ID
    title: 'Social Media Marketing',
    description: 'Engage with your audience and build brand loyalty on popular social media platforms. We develop comprehensive social media strategies, content creation, and community management.',
    imageUrl: '/images/social-media-details-1.png', // Placeholder
    imageAlt: 'Social Media Marketing strategy',
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    description: 'Build strong customer relationships and drive conversions with effective email marketing campaigns. From newsletter design to segmentation and automation, we cover it all.',
    imageUrl: '/images/email-marketing-details.png', // Placeholder
    imageAlt: 'Email Marketing campaign',
  },
  {
    id: 'social-media-marketing-2', // Unique ID for the second entry
    title: 'Social Media Marketing', // Same title, but different data/context if needed
    description: 'For businesses seeking an advanced approach to social media, our services include influencer collaborations, paid social campaigns, and in-depth analytics for sustained growth.',
    imageUrl: '/images/social-media-details-2.png', // Placeholder
    imageAlt: 'Advanced Social Media Marketing',
  },
];