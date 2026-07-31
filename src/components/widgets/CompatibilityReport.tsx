import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { Sparkles, Fingerprint } from "lucide-react";
import { motion } from "motion/react";

export const CompatibilityReport = ({ analysis }: { analysis: AIAnalysis }) => {
  const { compatibility } = analysis;

  return (
    <GlassCard className="h-full flex flex-col md:flex-row items-center gap-12 p-10 md:p-14 overflow-hidden relative group/comp">
      <Fingerprint className="absolute -right-20 -top-20 w-[450px] h-[450px] text-purple-600/10 rotate-12 pointer-events-none transition-transform duration-1000 group-hover/comp:rotate-0" />
      
      <div className="flex-shrink-0 flex items-center justify-center relative w-64 h-64 z-10">
        <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_30px_color-mix(in_srgb,var(--color-indigo-500)_30%,transparent)]">
          <circle cx="128" cy="128" r="116" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/10" />
          <motion.circle 
            initial={{ strokeDashoffset: 728.8 }}
            whileInView={{ strokeDashoffset: 728.8 - (728.8 * compatibility.score) / 100 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
            cx="128" cy="128" r="116" 
            stroke="url(#comp-gradient)" 
            strokeWidth="12" 
            fill="transparent" 
            strokeDasharray={728.8} 
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="comp-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-purple-500)" />
              <stop offset="100%" stopColor="var(--color-fuchsia-500)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span 
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
            className="text-6xl font-display font-black bg-clip-text text-transparent bg-gradient-to-br from-purple-400 to-violet-300 drop-shadow-sm"
          >
            {compatibility.score}%
          </motion.span>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-xs uppercase font-bold tracking-widest text-slate-400 mt-2"
          >
            AI Match
          </motion.span>
        </div>
      </div>
      
      <div className="flex-1 text-center md:text-left z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-purple-600/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6 border border-purple-600/30"
        >
          <Sparkles className="w-4 h-4" />
          <span>Vibe Check</span>
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-6 leading-tight drop-shadow-md"
        >
          {compatibility.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium"
        >
          {compatibility.description}
        </motion.p>
      </div>
    </GlassCard>
  );
};
