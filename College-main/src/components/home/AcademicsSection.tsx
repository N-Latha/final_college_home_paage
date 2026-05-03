import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { departmentFeatures } from '../../data/homeData';
import TiltCard from '../../../components/TiltCard';

const cardVariants = {
   hidden: { opacity: 0, y: 24 },
   visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } })
};

const DeptCard: React.FC<{ dept: any; i: number }> = ({ dept, i }) => (
   <motion.div
      custom={i}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="h-full"
   >
      <TiltCard className="h-full">
         <div className="group relative bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.14)] transition-all duration-500 border border-gray-100/80 overflow-hidden flex flex-col h-full">
            {/* Image */}
            <div className="h-44 w-full relative overflow-hidden rounded-t-2xl flex-shrink-0">
               <img
                  src={dept.img}
                  alt={dept.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
               <div className={`absolute top-3 right-3 ${dept.color} text-white px-2.5 py-0.5 rounded-full text-[10px] font-black shadow-md`}>
                  {dept.code}
               </div>
               <h3 className="absolute bottom-3 left-4 text-lg font-black text-white leading-tight">{dept.name}</h3>
            </div>
            {/* Body */}
            <div className="p-5 flex-grow flex flex-col justify-between">
               <p className="text-secondary-500 text-[13px] leading-relaxed mb-3">
                  {dept.desc}
               </p>
               <Link
                  to="/departments"
                  aria-label={`View Details for ${dept.name}`}
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-primary-500 group-hover:text-secondary-900 transition-all duration-300"
               >
                  View Details <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
               </Link>
            </div>
         </div>
      </TiltCard>
   </motion.div>
);

const AcademicsSection: React.FC = () => {
   return (
      <section id="academics" className="min-h-[130vh] flex items-center bg-secondary-50/70 relative overflow-hidden">
         <div className="container mx-auto px-4 md:px-10 max-w-7xl w-full flex flex-col py-12">

            {/* Header */}
            <motion.div
               initial={{ opacity: 0, y: -20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
               className="text-center mb-10"
            >
               <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-3">
                  Academics
               </span>
               <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tight text-secondary-900 leading-tight mb-3">
                  Our Departments
               </h2>
               <p className="text-secondary-500 text-sm max-w-xl mx-auto mb-4">
                  Explore our B.Tech curriculum, academic regulations, and semester-wise syllabi designed in line with the latest industry needs.
               </p>
               <div className="flex flex-wrap justify-center gap-2 text-[11px] font-semibold mb-3">
                  <a href="#!" className="px-3 py-1 rounded-full border border-gray-200 bg-white hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300">Academic Calendar</a>
                  <a href="#!" className="px-3 py-1 rounded-full border border-gray-200 bg-white hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300">Curriculum &amp; Regulations</a>
                  <a href="https://liet.in/blog/btech-syllabus-subjects.html" target="_blank" rel="noopener noreferrer" className="px-3 py-1 rounded-full border border-gray-200 bg-white hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300">Syllabus</a>
                  <a href="#!" className="px-3 py-1 rounded-full border border-gray-200 bg-white hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300">Academic Council</a>
               </div>
               <Link to="/departments" aria-label="View All Departments" className="inline-flex items-center gap-1.5 text-primary-500 font-bold uppercase tracking-widest text-xs hover:text-secondary-900 transition-all duration-300 group">
                  View All <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </Link>
            </motion.div>

            {/* Cards Grid — 3-col on large, 2-col on medium */}
            <div className="flex flex-wrap justify-center gap-6">
               {departmentFeatures.map((dept, i) => (
                  <div key={dept.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] max-w-[380px]" style={{ height: '320px' }}>
                     <DeptCard dept={dept} i={i} />
                  </div>
               ))}
            </div>

         </div>
      </section>
   );
};

export default AcademicsSection;
