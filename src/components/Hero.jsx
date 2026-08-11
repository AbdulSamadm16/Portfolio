import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiGithub, FiLinkedin, FiMail, FiTerminal, FiCode, FiCheck, FiCopy } from "react-icons/fi";
import { PERSONAL_INFO } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

const CODE_SNIPPET = `// developer.config.js
const developer = {
  name: "Abdul Samad",
  role: "MERN Stack / Full Stack Developer",
  location: "Coimbatore, India",
  stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
  featuredProject: "EduCore LMS",
  status: "Open to Junior-to-Mid Roles",
  codeFocus: () => {
    return "Scalable APIs + Intuitive Frontend Craft";
  }
};`;

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center">
      {/* Dynamic Background Glow Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Value Proposition */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants} className="mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-cyan-500/30 dark:border-cyan-500/30 light:border-cyan-500/40 text-slate-300 dark:text-slate-300 light:text-slate-700 text-xs font-medium backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-semibold">{PERSONAL_INFO.role}</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-slate-100 dark:text-slate-100 light:text-slate-900 leading-[1.1] mb-6"
            >
              Crafting <span className="text-gradient">clean, high-performance</span> MERN web applications.
            </motion.h1>

            {/* Sub-headline / Value Statement */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-slate-400 dark:text-slate-400 light:text-slate-600 font-normal leading-relaxed mb-8 max-w-2xl"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:bg-cyan-400 hover:shadow-cyan-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View Featured Work</span>
                <FiArrowDownRight className="w-4 h-4 text-slate-950" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-700 dark:border-slate-800 light:border-slate-300 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 text-slate-200 dark:text-slate-200 light:text-slate-800 font-semibold text-sm hover:bg-slate-800 dark:hover:bg-slate-800 light:hover:bg-slate-200 transition-all"
              >
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200/80 w-full"
            >
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/60 transition-colors"
                >
                  <FiGithub className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/60 transition-colors"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email Me"
                  className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/60 transition-colors"
                >
                  <FiMail className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Code Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 w-full"
          >
            <div className="rounded-2xl border border-slate-800/90 dark:border-slate-800/90 light:border-slate-300 bg-slate-950/90 dark:bg-slate-950/90 light:bg-slate-900 text-slate-100 shadow-2xl shadow-cyan-500/5 overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800/90">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <FiTerminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>developer.config.js</span>
                </div>
                <button
                  onClick={handleCopyCode}
                  aria-label="Copy Code Snippet"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 rounded"
                >
                  {copied ? <FiCheck className="w-4 h-4 text-emerald-400" /> : <FiCopy className="w-4 h-4" />}
                </button>
              </div>

              {/* Code Body */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                <pre className="text-slate-300">
                  <code>
                    <span className="text-slate-500">// developer.config.js</span>{"\n"}
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-amber-300">developer</span> = {"{"}{"\n"}
                    {"  "}name: <span className="text-emerald-400">"{PERSONAL_INFO.name}"</span>,{"\n"}
                    {"  "}role: <span className="text-emerald-400">"MERN Stack Developer"</span>,{"\n"}
                    {"  "}location: <span className="text-emerald-400">"Coimbatore, India"</span>,{"\n"}
                    {"  "}stack: [{"\n"}
                    {"    "}<span className="text-cyan-300">"MongoDB"</span>, <span className="text-cyan-300">"Express.js"</span>,{"\n"}
                    {"    "}<span className="text-cyan-300">"React.js"</span>, <span className="text-cyan-300">"Node.js"</span>{"\n"}
                    {"  "}],{"\n"}
                    {"  "}featuredApp: <span className="text-emerald-400">"EduCore LMS"</span>,{"\n"}
                    {"  "}status: <span className="text-amber-400">"Ready for Impact"</span>,{"\n"}
                    {"  "}<span className="text-blue-400">codePhilosophy</span>: () =&gt; {"{"}{"\n"}
                    {"    "}<span className="text-purple-400">return</span>{" "}
                    <span className="text-emerald-400">"Scalable APIs + Clean UI Craft"</span>;{"\n"}
                    {"  "}{"}"}{"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>

              {/* Terminal Footer Bar */}
              <div className="px-4 py-2 bg-slate-900/50 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>UTF-8</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Node.js v20 LTS</span>
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
