import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";
import { EXPERIENCES } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono font-medium mb-3">
            <span>// 04. CAREER & EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-md text-center mt-3 text-sm sm:text-base">
            Hands-on internships and intensive engineering programs driving real software delivery.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Timeline Items */}
        <div className="relative border-l-2 border-slate-800 dark:border-slate-800 light:border-slate-200 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full border-4 border-slate-950 dark:border-slate-950 light:border-white bg-cyan-500 group-hover:scale-125 transition-transform shadow-md shadow-cyan-500/30" />

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-3xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white backdrop-blur-md hover:border-cyan-500/30 transition-all">
                
                {/* Meta Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm sm:text-base mt-1">
                      <FiBriefcase className="w-4 h-4 shrink-0" />
                      <span>{exp.company}</span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <FiCalendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Outcome-focused bullet points */}
                <div className="space-y-2.5 mb-6">
                  {exp.achievements.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600">
                      <FiCheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
