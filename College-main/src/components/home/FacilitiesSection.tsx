import React from 'react';
import { motion } from 'framer-motion';
import { facilities } from '../../data/homeData';

const FacilitiesSection: React.FC = () => {
   return (
      <section id="campus-life" className="py-24 md:py-28 bg-white">
         <div className="container mx-auto px-4 md:px-12 text-center max-w-7xl">
            <span className="inline-block px-5 py-2 rounded-full bg-primary-50 text-primary-600 font-bold uppercase tracking-[0.2em] text-[11px] mb-4">
               Infrastructure
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight text-secondary-900 mb-16">
               Campus Life &amp; Facilities
            </h2>
            <p className="max-w-3xl mx-auto mb-12 text-secondary-600 text-sm md:text-base leading-relaxed">
               A vibrant residential campus with state-of-the-art laboratories, modern learning spaces,
               hostels, transport, and sports facilities, complemented by active student clubs, forums,
               and NSS/NCC units.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
               {facilities.map((facility, i) => (
                  <motion.div 
                     key={i}
                     whileHover={{ y: -8 }}
                     className="bg-white border border-gray-100/80 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] transition-all duration-300 group flex flex-col overflow-hidden"
                  >
                     <div className="h-40 w-full relative overflow-hidden">
                        <img 
                           src={facility.img} 
                           alt={facility.name} 
                           loading="lazy"
                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-primary-500/20 group-hover:bg-primary-500/0 transition-colors duration-300" />
                     </div>
                     <div className="p-4 flex flex-col items-center justify-center bg-white z-10">
                        <h4 className="font-bold text-secondary-900 uppercase tracking-wide text-sm">{facility.name}</h4>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default FacilitiesSection;
