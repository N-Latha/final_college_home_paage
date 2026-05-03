import React from 'react';
import { motion } from 'framer-motion';
import { newsEvents, examUpdates } from '../../data/homeData';

const NewsEventsSection: React.FC = () => {
   return (
      <section id="news-events" className="py-24 md:py-28 bg-gradient-to-b from-secondary-900 via-secondary-950 to-secondary-950 text-white">
         <div className="container mx-auto px-4 md:px-12 max-w-6xl">
            <div className="text-center mb-16">
               <span className="inline-block px-5 py-2 rounded-full bg-white/10 text-primary-300 font-bold uppercase tracking-[0.2em] text-[11px] mb-4">
                  Stay Updated
               </span>
               <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight">
                  News &amp; Events
               </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
               <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary-400">
                     News &amp; Events
                  </h3>
                  {newsEvents.map((news, i) => (
                     <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center gap-5 group"
                     >
                        <div className="w-3 h-3 rounded-full bg-primary-500 group-hover:scale-150 transition-transform"></div>
                        <div>
                           <div className="text-[11px] text-secondary-400 font-bold uppercase tracking-[0.25em] mb-1">
                              {news.category} • {news.date}
                           </div>
                           <h4 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors">
                              {news.title}
                           </h4>
                        </div>
                     </motion.div>
                  ))}
               </div>
               <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary-400">
                     Exam Corner
                  </h3>
                  <p className="text-secondary-300 text-sm leading-relaxed mb-2">
                     Stay updated with examination notifications, timetables, and results for all B.Tech programmes.
                  </p>
                  <div className="space-y-3">
                     {examUpdates.map((item) => (
                        <div
                           key={item.title}
                           className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 flex flex-col gap-1"
                        >
                           <span className="text-xs text-secondary-400 uppercase tracking-[0.25em] font-bold">
                              {item.date}
                           </span>
                           <span className="text-sm text-white font-semibold">
                              {item.title}
                           </span>
                        </div>
                     ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                     <a
                        href="#!"
                        className="text-xs font-bold uppercase tracking-widest bg-white text-secondary-900 px-4 py-2 rounded-full hover:bg-primary-500 hover:text-white transition-all duration-300"
                     >
                        Exam Notifications
                     </a>
                     <a
                        href="#!"
                        className="text-xs font-bold uppercase tracking-widest border border-white/40 text-white px-4 py-2 rounded-full hover:bg-white/10 transition-colors"
                     >
                        Timetables
                     </a>
                     <a
                        href="#!"
                        className="text-xs font-bold uppercase tracking-widest border border-white/40 text-white px-4 py-2 rounded-full hover:bg-white/10 transition-colors"
                     >
                        Results
                     </a>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default NewsEventsSection;
