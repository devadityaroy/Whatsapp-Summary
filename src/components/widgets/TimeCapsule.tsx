import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { Quote } from "lucide-react";
import { motion } from "motion/react";

export const TimeCapsule = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <GlassCard className="p-8">
      <div className="flex items-center space-x-4 mb-8">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-purple-600/20 text-purple-500 rounded-2xl border border-purple-600/20"
        >
          <Quote className="w-7 h-7" />
        </motion.div>
        <h2 className="text-3xl font-display font-bold text-white">Chat Time Capsule</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analysis.timeCapsule.map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
            whileHover={{ y: -5 }}
            className="relative bg-white/[0.03] rounded-[2rem] p-8 border border-white/5 hover:border-purple-600/30 hover:bg-white/[0.06] transition-colors flex flex-col group/quote"
          >
            <motion.div
              whileHover={{ rotate: -10, scale: 1.1 }}
              className="absolute top-6 right-6 pointer-events-none"
            >
              <Quote className="w-12 h-12 text-purple-600/10 rotate-180 group-hover/quote:text-purple-600/20 transition-colors" />
            </motion.div>
            <div className="mb-6">
              <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{item.sender}</span>
            </div>
            <p className="text-xl font-display font-medium text-white italic mb-6 leading-relaxed relative z-10 flex-1">
              "{item.text}"
            </p>
            <div className="self-start px-6 py-2 bg-purple-600/20 text-purple-400 text-xs font-bold rounded-full uppercase tracking-wider border border-purple-600/20">
              {item.context}
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
