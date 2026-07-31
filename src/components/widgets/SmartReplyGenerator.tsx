import { AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { MessageCircle, Sparkles, Wand2 } from "lucide-react";
import { motion } from "motion/react";

export const SmartReplyGenerator = ({ analysis }: { analysis: AIAnalysis }) => {
  const { smartReplies } = analysis;

  if (!smartReplies || smartReplies.length === 0) return null;

  return (
    <GlassCard className="p-8">
      <div className="flex items-center space-x-4 mb-8">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          transition={{ duration: 0.3 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/20 shadow-lg shadow-blue-500/10"
        >
          <Wand2 className="w-7 h-7" />
        </motion.div>
        <div>
          <h2 className="text-3xl font-display font-bold text-white mb-1">Smart Replies</h2>
          <p className="text-slate-400 text-sm font-medium">AI-generated responses tailored to your dynamic</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {smartReplies.map((reply, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -5 }}
            className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
            
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {reply.style}
              </span>
            </div>

            <div className="relative mb-4">
              <div className="absolute -left-3 -top-3 text-4xl text-white/5 font-serif font-black">"</div>
              <p className="text-lg text-white font-medium relative z-10 leading-snug">
                {reply.text}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 mt-auto">
              <div className="flex items-start space-x-2">
                <MessageCircle className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  {reply.context}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
