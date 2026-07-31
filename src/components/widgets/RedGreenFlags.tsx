import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export const RedGreenFlags = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <GlassCard className="p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent pointer-events-none" />
        <div className="flex items-center space-x-4 mb-8">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -10 }}
            className="w-14 h-14 flex items-center justify-center shrink-0 bg-rose-500/20 text-rose-400 rounded-2xl border border-rose-500/20 shadow-lg shadow-rose-500/10"
          >
            <AlertTriangle className="w-6 h-6" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-display font-bold text-white mb-1">Red Flags</h2>
            <p className="text-slate-400 text-sm font-medium">Brutally honest observations</p>
          </div>
        </div>

        <ul className="space-y-4 relative z-10">
          {analysis.redFlags?.map((flag, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className="flex items-start space-x-3 p-5 bg-rose-500/5 rounded-2xl border border-rose-500/10 hover:bg-rose-500/10 transition-colors"
            >
              <span className="text-rose-400 font-bold mt-0.5">•</span>
              <p className="text-slate-300 text-sm leading-relaxed">{flag}</p>
            </motion.li>
          ))}
        </ul>
      </GlassCard>

      <GlassCard className="p-8 relative overflow-hidden" delay={0.2}>
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
        <div className="flex items-center space-x-4 mb-8">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-14 h-14 flex items-center justify-center shrink-0 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/20 shadow-lg shadow-emerald-500/10"
          >
            <CheckCircle2 className="w-6 h-6" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-display font-bold text-white mb-1">Green Flags</h2>
            <p className="text-slate-400 text-sm font-medium">The wholesome moments</p>
          </div>
        </div>

        <ul className="space-y-4 relative z-10">
          {analysis.greenFlags?.map((flag, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + (i * 0.1) }}
              className="flex items-start space-x-3 p-5 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 hover:bg-emerald-500/10 transition-colors"
            >
              <span className="text-emerald-400 font-bold mt-0.5">•</span>
              <p className="text-slate-300 text-sm leading-relaxed">{flag}</p>
            </motion.li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
};
