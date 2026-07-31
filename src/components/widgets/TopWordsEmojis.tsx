import { ChatStats } from "../../types";
import { GlassCard } from "../ui";
import { Smile, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";

export const TopWordsEmojis = ({ stats }: { stats: ChatStats }) => {
  return (
    <>
      <GlassCard className="h-full p-8 flex flex-col">
        <div className="flex items-center space-x-4 mb-8">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-14 h-14 flex items-center justify-center shrink-0 bg-cyan-500/20 text-cyan-400 rounded-2xl border border-cyan-500/20"
          >
            <MessageSquareText className="w-7 h-7" />
          </motion.div>
          <h2 className="text-3xl font-display font-bold text-white">Top Words</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {stats.topWords.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05, type: "spring" }}
              whileHover={{ scale: 1.05 }}
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/5 text-slate-200 font-medium text-sm flex items-center space-x-3 hover:bg-cyan-500/20 hover:border-cyan-500/30 transition-colors cursor-default"
            >
              <span className="font-display font-bold">{item.word}</span>
              <span className="opacity-50 text-xs font-bold bg-black/20 px-3 py-1 rounded-full">{item.count}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
      
      <GlassCard className="h-full p-8 flex flex-col" delay={0.2}>
        <div className="flex items-center space-x-4 mb-8">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -10 }}
            className="w-14 h-14 flex items-center justify-center shrink-0 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/20"
          >
            <Smile className="w-7 h-7" />
          </motion.div>
          <h2 className="text-3xl font-display font-bold text-white">Top Emojis</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {stats.topEmojis.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + (i * 0.05), type: "spring" }}
              whileHover={{ scale: 1.1, rotate: Math.random() > 0.5 ? 10 : -10 }}
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/5 font-medium text-sm flex items-center space-x-3 hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-colors cursor-default"
            >
              <span className="text-2xl drop-shadow-sm">{item.emoji}</span>
              <span className="text-slate-400 text-xs font-bold bg-black/20 px-3 py-1 rounded-full">{item.count}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </>
  );
};
