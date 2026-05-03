import React from 'react';
import { motion } from 'framer-motion';
import { galleryImages } from '../../data/homeData';

const GallerySection: React.FC = () => {
   return (
      <section className="py-24 md:py-28 bg-secondary-50/50">
         <div className="container mx-auto px-4 md:px-12 max-w-7xl">
            <div className="text-center mb-16">
               <span className="inline-block px-5 py-2 rounded-full bg-primary-50 text-primary-600 font-bold uppercase tracking-[0.2em] text-[11px] mb-4">
                  Discover
               </span>
               <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight text-secondary-900">
                  Campus Gallery
               </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {galleryImages.map((img, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, scale: 0.9 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="relative overflow-hidden group rounded-2xl aspect-[4/3] bg-secondary-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
                  >
                     <img 
                        src={img} 
                        alt={`Gallery image ${i + 1}`} 
                        loading="lazy"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                     />
                     <div className="absolute inset-0 bg-secondary-900/0 group-hover:bg-secondary-900/20 transition-colors duration-300"></div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default GallerySection;
