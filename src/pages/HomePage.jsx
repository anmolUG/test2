import {
  HeroSection,
  CategoriesSection,
  BenefitsSection,
  TestimonialsSection,
  CTASection,
} from "../components/home";
import { homeData } from "../data/home";

export const HomePage = () => {
  return (
    <main>
      <HeroSection data={homeData.hero} />
      <CategoriesSection categories={homeData.categories} />
      <BenefitsSection benefits={homeData.benefits} />
      <TestimonialsSection
        testimonials={homeData.testimonials}
        stats={homeData.stats}
      />
      <CTASection />
    </main>
  );
};
