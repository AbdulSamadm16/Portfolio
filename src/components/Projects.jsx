import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiCheckCircle } from "react-icons/fi";
import { PROJECTS } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono font-medium mb-3">
            <span>// 02. FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            Crafted <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-xl text-center mt-3 text-sm sm:text-base">
            Real-world full-stack web applications demonstrating clean architecture, secure authorization, and interactive UIs.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Projects Stack */}
        <div className="space-y-16 lg:space-y-24">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-3xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50/80 backdrop-blur-md hover:border-cyan-500/30 transition-all group"
              >
                
                {/* Visual Image Preview Column */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative rounded-2xl overflow-hidden border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-xl group-hover:shadow-2xl group-hover:shadow-cyan-500/10 transition-all"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[260px] object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Hover Reveal Overlay */}
                    <div className="absolute inset-0 bg-slate-950/70 dark:bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm shadow-lg">
                        <span>Launch Live Demo</span>
                        <FiExternalLink className="w-4 h-4" />
                      </span>
                    </div>
                  </a>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Badge */}
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>0{index + 1} — {project.subtitle}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-4 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description & Problem Solved */}
                  <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="p-4 rounded-xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 mb-6">
                    <div className="flex items-start gap-2.5">
                      <FiCheckCircle className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                      <div className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 leading-normal">
                        <strong className="text-slate-100 dark:text-slate-100 light:text-slate-900 font-semibold">Engineering Focus: </strong>
                        {project.solution}
                      </div>
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-200 text-cyan-300 dark:text-cyan-300 light:text-cyan-800 text-xs font-mono font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 pt-2">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs sm:text-sm shadow-md shadow-cyan-500/20 hover:bg-cyan-400 transition-all"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 dark:border-slate-800 light:border-slate-300 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 font-semibold text-xs sm:text-sm hover:text-cyan-400 transition-colors"
                    >
                      <FiGithub className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>

                </div>

              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;
