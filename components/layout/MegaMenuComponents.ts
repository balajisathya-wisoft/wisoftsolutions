import ServicesMenu from "./MegaMenuSections/ServicesMenu/ServicesMenu";
import ContactUsMenu from "./MegaMenuSections/ContactUsMenu/ContactUsMenu";
import CareersMenu from "./MegaMenuSections/CareersMenu/CareersMenu";
import NewsletterMenu from "./MegaMenuSections/NewsletterMenu/NewsletterMenu";
import CaseStudyMenu from "./MegaMenuSections/CaseStudyMenu/CaseStudyMenu";
import BlogsMenu from "./MegaMenuSections/BlogsMenu/BlogsMenu";
import AboutUsMenu from "./MegaMenuSections/AboutUsMenu/AboutUsMenu";
import TestimonialsMenu from "./MegaMenuSections/TestimonialsMenu/TestimonialsMenu";
// Add more as needed

export const MegaMenuComponents: Record<
  string,
  React.ComponentType<{ menuData: any; setIsOpen:  () => void }>
> = {
  "About Us": AboutUsMenu,
  "Services": ServicesMenu,
  "Case Studies": CaseStudyMenu,
  "Testimonials": TestimonialsMenu,
  "Blogs": BlogsMenu,
  "Newsletter": NewsletterMenu,
  "Careers": CareersMenu,
  "Contact Us": ContactUsMenu,
};
