import { ChatStats } from "../../types";
import { GlassCard } from "../ui";
import { Hash, Zap, BarChart2, Activity } from "lucide-react";
import { motion } from "motion/react";

export const Overview = ({ stats }: { stats: ChatStats }) => {
  const statBlocks = [
    { label: "Total Words", value: stats.totalWords.toLocaleString(), icon: Hash, color: "text-violet-400", bg: "bg-violet-500/20" },
    { label: "Longest Streak", value: `${stats.longestStreak} days`, icon: Zap, color: "text-violet-400", bg: "bg-violet-500/20" },
    { label: "Avg Msg Length", value: `${Math.round(stats.averageMessageLength)} wds`, icon: BarChart2, color: "text-purple-500", bg: "bg-purple-600/20" },
    { label: "Most Active Day", value: stats.mostActiveDay.date, subValue: `${stats.mostActiveDay.count} msgs`, icon: Activity, color: "text-indigo-400", bg: "bg-indigo-500/20" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {statBlocks.map((stat, i) => (
        <GlassCard key={i} delay={i * 0.1} className="flex flex-col items-center justify-center p-8 text-center">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`w-14 h-14 flex items-center justify-center shrink-0 rounded-2xl ${stat.bg} mb-4 transition-colors`}
          >
            <stat.icon className={`w-7 h-7 ${stat.color}`} />
          </motion.div>
          <motion.p 
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: (i * 0.1) + 0.2, type: "spring" }}
            className="text-3xl md:text-4xl font-display font-black text-white mb-2"
          >
            {stat.value}
          </motion.p>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</h3>
          {stat.subValue && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (i * 0.1) + 0.3 }}
              className={`text-xs font-bold ${stat.color} mt-2 ${stat.bg} px-3 py-1 rounded-full`}
            >
              {stat.subValue}
            </motion.p>
          )}
        </GlassCard>
      ))}
    </div>
  );
};
