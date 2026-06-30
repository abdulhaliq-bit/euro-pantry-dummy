import HeroSection from '@/sections/HeroSection';
import AboutPreviewSection from '@/sections/AboutPreviewSection';
import PopularAppliancesSection from '@/sections/PopularAppliancesSection';
import ProjectsGallerySection from '@/sections/ProjectsGallerySection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import CollaboratingBrandsSection from '@/sections/CollaboratingBrandsSection';
import ContactPreviewSection from '@/sections/ContactPreviewSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutPreviewSection />
      <PopularAppliancesSection />
      <ProjectsGallerySection />
      <TestimonialsSection />
      <CollaboratingBrandsSection />
      <ContactPreviewSection />
    </main>
  );
}
