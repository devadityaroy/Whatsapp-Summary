import { ChatStats, AIAnalysis } from "../../types";
import { GlassCard } from "../ui";
import { Moon, Frown, Smile, Activity, Radar } from "lucide-react";
import { motion } from "motion/react";

export const QuirkyStats = ({ stats, analysis }: { stats: ChatStats, analysis: AIAnalysis }) => {
  const mostApologetic = stats.participants.reduce((a, b) => stats.apologyCount[a] > stats.apologyCount[b] ? a : b, stats.participants[0]);
  const mostLaughs = stats.participants.reduce((a, b) => stats.laughCount[a] > stats.laughCount[b] ? a : b, stats.participants[0]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <GlassCard className="p-8">
        <div className="flex items-center space-x-4 mb-6">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 flex items-center justify-center shrink-0 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/20"
          >
            <Activity className="w-6 h-6" />
          </motion.div>
          <h2 className="text-2xl font-display font-bold text-white">The Vibe Check</h2>
        </div>
        
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">Toxicity Meter</span>
              <span className="text-2xl font-black text-violet-400">{analysis.toxicityScore}%</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.min(100, Math.max(0, analysis.toxicityScore))}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                className="bg-gradient-to-r from-indigo-400 via-indigo-400 to-violet-500 h-3 rounded-full"
              />
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-1">Attachment Style</span>
            <span className="text-lg font-bold text-white block mb-1">{analysis.attachmentStyle?.style || "Unknown"}</span>
            <span className="text-sm text-slate-300 leading-relaxed">{analysis.attachmentStyle?.description || "Not enough data"}</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-1">Chaos Index</span>
            <span className="text-lg font-bold text-purple-500">{analysis.chaosIndex || "Neutral"}</span>
          </motion.div>
        </div>
      </GlassCard>

      <GlassCard className="p-8" delay={0.2}>
        <div className="flex items-center space-x-4 mb-6">
          <motion.div 
            whileHover={{ scale: 1.2, rotate: 90 }}
            className="w-12 h-12 flex items-center justify-center shrink-0 bg-purple-600/20 text-purple-500 rounded-2xl border border-purple-600/20"
          >
            <Radar className="w-6 h-6" />
          </motion.div>
          <h2 className="text-2xl font-display font-bold text-white">Behavioral Quirks</h2>
        </div>
        <div className="space-y-4">
          {[
            { icon: Moon, color: "text-purple-500", label: "Late Night Talks", sub: "Msgs between 12am - 5am", value: `${stats.lateNightRatio.toFixed(1)}%`, valColor: "text-purple-400" },
            { icon: Frown, color: "text-violet-400", label: "The Apologizer", sub: "Says \"sorry\" the most", value: mostApologetic, valColor: "text-white", extra: `${stats.apologyCount[mostApologetic] || 0} times`, extraColor: "text-violet-400" },
            { icon: Smile, color: "text-indigo-400", label: "The Laugh Track", sub: "Says \"lol/haha\" the most", value: mostLaughs, valColor: "text-white", extra: `${stats.laughCount[mostLaughs] || 0} times`, extraColor: "text-indigo-400" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (i * 0.1) }}
              className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <div>
                  <p className="text-sm font-bold text-white">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.sub}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-lg font-bold block ${item.valColor}`}>{item.value}</span>
                {item.extra && <span className={`text-xs font-medium ${item.extraColor}`}>{item.extra}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
