import React, { useRef, useState } from 'react';
import { toPng, toCanvas } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { ChatStats, AIAnalysis } from '../../types';
import { X, Download, Share2, Sparkles, MessageSquare, Paintbrush, CalendarHeart, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '../ui';

interface ShareableWrapModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: ChatStats;
  aiAnalysis: AIAnalysis;
}

type ThemeName = 'Midnight' | 'Cyberpunk' | 'Minimalist';

const THEMES = {
  Midnight: {
    bg: 'bg-[#030305]',
    hexBg: '#030305',
    text: 'text-white',
    accent1: 'bg-purple-700/30',
    accent2: 'bg-indigo-600/30',
    border: 'border-white/10',
    cardBg: 'bg-white/5',
    titleGradient: 'from-purple-400 to-indigo-400',
    label1: 'text-purple-400',
    label2: 'text-indigo-400',
    label3: 'text-violet-400',
    iconColor: 'text-purple-400',
    sparkleColor: 'text-indigo-400',
    blend: 'mix-blend-overlay',
  },
  Cyberpunk: {
    bg: 'bg-[#0a0a0c]',
    hexBg: '#0a0a0c',
    text: 'text-[#e0e0ff]',
    accent1: 'bg-pink-600/40',
    accent2: 'bg-cyan-600/30',
    border: 'border-pink-500/30',
    cardBg: 'bg-pink-900/10',
    titleGradient: 'from-pink-400 to-cyan-400',
    label1: 'text-pink-400',
    label2: 'text-cyan-400',
    label3: 'text-yellow-400',
    iconColor: 'text-pink-400',
    sparkleColor: 'text-cyan-400',
    blend: 'mix-blend-overlay',
  },
  Minimalist: {
    bg: 'bg-[#f8f9fa]',
    hexBg: '#f8f9fa',
    text: 'text-slate-900',
    accent1: 'bg-slate-300/50',
    accent2: 'bg-slate-200/50',
    border: 'border-slate-200',
    cardBg: 'bg-white',
    titleGradient: 'from-slate-700 to-slate-900',
    label1: 'text-slate-500',
    label2: 'text-slate-600',
    label3: 'text-slate-500',
    iconColor: 'text-slate-700',
    sparkleColor: 'text-slate-400',
    blend: 'opacity-10',
  }
};

export const ShareableWrapModal = ({ isOpen, onClose, stats, aiAnalysis }: ShareableWrapModalProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [theme, setTheme] = useState<ThemeName>('Midnight');

  const currentTheme = THEMES[theme];

  const handleDownload = async () => {
    if (!wrapRef.current) return;
    try {
      setIsGenerating(true);
      const dataUrl = await toPng(wrapRef.current, {
        cacheBust: true,
        backgroundColor: currentTheme.hexBg,
        pixelRatio: 2,
      });
      
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `chat-universe-wrap-${theme.toLowerCase()}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!wrapRef.current) return;
    try {
      setIsGenerating(true);
      const imgData = await toPng(wrapRef.current, {
        cacheBust: true,
        backgroundColor: currentTheme.hexBg,
        pixelRatio: 2,
      });
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [400, 800]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, 400, 800);
      pdf.save(`chat-universe-wrap-${theme.toLowerCase()}.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          <div className="min-h-full flex items-center justify-center p-4 py-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-[420px] mx-auto"
            >
            {/* Theme Selector */}
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Paintbrush className="w-4 h-4 text-slate-300" />
              {(Object.keys(THEMES) as ThemeName[]).map(t => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    theme === t 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* The Wrap Content to Capture */}
            <div className={`overflow-hidden rounded-[2.5rem] ${currentTheme.bg} border ${currentTheme.border} shadow-2xl relative mb-6 transition-colors duration-500`}>
              
              <div 
                ref={wrapRef} 
                className={`relative p-8 overflow-hidden ${currentTheme.bg} ${currentTheme.text}`}
                style={{ width: '400px', height: '800px', margin: '0 auto' }}
              >
                {/* Background effects for the capture */}
                <div className={`absolute top-[-20%] left-[-20%] w-[300px] h-[300px] ${currentTheme.accent1} rounded-full blur-[80px] transition-colors duration-500`} />
                <div className={`absolute bottom-[-20%] right-[-20%] w-[300px] h-[300px] ${currentTheme.accent2} rounded-full blur-[80px] transition-colors duration-500`} />
                <div className={`absolute inset-0 opacity-[0.05] ${currentTheme.blend}`} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className={`w-5 h-5 ${currentTheme.iconColor}`} />
                      <span className={`font-display font-bold text-sm tracking-widest ${theme === 'Minimalist' ? 'text-slate-800' : 'text-slate-300'}`}>CHAT UNIVERSE</span>
                    </div>
                    <Sparkles className={`w-5 h-5 ${currentTheme.sparkleColor}`} />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-4xl font-display font-black leading-tight mb-2">
                      Our <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.titleGradient}`}>Vibe Check</span>
                    </h2>
                    <div className={`inline-block px-4 py-1.5 rounded-full ${currentTheme.cardBg} border ${currentTheme.border} text-sm font-bold mt-1`}>
                      {aiAnalysis.compatibility.score}% AI Match
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className={`p-4 rounded-2xl ${currentTheme.cardBg} border ${currentTheme.border} backdrop-blur-md`}>
                        <span className={`text-[10px] uppercase tracking-widest font-bold ${currentTheme.label1} block mb-1`}>Total Messages</span>
                        <span className="text-3xl font-display font-black">{stats.totalMessages.toLocaleString()}</span>
                      </div>
                      
                      <div className={`p-4 rounded-2xl ${currentTheme.cardBg} border ${currentTheme.border} backdrop-blur-md flex items-center justify-between`}>
                        <div>
                          <span className={`text-[10px] uppercase tracking-widest font-bold ${currentTheme.label2} block mb-1`}>Top Emoji</span>
                          <span className="text-xl font-bold opacity-80">{stats.topEmojis[0]?.count.toLocaleString() || 0}x</span>
                        </div>
                        <span className="text-4xl">{stats.topEmojis[0]?.emoji || "🤔"}</span>
                      </div>

                      <div className={`p-4 rounded-2xl ${currentTheme.cardBg} border ${currentTheme.border} backdrop-blur-md`}>
                        <span className={`text-[10px] uppercase tracking-widest font-bold ${currentTheme.label3} block mb-1`}>The Dynamic</span>
                        <span className="text-sm font-medium leading-tight">"{aiAnalysis.secretDynamic || aiAnalysis.compatibility.title}"</span>
                      </div>
                    </div>

                    {/* Mini Timeline Section */}
                    <div className="mt-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <CalendarHeart className={`w-4 h-4 ${currentTheme.iconColor}`} />
                        <span className={`text-xs font-bold uppercase tracking-widest ${theme === 'Minimalist' ? 'text-slate-800' : 'text-slate-300'}`}>Eras</span>
                      </div>
                      <div className="space-y-3 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                        {aiAnalysis.eras.slice(0, 2).map((era, i) => (
                          <div key={i} className={`relative pl-8 p-3 rounded-xl ${currentTheme.cardBg} border ${currentTheme.border}`}>
                            <div className={`absolute left-[7px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full ${theme === 'Minimalist' ? 'bg-slate-400' : 'bg-purple-500'} ring-4 ring-${theme === 'Minimalist' ? 'white' : 'black'}`} />
                            <h4 className="text-sm font-bold truncate">{era.name}</h4>
                            <p className="text-[10px] opacity-80 truncate">{era.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  <div className={`mt-4 pt-4 border-t ${currentTheme.border} text-center`}>
                    <p className={`text-[10px] font-bold tracking-widest ${theme === 'Minimalist' ? 'text-slate-400' : 'text-slate-500'} uppercase`}>My Chat Universe Wrap</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button 
                onClick={handleDownload}
                disabled={isGenerating}
                className="flex-1 flex flex-col items-center justify-center p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-colors disabled:opacity-50"
              >
                <Download className="w-5 h-5 mb-1" />
                <span className="text-xs">PNG</span>
              </button>
              <button 
                onClick={handleDownloadPdf}
                disabled={isGenerating}
                className="flex-1 flex flex-col items-center justify-center p-3 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl font-bold transition-colors disabled:opacity-50"
              >
                <FileText className="w-5 h-5 mb-1" />
                <span className="text-xs">PDF</span>
              </button>
              <button 
                onClick={onClose}
                className="p-4 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-colors shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
