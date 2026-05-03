import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const AboutSection: React.FC = () => {
   return (
      <section id="about" className="min-h-screen flex items-center py-10 md:py-14 bg-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-aura opacity-30 -z-10" />
         <div className="absolute top-0 left-0 w-full h-full mesh-gradient-aura opacity-50 -z-20" />
         <div className="container mx-auto px-4 md:px-12 flex flex-col lg:flex-row items-center gap-20 max-w-7xl relative z-10">
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="lg:w-[45%] space-y-6 md:space-y-8"
            >
               <div className="space-y-4">
                  <div className="flex items-center gap-4">
                     <span className="h-px w-12 bg-primary-500"></span>
                     <span className="text-primary-500 font-bold uppercase tracking-widest text-[11px]">Empowering Excellence</span>
                  </div>
                  <div>
                     <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight text-secondary-900 leading-none">
                        About SRIT
                     </h2>
                     <div className="h-1.5 w-20 bg-primary-500 rounded-full mt-4"></div>
                  </div>
               </div>

               <div className="space-y-4">
                  <p className="text-lg text-secondary-600 leading-relaxed font-medium max-w-xl">
                     Srinivasa Ramanujan Institute of Technology (SRIT) brings innovation to life through quality education. Established in 2008, we have been challenging boundaries, ensuring our students excel on the global technology stage.
                  </p>
                  <p className="text-base text-secondary-500 leading-relaxed max-w-xl">
                     Our autonomous institution is more than a campus—it's an incubator for the next generation of thought leaders, complete with NAAC A+ and NBA accreditations.
                  </p>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.2 }}
                     className="p-4 md:p-5 bg-white rounded-2xl shadow-sm border border-secondary-100 hover:shadow-md transition-all duration-300 group"
                  >
                     <h3 className="font-bold uppercase tracking-widest text-[11px] text-primary-500 mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                        Mission
                     </h3>
                     <p className="text-[13px] text-secondary-600 leading-relaxed group-hover:text-secondary-900 transition-colors">
                        To impart value-based technical education, nurture innovation and research,
                        and produce socially responsible engineers.
                     </p>
                  </motion.div>

                  <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.3 }}
                     className="p-4 md:p-5 bg-white rounded-2xl shadow-sm border border-secondary-100 hover:shadow-md transition-all duration-300 group"
                  >
                     <h3 className="font-bold uppercase tracking-widest text-[11px] text-primary-500 mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                        Vision
                     </h3>
                     <p className="text-[13px] text-secondary-600 leading-relaxed group-hover:text-secondary-900 transition-colors">
                        To be a preferred institute of engineering that transforms learners into global
                        professionals and entrepreneurs.
                     </p>
                  </motion.div>
               </div>

               <Link 
                  to="/about" 
                  className="inline-flex items-center gap-3 px-10 py-4 bg-secondary-900 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary-500 transition-all duration-500 group shadow-lg hover:shadow-primary-500/20 hover:-translate-y-1"
               >
                  Read More <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
               </Link>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="lg:w-[55%] relative"
            >
               {/* Decorative Background Shapes */}
               <motion.div 
                  animate={{ 
                     scale: [1, 1.15, 1],
                     rotate: [0, 5, 0],
                     opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-16 -right-16 w-80 h-80 bg-primary-100 rounded-full blur-3xl -z-10"
               />
               
               <div className="relative group w-full">
                  <div className="absolute inset-0 bg-primary-500/10 rounded-[3rem] rotate-3 transition-transform duration-700 group-hover:rotate-6 -z-10"></div>
                  <div className="absolute inset-0 bg-secondary-900/5 rounded-[3rem] -rotate-2 transition-transform duration-700 group-hover:-rotate-4 -z-10"></div>
                  
                  <div className="overflow-hidden rounded-[3rem] shadow-2xl border-4 border-white">
                     <motion.img 
                        src="/College.jpg" 
                        alt="SRIT Campus" 
                        loading="lazy"
                        className="w-full h-auto object-cover aspect-[3/2] transition-transform duration-1000 group-hover:scale-110"
                     />
                  </div>
               </div>
            </motion.div>
         </div>
      </section>
   );
};

export default AboutSection;
