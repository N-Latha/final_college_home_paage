import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HeroSection: React.FC = () => {
   const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
         opacity: 1,
         transition: {
            staggerChildren: 0.3,
            delayChildren: 0.5,
         }
      }
   };

   const itemVariants = {
      hidden: { opacity: 0, y: 30 },
      visible: { 
         opacity: 1, 
         y: 0,
         transition: { duration: 0.8 }
      }
   };

   return (
      <section className="relative h-[90vh] min-h-[600px] w-full flex flex-col justify-center items-center overflow-hidden">
         <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-secondary-950/60 via-secondary-950/70 to-secondary-950/90 z-10" /> 
            <motion.div 
               animate={{ scale: [1, 1.05, 1] }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="w-full h-full"
            >
               <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  poster="/College.jpg"
                  className="w-full h-full object-cover"
               >
                  <source src="/video.mp4" type="video/mp4" />
               </video>
            </motion.div>
         </div>
         <div className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center">
            <motion.div
               variants={containerVariants}
               initial="hidden"
               animate="visible"
               className="flex flex-col items-center max-w-4xl"
            >
               <motion.h1 
                  variants={itemVariants}
                  className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter mb-6 drop-shadow-2xl leading-tight"
               >
                  WELCOME TO <br/> <span className="text-primary-500">SRIT</span>
               </motion.h1>
               <motion.p 
                  variants={itemVariants}
                  className="text-xl md:text-2xl text-primary-400 font-bold uppercase tracking-[0.2em] mb-12 drop-shadow-lg text-center max-w-3xl"
               >
                  Srinivasa Ramanujan Institute of Technology
               </motion.p>
               <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <Link aria-label="Explore Departments" to="/departments" className="group relative px-10 py-5 bg-primary-500 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-primary-900 transition-all duration-500 shadow-lg hover:shadow-primary-500/40 hover:-translate-y-1.5 flex items-center justify-center gap-3">
                     <span>Explore Departments</span>
                     <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                  <Link aria-label="Apply Now" to="/admissions" className="group px-10 py-5 bg-white/10 border-2 border-white/40 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-secondary-900 transition-all duration-500 backdrop-blur-md flex items-center justify-center gap-3 hover:-translate-y-1.5">
                     <span>Apply Now</span>
                  </Link>
               </motion.div>
            </motion.div>
         </div>

         {/* Scroll Indicator */}
         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
         >
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] rotate-90 mb-8 origin-left translate-x-1/2">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-primary-500 to-transparent"></div>
         </motion.div>
      </section>
   );
};

export default HeroSection;
