import React from "react";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiVercel, SiNetlify } from "react-icons/si";
import { PERSONAL_INFO } from "../data/portfolioData";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-950 dark:bg-slate-950 light:bg-slate-50 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Copyright */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-sm font-heading font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">
            {PERSONAL_INFO.name} — {PERSONAL_INFO.role}
          </span>
          <span className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} All rights reserved. Crafted with React & Tailwind CSS.
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4 text-lg">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
          >
            <FiGithub className="w-5 h-5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
          >
            <FiLinkedin className="w-5 h-5" />
          </a>
          <a
            href={PERSONAL_INFO.vercel}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vercel Deployments"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
          >
            <SiVercel className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.netlify}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Netlify Deployments"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
          >
            <SiNetlify className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
          >
            <FiMail className="w-5 h-5" />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          aria-label="Back to Top"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-slate-900"
        >
          <span>BACK TO TOP</span>
          <FiArrowUp className="w-4 h-4 text-cyan-400" />
        </button>

      </div>
    </footer>
  );
};

export default Footer;
