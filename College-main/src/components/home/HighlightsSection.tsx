import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../../components/AnimatedCounter';
import { highlightStats, quickAccessLinks } from '../../data/homeData';

const HighlightsSection: React.FC = () => {
   return (
      <section
         className="min-h-screen flex items-center relative z-30 py-20 overflow-hidden"
         style={{ background: 'linear-gradient(160deg, #FFF7ED 0%, #FFFFFF 55%, #FFF1E6 100%)' }}
      >
         {/* Soft orange radial blobs */}
         <motion.div
            animate={{ scale: [1, 1.08, 1], x: [0, 20, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-orange-200/25 blur-[100px] pointer-events-none"
         />
         <motion.div
            animate={{ scale: [1, 1.06, 1], y: [0, -20, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-orange-300/15 blur-[90px] pointer-events-none"
         />

         {/* Faint dot pattern */}
         <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
               backgroundImage: 'radial-gradient(#F97316 1px, transparent 1px)',
               backgroundSize: '28px 28px',
            }}
         />

         <div className="container mx-auto px-4 md:px-12 relative z-10">
            <div className="max-w-3xl mx-auto mb-14 text-center">
               {/* Pill badge */}
               <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-50 border border-orange-200/70 text-orange-600 font-bold uppercase tracking-[0.25em] text-[10px] mb-6 shadow-sm"
               >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  Recognitions &amp; Key Statistics
               </motion.span>

               {/* Heading */}
               <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl md:text-5xl font-heading font-black uppercase tracking-tight text-secondary-900 mb-5 leading-tight"
               >
                  Trusted Autonomous{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                     B.Tech Institution
                  </span>
               </motion.h2>

               {/* Animated gradient underline */}
               <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mx-auto mb-6 h-1 w-32 rounded-full origin-left"
                  style={{ background: 'linear-gradient(to right, #F97316, #FDBA74, transparent)' }}
               />

               <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 }}
                  className="text-secondary-500 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
               >
                  NAAC A+ and NBA accredited programs with a strong focus on student-centric learning,
                  outcome-based education, and industry collaboration. Our graduates consistently secure
                  placements in top product and service companies.
               </motion.p>
            </div>

            {/* Stats card */}
            <div className="max-w-5xl mx-auto">
               <div
                  className="rounded-3xl border border-orange-100/80 shadow-[0_8px_40px_rgba(249,115,22,0.07)] p-8 md:p-12 space-y-8 relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(16px)' }}
               >
                  {/* Subtle corner accent */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-orange-100/60 to-transparent rounded-bl-full pointer-events-none" />

                  {/* Stats row */}
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-orange-100/60">
                     {highlightStats.map((item, i) => (
                        <motion.div
                           key={i}
                           initial={{ opacity: 0, y: 24 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                           whileHover={{ y: -6 }}
                           className="flex flex-col items-center text-center px-6 w-full pt-6 md:pt-0 first:pt-0 group cursor-default"
                        >
                           {/* Icon with orange halo */}
                           <div className="relative mb-5">
                              <div className="absolute inset-0 rounded-2xl bg-orange-300/20 blur-md scale-110 group-hover:scale-125 transition-transform duration-500" />
                              <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center border border-orange-200/60 shadow-[0_2px_12px_rgba(249,115,22,0.12)] group-hover:shadow-[0_4px_20px_rgba(249,115,22,0.22)] transition-shadow duration-500"
                                 style={{ background: 'linear-gradient(135deg, #FFF7ED, #FFEDD5)' }}>
                                 <item.icon size={26} className="text-orange-500" />
                              </div>
                           </div>

                           {/* Animated number */}
                           <AnimatedCounter
                              end={item.end}
                              suffix={item.suffix}
                              className="text-4xl font-black text-secondary-900 mb-1.5 font-heading group-hover:text-orange-600 transition-colors duration-300"
                           />
                           <p className="text-secondary-400 font-bold uppercase tracking-wider text-[11px]">
                              {item.label}
                           </p>
                        </motion.div>
                     ))}
                  </div>

                  {/* Quick access */}
                  <div className="pt-6 border-t border-orange-100/60 flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative z-10">
                     <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                        Quick Access
                     </h3>
                     <div className="flex flex-wrap gap-3 text-xs font-semibold">
                        {quickAccessLinks.map((item) => (
                           <a
                              key={item.label}
                              href={item.href}
                              className="px-5 py-2.5 rounded-full bg-white border border-orange-200/60 text-secondary-600 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-[0_4px_16px_rgba(249,115,22,0.25)] transition-all duration-300"
                           >
                              {item.label}
                           </a>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default HighlightsSection;
