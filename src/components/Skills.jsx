import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  RiReactjsLine,
  RiCodeSSlashLine,
} from "react-icons/ri";
import {
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiRedux,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiVite,
  SiVercel,
  SiPostman,
  SiPython,
  SiMysql,
  SiBootstrap,
} from "react-icons/si";
import {
  FaNodeJs,
  FaShieldAlt,
  FaDatabase,
  FaGithub,
  FaNpm,
} from "react-icons/fa";
import { TbApi } from "react-icons/tb";

// Helper component to map string icon names to React Icons
const IconMapper = ({ iconName, className }) => {
  const icons = {
    RiReactjsLine: <RiReactjsLine className={className} />,
    SiJavascript: <SiJavascript className={className} />,
    SiHtml5: <SiHtml5 className={className} />,
    SiTailwindcss: <SiTailwindcss className={className} />,
    SiRedux: <SiRedux className={className} />,
    FaNodeJs: <FaNodeJs className={className} />,
    SiExpress: <SiExpress className={className} />,
    TbApi: <TbApi className={className} />,
    SiJsonwebtokens: <SiJsonwebtokens className={className} />,
    FaShieldAlt: <FaShieldAlt className={className} />,
    SiMongodb: <SiMongodb className={className} />,
    FaDatabase: <FaDatabase className={className} />,
    FaGithub: <FaGithub className={className} />,
    SiVite: <SiVite className={className} />,
    SiVercel: <SiVercel className={className} />,
    SiPostman: <SiPostman className={className} />,
    FaNpm: <FaNpm className={className} />,
    SiPython: <SiPython className={className} />,
    SiMysql: <SiMysql className={className} />,
    SiBootstrap: <SiBootstrap className={className} />,
  };

  return icons[iconName] || <RiCodeSSlashLine className={className} />;
};

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("All");

  const categories = ["All", ...SKILL_CATEGORIES.map((c) => c.category)];

  const filteredCategories =
    activeTab === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.category === activeTab);

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono font-medium mb-3">
            <span>// 03. TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-lg text-center mt-3 text-sm sm:text-base">
            Organized tools and frameworks I leverage daily to engineer full-stack solutions.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all focus:outline-none ${
                activeTab === cat
                  ? "bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20"
                  : "bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-slate-800 dark:hover:bg-slate-800 light:hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <div className="space-y-10">
          <AnimatePresence mode="wait">
            {filteredCategories.map((group) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-3xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white backdrop-blur-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 mb-6">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                      {group.category}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">
                      {group.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 self-start sm:self-auto">
                    {group.skills.length} Technologies
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-4 rounded-2xl border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 flex flex-col items-center justify-center text-center group hover:border-cyan-500/40 hover:-translate-y-1 transition-all"
                    >
                      <div className="mb-3 p-2.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-white text-2xl group-hover:scale-110 transition-transform">
                        <IconMapper iconName={skill.icon} className={`w-7 h-7 ${skill.color}`} />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800 mb-1 group-hover:text-cyan-400 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Skills;
