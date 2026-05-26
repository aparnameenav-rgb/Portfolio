import React, { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../utils/portfolioData";
import { CheckCircle } from "lucide-react";

export default function Skills() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState("All");

  const categories = ["All", "Frontend", "Backend", "Tools"];

  const filteredSkills = activeTab === "All"
    ? skills
    : skills.filter(skill => skill.category === activeTab);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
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
            My <span className="text-gradient font-bold">Skills</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === category
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25"
                  : "glass hover:bg-slate-100 dark:hover:bg-slate-900/50 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="p-6 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-indigo-500 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-slate-800 dark:text-white font-heading">
                    {skill.name}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 px-2.5 py-1 rounded-md">
                  {skill.category}
                </span>
              </div>

              {/* Progress Slider Display */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                  <span>Proficiency</span>
                  <span>{skill.percentage}%</span>
                </div>
                
                {/* Track */}
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
