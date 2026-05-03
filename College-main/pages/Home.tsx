import React from 'react';
// Force reload - Checking Recruiters and Testimonials
import HeroSection from '../src/components/home/HeroSection';
import HighlightsSection from '../src/components/home/HighlightsSection';
import AboutSection from '../src/components/home/AboutSection';
import LeadershipSection from '../src/components/home/LeadershipSection';
import AcademicsSection from '../src/components/home/AcademicsSection';
import ResearchPlacementSection from '../src/components/home/ResearchPlacementSection';
import FacilitiesSection from '../src/components/home/FacilitiesSection';
import RecruitersSection from '../src/components/home/RecruitersSection';
import TestimonialsSection from '../src/components/home/TestimonialsSection';
import NewsEventsSection from '../src/components/home/NewsEventsSection';
import GallerySection from '../src/components/home/GallerySection';

const Home: React.FC = () => {
   return (
      <div className="bg-white text-secondary-900 font-sans selection:bg-primary-500 selection:text-white pb-0 antialiased">
         <HeroSection />
         <HighlightsSection />
         <AboutSection />
         <LeadershipSection />
         <AcademicsSection />
         <ResearchPlacementSection />
         <FacilitiesSection />
         <RecruitersSection />
         <TestimonialsSection />
         <NewsEventsSection />
         <GallerySection />
      </div>
   );
};

export default Home;
