import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const leaders = [
   {
      title: "Chairperson",
      name: "Jonnalagadda Padmavathy",
      img: "/chairperson.png",
      quote: "Every student has limitless potential — our mission is to ignite it with courage, curiosity, and character.",
      objectFit: "object-cover object-top"
   },
   {
      title: "Secretary",
      name: "Sri Aluru Sambasiva Reddy",
      img: "/secretary.png",
      quote: "With discipline, empathy and opportunity, we shape graduates who serve society with integrity and innovation.",
      objectFit: "object-cover"
   },
   {
      title: "Principal",
      name: "Dr. G. Balakrishna",
      img: "/principal.png",
      quote: "Our goal is to blend strong fundamentals with real-world exposure, so every SRIT graduate leads with knowledge, humility, and responsibility.",
      objectFit: "object-cover object-top"
   }
];

const LeadershipSection: React.FC = () => {
   const [currentIndex, setCurrentIndex] = useState(0);
   const [isPaused, setIsPaused] = useState(false);
   const [direction, setDirection] = useState(0);

   const nextSlide = useCallback(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % leaders.length);
   }, []);

   const prevSlide = useCallback(() => {
      setDirection(-1);
      setCurrentIndex((prev) => (prev - 1 + leaders.length) % leaders.length);
   }, []);

   useEffect(() => {
      if (isPaused) return;
      const timer = setInterval(nextSlide, 3500);
      return () => clearInterval(timer);
   }, [isPaused, nextSlide]);

   const variants = {
      enter: (direction: number) => ({
         x: direction > 0 ? 500 : -500,
         opacity: 0,
         scale: 0.98
      }),
      center: {
         x: 0,
         opacity: 1,
         scale: 1
      },
      exit: (direction: number) => ({
         x: direction < 0 ? 500 : -500,
         opacity: 0,
         scale: 0.98
      })
   };

   return (
      <section className="min-h-screen flex flex-col items-center justify-center py-24 bg-[#FCFCFB] relative overflow-hidden cursor-default">
         {/* Warm Academic Background Decor */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#fdfbf7,transparent)] opacity-60 -z-10" />
         <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-100/10 blur-[120px] -z-10" />
         <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary-100/5 blur-[120px] -z-10" />

         <div className="container mx-auto px-4 md:px-12 max-w-7xl relative z-10 flex flex-col items-center">
            <div className="text-center mb-20 px-4">
               <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="inline-block px-6 py-2 rounded-full bg-primary-50 text-primary-600 font-bold uppercase tracking-[0.4em] text-[10px] mb-6 shadow-sm border border-primary-100/50"
               >
                  Our Guiding Light
               </motion.span>
               <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tight text-secondary-900 drop-shadow-sm">
                  Leadership
               </h2>
            </div>

            <div 
               className="relative w-full max-w-5xl h-[680px] md:h-[480px]"
               onMouseEnter={() => setIsPaused(true)}
               onMouseLeave={() => setIsPaused(false)}
            >
               <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                     key={currentIndex}
                     custom={direction}
                     variants={variants}
                     initial="enter"
                     animate="center"
                     exit="exit"
                     transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1]
                     }}
                     className="absolute inset-0 w-full flex flex-col md:flex-row items-center md:items-stretch bg-[#FAF9F6] rounded-[3rem] p-6 md:p-12 shadow-[0_45px_90px_-15px_rgba(30,41,59,0.08)] border border-primary-500/5 backdrop-blur-sm group overflow-hidden"
                  >
                     {/* Prestige Accent: Pattern & Frames */}
                     <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle_at_top_right,#f25a2208,transparent)] rounded-full -mr-12 -mt-12 pointer-events-none" />
                     
                     {/* Left Side: Profile Image with Elegant Frame */}
                     <div className="w-full md:w-[350px] lg:w-[380px] h-72 md:h-auto relative overflow-hidden rounded-[2.5rem] border-4 border-white shadow-xl bg-white flex-shrink-0 z-10">
                        <motion.img 
                           src={leaders[currentIndex].img} 
                           alt={leaders[currentIndex].name}
                           className={`w-full h-full ${leaders[currentIndex].objectFit} transition-all duration-1000`}
                           whileHover={{ scale: 1.05 }}
                        />
                     </div>

                     {/* Right Side: Traditional Typography with Modern Spacing */}
                     <div className="mt-10 md:mt-0 md:ml-16 flex flex-col justify-center flex-grow relative z-10">
                        <div className="space-y-3 mb-8">
                           <div className="flex items-center gap-3">
                              <span className="text-primary-500 font-extrabold uppercase tracking-[0.4em] text-[12px] block">
                                 {leaders[currentIndex].title}
                              </span>
                              <div className="h-[1.5px] w-12 bg-primary-500/20 rounded-full"></div>
                           </div>
                           <h3 className="text-4xl md:text-6xl font-black text-secondary-900 leading-tight tracking-tight">
                              {leaders[currentIndex].name}
                           </h3>
                        </div>

                        <div className="relative mb-10">
                           <Quote className="absolute -top-10 -left-10 text-primary-500/10 w-24 h-24 pointer-events-none rotate-12" />
                           <p className="text-secondary-800 text-[18px] md:text-[21px] italic leading-relaxed font-medium relative z-10">
                              {leaders[currentIndex].quote}
                           </p>
                        </div>

                        <div className="pt-8 border-t border-secondary-100">
                           <p className="text-secondary-400 text-[11px] font-bold uppercase tracking-[0.3em] mb-2">
                              Srinivasa Ramanujan Institute of Technology
                           </p>
                           <p className="text-primary-600/80 text-[15px] font-semibold italic">
                              Established Excellence in Anantapur
                           </p>
                        </div>
                     </div>
                  </motion.div>
               </AnimatePresence>

               {/* Prestigious UI Controls */}
               <div className="absolute -left-6 md:-left-20 top-1/2 -translate-y-1/2 z-30 flex md:block">
                  <button 
                     onClick={prevSlide}
                     className="p-4 rounded-full bg-white hover:bg-primary-50 shadow-xl border border-secondary-100 text-secondary-400 hover:text-primary-600 transition-all duration-500 cursor-default"
                  >
                     <ChevronLeft size={28} />
                  </button>
               </div>
               <div className="absolute -right-6 md:-right-20 top-1/2 -translate-y-1/2 z-30 flex md:block">
                  <button 
                     onClick={nextSlide}
                     className="p-4 rounded-full bg-white hover:bg-primary-50 shadow-xl border border-secondary-100 text-secondary-400 hover:text-primary-600 transition-all duration-500 cursor-default"
                  >
                     <ChevronRight size={28} />
                  </button>
               </div>
            </div>

            {/* Traditional Slider Dots */}
            <div className="flex gap-4 mt-16">
               {leaders.map((_, i) => (
                  <button
                     key={i}
                     onClick={() => {
                        setDirection(i > currentIndex ? 1 : -1);
                        setCurrentIndex(i);
                     }}
                     className={`h-2 transition-all duration-700 cursor-default rounded-full ${
                        i === currentIndex 
                           ? 'w-12 bg-primary-500 shadow-lg shadow-primary-500/20' 
                           : 'w-2 bg-secondary-200 hover:bg-secondary-300'
                     }`}
                  />
               ))}
            </div>
         </div>
      </section>
   );
};

export default LeadershipSection;
