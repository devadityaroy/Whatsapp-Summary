import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from './ui';
import { Loader2 } from 'lucide-react';

const Shimmer = () => (
  <motion.div
    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
    animate={{ translateX: ['-100%', '200%'] }}
    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
  />
);

export const DashboardSkeleton = () => {
  return (
    <>
      {/* Loading Overlay */}
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none bg-black/40 backdrop-blur-md transition-all duration-500 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="liquid-glass p-10 rounded-[2.5rem] flex flex-col items-center justify-center space-y-8 shadow-[0_0_50px_color-mix(in_srgb,var(--color-purple-500)_15%,transparent)] relative overflow-hidden pointer-events-auto z-10 border border-white/10"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-purple-600 rounded-full blur-[30px] opacity-60 animate-pulse"></div>
            <Loader2 className="w-16 h-16 text-white animate-spin relative z-10 drop-shadow-lg" />
          </div>
          <div className="text-center relative z-10">
            <p className="text-3xl font-display font-black text-white tracking-wide drop-shadow-md">Processing Data...</p>
            <p className="text-purple-300 mt-3 font-medium text-base">Extracting hidden truths from your messages</p>
          </div>
        </motion.div>
      </div>

      <div className="w-full max-w-[1400px] mx-auto pb-24 px-4 sm:px-6 lg:px-8 relative z-10 pt-6 opacity-50 blur-[2px] transition-all duration-500 pointer-events-none">
      {/* Header Skeleton */}
      <div className="flex flex-col xl:flex-row items-center justify-between mb-12 sticky top-6 z-50 p-4 liquid-glass gap-4 xl:gap-0 overflow-hidden">
        <div className="w-32 h-10 bg-white/5 rounded-full relative overflow-hidden">
          <Shimmer />
        </div>
        
        <div className="flex bg-black/20 p-1.5 rounded-full border border-white/5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-24 sm:w-32 h-10 bg-white/5 rounded-full mx-1 relative overflow-hidden">
              <Shimmer />
            </div>
          ))}
        </div>
        
        <div className="w-32 h-10 bg-white/5 rounded-full relative overflow-hidden hidden xl:block">
          <Shimmer />
        </div>
      </div>

      <div className="space-y-10">
        {/* Hero Section Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 h-[300px]">
            <GlassCard className="h-full relative overflow-hidden">
              <Shimmer />
            </GlassCard>
          </div>
          <div className="lg:col-span-4 h-[300px]">
             <GlassCard className="h-full relative overflow-hidden">
              <Shimmer />
             </GlassCard>
          </div>
        </div>

        {/* Overview Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <GlassCard key={i} className="h-48 relative overflow-hidden">
              <Shimmer />
            </GlassCard>
          ))}
        </div>
        
        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col h-[400px]">
            <GlassCard className="flex-1 relative overflow-hidden">
              <Shimmer />
            </GlassCard>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-8 h-[400px]">
            <GlassCard className="flex-1 relative overflow-hidden">
              <Shimmer />
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};
