import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { History } from "lucide-react";
import { motion } from "motion/react";

export const RelationshipReplay = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <GlassCard className="p-8">
      <div className="flex items-center space-x-4 mb-10">
        <motion.div 
          whileHover={{ rotate: -180 }}
          transition={{ duration: 0.6 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-purple-600/20 text-purple-500 rounded-2xl border border-purple-600/20"
        >
          <History className="w-7 h-7" />
        </motion.div>
        <h2 className="text-3xl font-display font-bold text-white">Relationship Replay</h2>
      </div>
      
      <div className="relative border-l-2 border-white/10 ml-6 md:ml-12 space-y-12 pb-4">
        {analysis.relationshipReplay.map((chapter, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2, type: "spring", stiffness: 100 }}
            className="relative pl-10 md:pl-16 group"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: (i * 0.2) + 0.2, type: "spring" }}
              className="absolute -left-[11px] top-4 w-5 h-5 rounded-full bg-[#050308] border-4 border-purple-600 shadow-[0_0_15px_color-mix(in_srgb,var(--color-purple-500)_60%,transparent)] group-hover:scale-125 transition-transform" 
            />
            <motion.div 
              whileHover={{ x: 10, scale: 1.02 }}
              className="bg-white/[0.03] rounded-[2rem] p-8 border border-white/5 group-hover:border-purple-600/40 group-hover:bg-white/[0.06] transition-colors shadow-lg"
            >
              <span className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-3 block">
                Chapter {i + 1}
              </span>
              <h3 className="text-2xl font-display font-bold text-white mb-3">
                {chapter.title}
              </h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                {chapter.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
