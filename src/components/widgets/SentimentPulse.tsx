import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { Activity } from "lucide-react";
import { motion } from "motion/react";

export const SentimentPulse = ({ analysis }: { analysis: AIAnalysis }) => {
  const { sentimentPulse } = analysis;

  if (!sentimentPulse) return null;

  return (
    <GlassCard className="p-8 relative overflow-hidden group">
      {/* Background Pulse Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-500/10 pointer-events-none" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-pink-500/20 rounded-full blur-[60px]"
      />

      <div className="flex items-center space-x-4 mb-8 relative z-10">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 15 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-pink-500/20 text-pink-400 rounded-2xl border border-pink-500/20 shadow-lg shadow-pink-500/10"
        >
          <Activity className="w-6 h-6" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Sentiment Pulse</h2>
          <p className="text-slate-400 text-sm font-medium">The emotional heartbeat of your chat</p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="flex-shrink-0 w-32 h-32 flex items-center justify-center bg-white/5 border border-white/10 rounded-full shadow-2xl relative"
        >
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-pink-500/20 rounded-full blur-xl"
          />
          <span className="text-6xl drop-shadow-lg relative z-10">{sentimentPulse.primaryEmoji}</span>
        </motion.div>

        <div className="flex-1 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-widest mb-3"
          >
            Vibe: {sentimentPulse.mood}
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium"
          >
            "{sentimentPulse.description}"
          </motion.p>
        </div>
      </div>
    </GlassCard>
  );
};
