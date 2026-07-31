import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { Flame, MessageCircleHeart } from "lucide-react";
import { motion } from "motion/react";

export const RoastAndEmojis = ({ analysis }: { analysis: AIAnalysis }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      <GlassCard className="p-8 group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-red-500/10 pointer-events-none" />
        <div className="flex items-center space-x-4 mb-6 relative z-10">
          <motion.div 
            whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 0] }}
            className="w-14 h-14 flex items-center justify-center shrink-0 bg-violet-500/20 text-violet-400 rounded-2xl border border-violet-500/20 shadow-lg shadow-violet-500/10"
          >
            <Flame className="w-7 h-7" />
          </motion.div>
          <h2 className="text-3xl font-display font-bold text-white">AI Roast</h2>
        </div>
        <motion.p 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-200 leading-relaxed font-medium relative z-10 italic"
        >
          "{analysis.roast || "You two are so boring I fell asleep parsing this file. Next."}"
        </motion.p>
      </GlassCard>

      <GlassCard className="p-8 group relative overflow-hidden" delay={0.2}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-violet-500/10 pointer-events-none" />
        <div className="flex items-center space-x-4 mb-6 relative z-10">
          <motion.div 
            whileHover={{ scale: 1.2, y: -5 }}
            className="w-14 h-14 flex items-center justify-center shrink-0 bg-purple-600/20 text-purple-500 rounded-2xl border border-purple-600/20 shadow-lg shadow-purple-600/10"
          >
            <MessageCircleHeart className="w-7 h-7" />
          </motion.div>
          <h2 className="text-3xl font-display font-bold text-white">Emoji Translator</h2>
        </div>
        
        <div className="space-y-4 relative z-10">
          {analysis.emojiTranslator?.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + (i * 0.1) }}
              whileHover={{ scale: 1.05, x: -5 }}
              className="flex items-start space-x-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-purple-600/30 hover:bg-purple-600/5 transition-colors"
            >
              <span className="text-3xl drop-shadow-md">{item.emojis}</span>
              <div className="flex items-center">
                <span className="text-sm font-medium text-slate-300">{item.meaning}</span>
              </div>
            </motion.div>
          ))}
          
          {(!analysis.emojiTranslator || analysis.emojiTranslator.length === 0) && (
            <p className="text-slate-400 font-medium">No emojis to translate.</p>
          )}
        </div>
      </GlassCard>
    </div>
  );
};
