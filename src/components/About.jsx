import React from "react";
import { motion } from "framer-motion";
import { FiCode, FiLayers, FiZap, FiUserCheck } from "react-icons/fi";
import { PERSONAL_INFO, QUICK_STATS } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

const FOCUS_PILLARS = [
  {
    icon: FiCode,
    title: "Full-Stack System Design",
    description: "Designing end-to-end web architectures—from React frontend component structures down to Express middleware and MongoDB schemas.",
  },
  {
    icon: FiZap,
    title: "Performance & DX",
    description: "Prioritizing responsive page loads, clean component abstractions, zero unnecessary re-renders, and intuitive developer experience.",
  },
  {
    icon: FiLayers,
    title: "Secure Authentication",
    description: "Implementing production-ready JWT token rotation, RBAC authorization middleware, and OAuth integrations for real-world security.",
  },
  {
    icon: FiUserCheck,
    title: "Problem-Solving Mindset",
    description: "Approaching projects with curiosity and pragmatic execution—building software that solves real user and business problems.",
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono font-medium mb-3">
            <span>// 01. BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            About <span className="text-gradient">Abdul Samad</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Two-Column Grid: Narrative & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Main Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed text-base sm:text-lg"
          >
            {PERSONAL_INFO.about.split("\n\n").map((paragraph, index) => (
              <p key={index} className="font-normal">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {QUICK_STATS.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/60 dark:bg-slate-900/60 light:bg-white shadow-lg backdrop-blur-sm flex flex-col justify-between"
              >
                <span className="text-xs font-mono text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-semibold mb-2">
                  {stat.label}
                </span>
                <span className="text-2xl font-heading font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
                  {stat.value}
                </span>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Core Pillars / Strengths */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOCUS_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-slate-800/70 dark:border-slate-800/70 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50 hover:border-cyan-500/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-normal">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
