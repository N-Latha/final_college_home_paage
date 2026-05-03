import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { researchHighlights } from '../../data/homeData';

const ResearchPlacementSection: React.FC = () => {
   return (
      <section id="research-placement" className="py-24 md:py-28 bg-gradient-to-b from-secondary-900 via-secondary-950 to-secondary-950 text-white">
         <div className="container mx-auto px-4 md:px-12">
            <div className="flex flex-col md:flex-row justify-center items-start gap-16 lg:gap-24 mb-16">
               <div className="max-w-xl">
                  <span className="text-primary-400 font-bold uppercase tracking-widest text-xs mb-4 block">
                     Research &amp; Innovation
                  </span>
                  <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-4">
                     Research &amp; Placements
                  </h2>
                  <p className="text-secondary-200 text-sm md:text-base leading-relaxed">
                     Dedicated R&amp;D centers, industry-sponsored labs, and funded projects encourage students
                     to work on real-world problems, while a proactive placement cell ensures excellent
                     campus recruitment records.
                  </p>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:max-w-xl">
                  {researchHighlights.map((item) => (
                     <div key={item.title} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                        <h3 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">
                           {item.title}
                        </h3>
                        <p className="text-secondary-200 text-xs md:text-sm leading-relaxed">
                           {item.desc}
                        </p>
                     </div>
                  ))}
               </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 border-t border-white/10 pt-10">
               <div className="flex gap-8">
                  <div>
                     <span className="text-xs uppercase tracking-widest text-secondary-300 font-bold">
                        Highest Package
                     </span>
                     <p className="text-2xl md:text-3xl font-heading font-black text-primary-400">
                        25 LPA
                     </p>
                  </div>
                  <div>
                     <span className="text-xs uppercase tracking-widest text-secondary-300 font-bold">
                        Average Package
                     </span>
                     <p className="text-2xl md:text-3xl font-heading font-black text-white">
                        6.5 LPA
                     </p>
                  </div>
               </div>
               <Link
                  to="/placements"
                  aria-label="View Placement Cell"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest bg-primary-500 text-white px-6 py-3 rounded-full hover:bg-white hover:text-primary-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
               >
                  View Placement Cell <ArrowRight size={16} />
               </Link>
            </div>
         </div>
      </section>
   );
};

export default ResearchPlacementSection;
