import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../utils/portfolioData";
import { Sparkles, GraduationCap, Award, Briefcase } from "lucide-react";

export default function About() {
  const { profile } = portfolioData;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const statCards = [
    { icon: <Briefcase size={22} className="text-violet-500" />, label: "Internships", value: "1 Done" },
    { icon: <GraduationCap size={22} className="text-indigo-500" />, label: "Education", value: "B.Tech CSE" },
    { icon: <Award size={22} className="text-cyan-500" />, label: "Certifications", value: "5+ Earned" }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-slate-100/30 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About <span className="text-gradient font-bold">Me</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Bio & Objective */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-slate-700 dark:text-slate-300"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold font-heading text-slate-800 dark:text-white flex items-center gap-2">
              <Sparkles size={20} className="text-indigo-500" />
              My Journey
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">
              {profile.bio}
            </p>

            {/* Objective Card (Glassmorphic) */}
            <div className="relative p-6 rounded-2xl glass border-l-4 border-l-indigo-500 border-slate-200/50 dark:border-slate-800/50 shadow-md">
              <h4 className="text-sm font-mono uppercase tracking-wider text-indigo-500 dark:text-indigo-400 font-bold mb-2">
                Career Objective
              </h4>
              <p className="text-sm sm:text-base italic leading-relaxed text-slate-600 dark:text-slate-400">
                "{profile.objective}"
              </p>
            </div>
          </motion.div>

          {/* Right Side: Stats Cards */}
          <motion.div
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }
            }}
          >
            {statCards.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="p-6 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-md flex items-center lg:items-start gap-4 hover:shadow-lg dark:hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/50 flex-shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <span className="block text-xs font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                    {stat.label}
                  </span>
                  <span className="text-lg font-bold text-slate-800 dark:text-white mt-1 block">
                    {stat.value}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
