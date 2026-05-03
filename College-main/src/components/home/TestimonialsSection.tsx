import React from 'react';
import { motion } from 'framer-motion';
import { Quote, GraduationCap } from 'lucide-react';
import { studentTestimonials } from '../../data/homeData';

const cardVariants = {
   hidden: { opacity: 0, y: 40 },
   visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
         delay: i * 0.15,
         duration: 0.7,
         ease: [0.22, 1, 0.36, 1],
      },
   }),
};

const TestimonialsSection: React.FC = () => {
   return (
      <section
         className="relative py-24 md:py-32 overflow-hidden"
         style={{ background: 'linear-gradient(150deg, #FFF7ED 0%, #FFFFFF 40%, #FFF1E6 80%, #FFFBF5 100%)' }}
      >
         {/* Floating orange blobs */}
         <motion.div
            animate={{ scale: [1, 1.1, 1], x: [0, 25, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-20 -left-20 w-[480px] h-[480px] rounded-full bg-orange-200/20 blur-[110px] pointer-events-none"
         />
         <motion.div
            animate={{ scale: [1, 1.07, 1], y: [0, 30, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-10 right-0 w-[400px] h-[400px] rounded-full bg-amber-200/20 blur-[100px] pointer-events-none"
         />
         <motion.div
            animate={{ scale: [1, 1.05, 1], x: [0, -15, 0] }}
            transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-orange-100/30 blur-[80px] pointer-events-none"
         />

         {/* Faint dot pattern */}
         <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
               backgroundImage: 'radial-gradient(#F97316 1px, transparent 1px)',
               backgroundSize: '30px 30px',
            }}
         />

         <div className="container mx-auto px-4 md:px-12 max-w-7xl relative z-10">
            {/* Header */}
            <motion.div
               initial={{ opacity: 0, y: 24 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
               className="text-center mb-20"
            >
               <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-orange-50 border border-orange-200/60 text-orange-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-6 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  <GraduationCap size={11} />
                  Voices of Excellence
               </span>

               <h2 className="text-3xl md:text-5xl font-heading font-black text-secondary-900 tracking-tight mb-4">
                  Student{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400">
                     Achievements
                  </span>
               </h2>

               {/* Animated gradient underline */}
               <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mx-auto mb-6 h-1 w-28 rounded-full origin-left"
                  style={{ background: 'linear-gradient(to right, #F97316, #FDBA74, transparent)' }}
               />

               <p className="text-secondary-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                  Our graduates are redefining excellence — from top-tier placements to path-breaking research.
               </p>
            </motion.div>

            {/* Cards Grid — wider 2-col, shorter cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               {studentTestimonials.map((student, i) => (
                  <motion.div
                     key={i}
                     custom={i}
                     variants={cardVariants}
                     initial="hidden"
                     whileInView="visible"
                     viewport={{ once: true, margin: '-60px' }}
                     whileHover={{ y: -8, scale: 1.01 }}
                     className="group relative rounded-2xl p-8 md:p-10 overflow-hidden flex flex-col cursor-default min-h-[280px]"
                     style={{
                        background: 'rgba(255,255,255,0.75)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(253,186,116,0.25)',
                        boxShadow: '0 8px 32px rgba(249,115,22,0.06)',
                        transition: 'box-shadow 0.4s ease, transform 0.4s ease',
                     }}
                     onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(249,115,22,0.16)';
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(251,146,60,0.45)';
                     }}
                     onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(249,115,22,0.06)';
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(253,186,116,0.25)';
                     }}
                  >
                     {/* Hover inner warm glow */}
                     <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50/60 via-amber-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                     {/* Top row: icon + author */}
                     <div className="flex items-center gap-4 mb-6 relative z-10">
                        {/* Quote icon */}
                        <div className="relative flex-shrink-0">
                           <div className="absolute inset-0 rounded-xl bg-orange-300/20 blur-md scale-125 group-hover:scale-150 transition-transform duration-500" />
                           <div className="relative w-9 h-9 rounded-xl flex items-center justify-center border border-orange-200/50"
                              style={{ background: 'linear-gradient(135deg, #FFF7ED, #FFEDD5)' }}>
                              <Quote size={14} className="text-orange-500 -rotate-6" />
                           </div>
                        </div>
                        {/* Author */}
                        <div className="flex items-center gap-3">
                           <div
                              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm shadow-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                              style={{ background: 'linear-gradient(135deg, #F97316, #FB923C)' }}
                           >
                              {student.name.charAt(0)}
                           </div>
                           <div>
                              <h4 className="font-black text-secondary-800 text-sm uppercase tracking-wide group-hover:text-orange-600 transition-colors duration-300">
                                 {student.name}
                              </h4>
                              <p className="text-orange-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                                 {student.dept}
                              </p>
                           </div>
                        </div>
                     </div>

                     {/* Divider */}
                     <div
                        className="h-px w-full mb-6 relative z-10"
                        style={{ background: 'linear-gradient(to right, #FDBA74, rgba(253,186,116,0.3), transparent)' }}
                     />

                     {/* Quote */}
                     <p className="relative z-10 text-secondary-600 text-[15px] leading-[1.85] font-medium italic flex-grow">
                        &ldquo;{student.quote}&rdquo;
                     </p>
                  </motion.div>
               ))}
            </div>

            {/* Bottom tagline */}
            <motion.p
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.5 }}
               className="text-center text-secondary-300 text-[10px] font-bold uppercase tracking-[0.5em] mt-20"
            >
               Srinivasa Ramanujan Institute of Technology &bull; Established 2008
            </motion.p>
         </div>
      </section>
   );
};

export default TestimonialsSection;
