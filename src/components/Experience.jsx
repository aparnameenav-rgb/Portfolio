import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Calendar } from "lucide-react";
import { portfolioData } from "../utils/portfolioData";

export default function Experience() {
  const { timeline } = portfolioData;

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Education & <span className="text-gradient font-bold">Experience</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 md:border-l-0 md:flex md:flex-col md:items-center">
          
          {/* Vertical central bar (MD and larger) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-[2px] h-full bg-slate-200 dark:bg-slate-800" />

          {timeline.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={item.id}
                className={`relative mb-12 md:mb-16 w-full md:w-[90%] lg:w-[80%] flex flex-col md:flex-row ${
                  isEven ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Connector Dot */}
                <div className="timeline-dot top-8 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-white dark:bg-slate-950" />
                </div>

                {/* Card Wrapper */}
                <motion.div
                  className={`pl-8 md:pl-0 w-full md:w-[46%] ${
                    isEven ? "md:text-right" : "md:text-left"
                  }`}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <div className="p-6 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    
                    {/* Header: Date and Badge */}
                    <div className={`flex flex-wrap gap-2 items-center mb-3 text-xs font-mono text-slate-400 dark:text-slate-500 justify-start ${
                      isEven ? "md:justify-end" : "md:justify-start"
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-indigo-500" />
                        <span>{item.duration}</span>
                      </div>
                      
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        {item.type === "education" ? (
                          <>
                            <GraduationCap size={10} />
                            Edu
                          </>
                        ) : (
                          <>
                            <Briefcase size={10} />
                            Exp
                          </>
                        )}
                      </span>
                    </div>

                    {/* Title & Sub */}
                    <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <h4 className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 mt-1 mb-4">
                      {item.subtitle}
                    </h4>

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
