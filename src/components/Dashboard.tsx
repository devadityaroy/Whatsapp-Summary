import React, { useState } from "react";
import { ChatStats, AIAnalysis } from "../types";
import { Overview } from "./widgets/Overview";
import { MessagesByUserChart } from "./widgets/MessagesByUserChart";
import { TimelineChart } from "./widgets/TimelineChart";
import { ChatAchievements } from "./widgets/ChatAchievements";
import { TopWordsEmojis } from "./widgets/TopWordsEmojis";
import { CompatibilityReport } from "./widgets/CompatibilityReport";
import { RelationshipReplay } from "./widgets/RelationshipReplay";
import { ChatPersonalities } from "./widgets/ChatPersonalities";
import { TimeCapsule } from "./widgets/TimeCapsule";
import { AlternateUniverseAwards } from "./widgets/AlternateUniverseAwards";
import { RoastAndEmojis } from "./widgets/RoastAndEmojis";
import { QuirkyStats } from "./widgets/QuirkyStats";
import { ChatEras } from "./widgets/ChatEras";
import { RedGreenFlags } from "./widgets/RedGreenFlags";
import { SentimentPulse } from "./widgets/SentimentPulse";
import { SmartReplyGenerator } from "./widgets/SmartReplyGenerator";
import { WeeklyGoal } from "./widgets/WeeklyGoal";
import { ShareableWrapModal } from "./widgets/ShareableWrapModal";
import { ArrowLeft, MessageSquare, LayoutDashboard, BrainCircuit, Trophy, Share2 } from "lucide-react";
import { GlassCard, ScrollReveal } from "./ui";
import { motion, AnimatePresence } from "motion/react";

interface DashboardProps {
  stats: ChatStats;
  aiAnalysis: AIAnalysis;
  onReset: () => void;
}

export const Dashboard = ({ stats, aiAnalysis, onReset }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'behavior' | 'awards'>('overview');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'behavior', label: 'Behavior & Quirks', icon: BrainCircuit },
    { id: 'awards', label: 'AI Analysis & Awards', icon: Trophy },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Sticky Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
        className="flex flex-col lg:flex-row items-center justify-between mb-8 sticky top-2 sm:top-4 z-50 p-3 liquid-glass gap-3 w-full"
      >
        <div className="flex justify-between items-center w-full lg:w-auto lg:flex-1">
          <button 
            onClick={onReset}
            className="group flex items-center space-x-1 sm:space-x-2 text-sm font-bold text-white hover:text-purple-400 transition-colors px-3 sm:px-4 py-2 rounded-full hover:bg-white/5 whitespace-nowrap"
          >
            <motion.div whileHover={{ x: -4 }}>
              <ArrowLeft className="w-5 h-5 transition-transform" />
            </motion.div>
            <span className="hidden sm:inline">Upload New</span>
            <span className="sm:hidden">Back</span>
          </button>
          
          <button
            onClick={() => setIsShareModalOpen(true)}
            className="lg:hidden flex items-center space-x-1 px-4 py-2 bg-purple-600/20 text-purple-400 hover:bg-purple-600 hover:text-white rounded-full font-bold transition-all border border-purple-500/30"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-xs">Share</span>
          </button>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex w-full lg:w-auto max-w-full overflow-x-auto hide-scroll pb-1 -mb-1">
          <div className="flex mx-auto bg-black/20 p-1 sm:p-1.5 rounded-full border border-white/5 relative z-10 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative flex items-center justify-center space-x-1.5 sm:space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-[11px] sm:text-sm font-bold transition-colors whitespace-nowrap outline-none shrink-0 ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute inset-0 bg-purple-600/30 border border-purple-500/30 shadow-[0_0_15px_color-mix(in_srgb,var(--color-purple-500)_30%,transparent)] rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 relative z-10 transition-colors ${isActive ? "text-purple-400" : ""}`} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="hidden lg:flex flex-1 justify-end items-center space-x-4 w-full lg:w-auto">
          <button
            onClick={() => setIsShareModalOpen(true)}
            className="flex items-center space-x-2 px-5 py-2.5 bg-purple-600/20 text-purple-400 hover:bg-purple-600 hover:text-white rounded-full font-bold transition-all border border-purple-500/30 shadow-[0_0_15px_color-mix(in_srgb,var(--color-purple-500)_20%,transparent)]"
          >
            <Share2 className="w-5 h-5" />
            <span>Share Wrap</span>
          </button>
          
          <h1 className="text-2xl font-display font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-400 to-indigo-500 hidden xl:flex items-center space-x-2 drop-shadow-sm pr-4">
            <MessageSquare className="w-6 h-6 text-purple-500" />
            <span>Chat Universe</span>
          </h1>
        </div>
      </motion.div>

      <ShareableWrapModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        stats={stats} 
        aiAnalysis={aiAnalysis} 
      />

      {/* Main Content Dashboard */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {activeTab === 'overview' && (
            <div className="space-y-10">
              {/* Hero Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                  <CompatibilityReport analysis={aiAnalysis} />
                </div>
                <div className="lg:col-span-4"> 
                  <ScrollReveal delay={0.2} className="liquid-glass p-8 flex flex-col justify-center items-center h-full min-h-[300px]">
                      <div className="flex flex-row justify-around items-center w-full gap-4">
                        <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center text-center">
                          <span className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-3 drop-shadow-md">{stats.totalMessages.toLocaleString()}</span>
                          <span className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-purple-500 whitespace-nowrap">Total Msgs</span>
                        </motion.div>
                        <div className="w-px h-16 bg-white/10"></div>
                        <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center text-center">
                          <span className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-3 drop-shadow-md">{stats.totalActiveDays.toLocaleString()}</span>
                          <span className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-violet-400 whitespace-nowrap">Days Texted</span>
                        </motion.div>
                      </div>
                      
                      {/* Secret Dynamic Mini Card */}
                      {aiAnalysis?.secretDynamic && (
                        <div className="mt-10 pt-8 border-t border-white/5 w-full text-center">
                          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-3 block">The Secret Dynamic</span>
                          <p className="text-base md:text-lg font-medium text-slate-200 italic leading-relaxed">"{aiAnalysis.secretDynamic}"</p>
                        </div>
                      )}
                  </ScrollReveal>
                </div>
              </div>

              <ScrollReveal delay={0.1}>
                <Overview stats={stats} />
              </ScrollReveal>
              
              <ScrollReveal delay={0.2} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 flex flex-col">
                  <TimelineChart stats={stats} />
                </div>
                <div className="lg:col-span-4 flex flex-col gap-8">
                  <MessagesByUserChart stats={stats} />
                  <WeeklyGoal stats={stats} />
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={0.3} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <TopWordsEmojis stats={stats} />
              </ScrollReveal>
            </div>
          )}

          {activeTab === 'behavior' && (
            <div className="space-y-10">
              <ScrollReveal><SentimentPulse analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.1}><SmartReplyGenerator analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.2}><ChatAchievements stats={stats} /></ScrollReveal>
              <ScrollReveal delay={0.3}><QuirkyStats stats={stats} analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.1}><ChatPersonalities analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.2}><RedGreenFlags analysis={aiAnalysis} /></ScrollReveal>
            </div>
          )}

          {activeTab === 'awards' && (
            <div className="space-y-10">
              <ScrollReveal><ChatEras analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.1}><TimeCapsule analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.2}><AlternateUniverseAwards analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.3}><RoastAndEmojis analysis={aiAnalysis} /></ScrollReveal>
              <ScrollReveal delay={0.1}><RelationshipReplay analysis={aiAnalysis} /></ScrollReveal>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
