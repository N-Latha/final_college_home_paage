import React from 'react';
import { motion } from 'framer-motion';
import { industryPartners } from '../../data/homeData';

const RecruitersSection: React.FC = () => {
   // Triple the partners to ensure enough width for smooth marquee
   const marqueePartners = [...industryPartners, ...industryPartners, ...industryPartners, ...industryPartners];

   const getCardStyle = (index: number) => {
      // Group pattern based on 6 partners: 3 white, 3 orange
      const groupIndex = index % 6;
      if (groupIndex < 3) {
         if (groupIndex === 0) return "bg-white border-l-[10px] border-[#ff6b2d]"; // Palo Alto
         if (groupIndex === 1) return "bg-white border-t-[6px] border-secondary-900"; // EC-Council
         if (groupIndex === 2) return "bg-white border-r-[10px] border-[#ff6b2d]"; // EPAM
      }
      return "bg-[#ff6b2d]"; // EduSkills, BluePrism, AWS
   };

   const isImageWhite = (index: number) => (index % 6) >= 3;

   return (
      <section className="py-10 md:py-14 bg-[#081a3a] relative overflow-hidden">
         {/* Very Subtle Topographic Stroke Background */}
         <div className="absolute inset-x-0 inset-y-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 80 Q 50 10, 90 80 T 170 80' stroke='%23ffffff' fill='transparent' stroke-width='1'/%3E%3Cpath d='M0 120 Q 40 50, 80 120 T 160 120' stroke='%23ffffff' fill='transparent' stroke-width='1'/%3E%3Cpath d='M30 160 Q 70 90, 110 160 T 190 160' stroke='%23ffffff' fill='transparent' stroke-width='1'/%3E%3C/svg%3E")`, backgroundSize: '400px' }}></div>
         
         <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col items-center justify-center mb-8 px-4">
               <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-black text-[#ff6b2d] tracking-tight uppercase text-center drop-shadow-lg">
                  Industry Partners For Placements
               </h2>
            </div>
            
            {/* Infinite Marquee Container */}
            <div className="relative flex overflow-hidden">
               <motion.div 
                  className="flex gap-6 md:gap-8 py-4"
                  animate={{ x: [0, -2200] }}
                  transition={{ 
                     x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 50,
                        ease: "linear",
                     }
                  }}
               >
                  {marqueePartners.map((company, i) => (
                     <div 
                        key={i}
                        className="flex-shrink-0 w-64 md:w-72"
                     >
                        <div className={`h-24 rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-300 shadow-lg relative overflow-hidden group hover:scale-105 ${getCardStyle(i)}`}>
                           {company.src ? (
                              <img 
                                 src={company.src} 
                                 alt={company.name} 
                                 className="max-h-[60%] max-w-[85%] object-contain mb-2 transition-transform duration-500 group-hover:scale-110 block"
                                 loading="lazy"
                                 onError={(e) => { 
                                    const target = e.currentTarget;
                                    target.style.display = 'none';
                                    target.parentElement?.classList.add('border-dashed', 'border-2', 'border-orange-200');
                                 }}
                              />
                           ) : null}
                           <span className={`font-black text-[10px] uppercase tracking-widest text-center leading-tight transition-all duration-300 ${isImageWhite(i) ? 'text-white' : 'text-secondary-900 group-hover:text-[#ff6b2d]'}`}>
                              {company.name}
                           </span>
                        </div>
                     </div>
                  ))}
               </motion.div>
               
               {/* Fade edges */}
               <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#081a3a] to-transparent z-20 pointer-events-none"></div>
               <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#081a3a] to-transparent z-20 pointer-events-none"></div>
            </div>
         </div>
      </section>
   );
};

export default RecruitersSection;
