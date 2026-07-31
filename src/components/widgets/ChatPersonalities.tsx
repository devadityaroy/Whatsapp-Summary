import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { UserCheck } from "lucide-react";
import { motion } from "motion/react";

export const ChatPersonalities = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <GlassCard className="p-8">
      <div className="flex items-center space-x-4 mb-8">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/20"
        >
          <UserCheck className="w-7 h-7" />
        </motion.div>
        <h2 className="text-3xl font-display font-bold text-white">Chat Personalities</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analysis.personalities && Array.isArray(analysis.personalities) && analysis.personalities.map((person, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white/[0.03] rounded-[2rem] p-8 border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.06] transition-colors"
          >
            <h3 className="text-2xl font-display font-bold text-white mb-3 flex items-center">
              <span className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center mr-3 text-sm text-indigo-400 border border-indigo-500/30">
                {person.name.charAt(0).toUpperCase()}
              </span>
              {person.name}
            </h3>
            <p className="text-slate-300 leading-relaxed font-medium">{person.description}</p>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
