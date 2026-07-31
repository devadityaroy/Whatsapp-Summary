import React, { useState, useEffect } from "react";
import { ChatStats } from "../../types";
import { GlassCard } from "../ui";
import { Target, TrendingUp, Edit2, Check, Flame } from "lucide-react";
import { motion } from "motion/react";

export const WeeklyGoal = ({ stats }: { stats: ChatStats }) => {
  const [goal, setGoal] = useState(1000);
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(goal.toString());
  
  // Calculate messages in the last 7 days of the chat
  const sortedDates = Object.keys(stats.messagesPerDay).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
  const last7Dates = sortedDates.slice(-7);
  const messagesLast7Days = last7Dates.reduce((sum, date) => sum + stats.messagesPerDay[date], 0);

  const progress = Math.min((messagesLast7Days / goal) * 100, 100);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const handleSave = () => {
    const newGoal = parseInt(inputValue, 10);
    if (!isNaN(newGoal) && newGoal > 0) {
      setGoal(newGoal);
    } else {
      setInputValue(goal.toString());
    }
    setIsEditing(false);
  };

  return (
    <GlassCard className="p-8 bg-[#0a0a0c]/80 backdrop-blur-2xl border-white/5 flex flex-col flex-1 relative overflow-hidden min-h-[350px]">
      {/* Background flare */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-600/10 rounded-full blur-[80px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-600/10 rounded-full blur-[60px] -z-10 pointer-events-none" />

      <div className="flex items-center justify-between mb-8 z-10">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 shadow-lg backdrop-blur-md">
            <Target className="w-5 h-5 text-fuchsia-400" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-lg">Weekly Goal</h3>
            <p className="text-xs text-slate-400 font-medium">Messages in last 7 active days</p>
          </div>
        </div>
        
        {!isEditing ? (
          <button 
            onClick={() => setIsEditing(true)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        ) : (
          <button 
            onClick={handleSave}
            className="p-2 bg-fuchsia-500/20 text-fuchsia-400 hover:bg-fuchsia-500 hover:text-white rounded-full transition-colors"
          >
            <Check className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 py-4">
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* SVG Progress Circle */}
          <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_15px_color-mix(in_srgb,var(--color-fuchsia-500)_30%,transparent)]">
            {/* Background track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              fill="transparent"
              className="text-white/5"
            />
            {/* Progress line */}
            <motion.circle
              cx="80"
              cy="80"
              r={radius}
              stroke="url(#gradient)"
              strokeWidth="10"
              fill="transparent"
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              style={{ strokeDasharray: circumference }}
              className="drop-shadow-lg"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-fuchsia-500)" /> {/* fuchsia-500 */}
                <stop offset="100%" stopColor="var(--color-purple-600)" /> {/* purple-600 */}
              </linearGradient>
            </defs>
          </svg>

          {/* Center text */}
          <div className="absolute flex flex-col items-center justify-center">
            {isEditing ? (
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                className="w-20 bg-black/40 border border-fuchsia-500/50 rounded-lg text-center text-xl font-display font-black text-white py-1 outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400"
                autoFocus
              />
            ) : (
              <>
                <motion.span 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="text-3xl font-display font-black text-white"
                >
                  {Math.round(progress)}%
                </motion.span>
              </>
            )}
          </div>
        </div>
        
        <div className="mt-8 w-full">
          <div className="flex justify-between items-end mb-2">
            <div className="flex items-center space-x-1.5">
              <TrendingUp className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-300">{messagesLast7Days.toLocaleString()}</span>
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">/ {goal.toLocaleString()} msgs</span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-600 rounded-full"
            />
          </div>
          
          {progress >= 100 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-4 py-2 px-3 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl flex items-center justify-center space-x-2"
            >
              <Flame className="w-4 h-4 text-fuchsia-400" />
              <span className="text-xs font-bold text-fuchsia-300">Goal smashed! You're on fire!</span>
            </motion.div>
          )}
        </div>
      </div>
    </GlassCard>
  );
};
