import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { History, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const ChatEras = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <GlassCard className="p-8 mt-6">
      <div className="flex items-center space-x-4 mb-8">
        <motion.div 
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.6 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-purple-600/20 text-purple-500 rounded-2xl border border-purple-600/20 shadow-lg shadow-purple-600/10 group-hover:scale-110"
        >
          <History className="w-6 h-6" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Relationship Eras</h2>
          <p className="text-slate-400 text-sm font-medium">The narrative arcs of your chat history</p>
        </div>
      </div>

      <div className="relative border-l-2 border-purple-600/30 ml-6 space-y-10 pb-4">
        {analysis.eras?.map((era, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2, type: "spring", stiffness: 100 }}
            className="relative pl-8"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: (i * 0.2) + 0.2, type: "spring" }}
              className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[#050308] border-4 border-purple-600 shadow-[0_0_15px_color-mix(in_srgb,var(--color-purple-500)_60%,transparent)] z-10" 
            />
            <motion.div 
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-white/[0.03] rounded-2xl p-6 border border-white/5 hover:border-purple-600/40 hover:bg-white/[0.06] transition-colors shadow-lg hover:shadow-purple-600/10"
            >
              <div className="flex items-center space-x-2 mb-3">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <h3 className="text-lg font-bold text-white font-display tracking-wide">{era.name}</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{era.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
