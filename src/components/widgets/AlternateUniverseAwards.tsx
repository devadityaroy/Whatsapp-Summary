import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { Trophy } from "lucide-react";
import { motion } from "motion/react";

export const AlternateUniverseAwards = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <GlassCard className="p-8">
      <div className="flex items-center space-x-4 mb-8">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/20"
        >
          <Trophy className="w-7 h-7" />
        </motion.div>
        <h2 className="text-3xl font-display font-bold text-white">Alternate Universe Awards</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {analysis.alternateUniverseAwards.map((award, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center text-center bg-white/[0.03] rounded-[2rem] p-8 border border-white/5 hover:border-indigo-500/40 hover:bg-white/[0.06] transition-colors"
          >
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 1 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400/20 to-violet-500/20 p-1 mb-6 border border-indigo-500/30 shadow-lg shadow-indigo-500/10"
            >
              <div className="w-full h-full rounded-full bg-[#050308]/50 flex items-center justify-center backdrop-blur-md">
                <span className="text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-violet-500">#{i + 1}</span>
              </div>
            </motion.div>
            <h3 className="text-xl font-display font-bold text-white mb-2">{award.awardName}</h3>
            <p className="text-xs uppercase tracking-widest font-bold text-indigo-400 mb-4">{award.winner}</p>
            <p className="text-sm text-slate-300 font-medium leading-relaxed">{award.description}</p>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
