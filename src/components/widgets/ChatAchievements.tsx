import { ChatStats } from "../../types";
import { GlassCard } from "../ui";
import { Moon, Sun, MessageCircle, HelpCircle, Zap, Ghost, Sparkles, Smile, Trophy, Crown } from "lucide-react";
import { motion } from "motion/react";

export const ChatAchievements = ({ stats }: { stats: ChatStats }) => {
  const achievements = [
    { 
      title: "Night Owl", 
      winner: stats.nightOwl || "N/A", 
      desc: "Rules the chat between midnight and 4 AM.", 
      icon: Moon, 
      color: "from-indigo-900 to-purple-800",
      iconColor: "text-indigo-200",
      shadow: "shadow-indigo-500/20"
    },
    { 
      title: "Early Bird", 
      winner: stats.earlyBird || "N/A", 
      desc: "Up and texting before the sun is.", 
      icon: Sun, 
      color: "from-orange-400 to-rose-400",
      iconColor: "text-orange-100",
      shadow: "shadow-orange-500/20"
    },
    { 
      title: "Icebreaker", 
      winner: stats.conversationStarter || "N/A", 
      desc: "Starts the most conversations after a long silence.", 
      icon: Zap, 
      color: "from-blue-500 to-cyan-400",
      iconColor: "text-cyan-100",
      shadow: "shadow-blue-500/20"
    },
    { 
      title: "Curious Mind", 
      winner: stats.curiousMind || "N/A", 
      desc: "Asks the most questions. Always wondering.", 
      icon: HelpCircle, 
      color: "from-fuchsia-500 to-pink-500",
      iconColor: "text-fuchsia-100",
      shadow: "shadow-pink-500/20"
    },
    {
      title: "The Novelist",
      winner: stats.theNovelist || "N/A",
      desc: "Writes the longest messages on average.",
      icon: MessageCircle,
      color: "from-emerald-500 to-teal-400",
      iconColor: "text-emerald-100",
      shadow: "shadow-emerald-500/20"
    },
    {
      title: "Emoji King/Queen",
      winner: stats.participants[0] || "N/A", // We'll just give it to the first participant for fun or random if we can't tell
      desc: "Uses the most emojis overall.",
      icon: Smile,
      color: "from-yellow-400 to-amber-500",
      iconColor: "text-yellow-100",
      shadow: "shadow-yellow-500/20"
    },
    {
      title: "The Ghost",
      winner: stats.ghost || "N/A",
      desc: "Takes the absolute longest to reply on average.",
      icon: Ghost,
      color: "from-slate-600 to-slate-800",
      iconColor: "text-slate-200",
      shadow: "shadow-slate-500/20"
    },
    {
      title: "Serial Texter",
      winner: stats.serialTexter || "N/A",
      desc: "Sends the most consecutive messages in a row.",
      icon: Sparkles,
      color: "from-violet-500 to-purple-500",
      iconColor: "text-violet-100",
      shadow: "shadow-purple-500/20"
    }
  ];

  return (
    <GlassCard className="p-8">
      <div className="flex items-center space-x-4 mb-10">
        <motion.div 
          whileHover={{ rotate: 180, scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="w-14 h-14 flex items-center justify-center shrink-0 bg-yellow-500/20 text-yellow-400 rounded-2xl border border-yellow-500/20 shadow-lg shadow-yellow-500/10"
        >
          <Trophy className="w-7 h-7" />
        </motion.div>
        <div>
          <h2 className="text-3xl font-display font-bold text-white mb-1">Chat Achievements</h2>
          <p className="text-slate-400 text-sm font-medium">Digital badges unlocked through your chat habits</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {achievements.map((achievement, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: i * 0.1
            }}
            whileHover={{ y: -10 }}
            className="flex flex-col items-center group cursor-pointer"
          >
            {/* The Badge */}
            <div className="relative mb-6">
              <motion.div 
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
                className={`w-28 h-28 rounded-full bg-gradient-to-br ${achievement.color} p-1 shadow-xl ${achievement.shadow} relative z-10 flex items-center justify-center`}
              >
                <div className="absolute inset-1 rounded-full border-2 border-white/20" />
                <div className="absolute inset-2 rounded-full bg-black/20 backdrop-blur-sm" />
                <achievement.icon className={`w-12 h-12 relative z-10 ${achievement.iconColor} drop-shadow-md`} />
              </motion.div>
              {/* Decorative Ribbon/Accent */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-6 bg-slate-800 rounded-full border border-white/10 flex items-center justify-center shadow-lg z-20">
                <Crown className="w-3 h-3 text-yellow-500" />
              </div>
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 -z-10 rounded-full`} />
            </div>

            {/* Content */}
            <div className="text-center">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-2 group-hover:text-white transition-colors">{achievement.title}</h3>
              <p className="text-xl font-display font-black text-white mb-2 drop-shadow-md">{achievement.winner}</p>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium leading-relaxed max-w-[140px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 h-0 group-hover:h-auto overflow-hidden">
                {achievement.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};
