import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Check, X } from 'lucide-react';
import { cn } from './ui';

const themes = [
  { id: 'midnight', label: 'Midnight', color: 'bg-purple-500' },
  { id: 'cyberpunk', label: 'Cyberpunk', color: 'bg-pink-500' },
  { id: 'emerald', label: 'Emerald', color: 'bg-emerald-500' },
  { id: 'sunset', label: 'Sunset', color: 'bg-orange-500' },
];

export const ThemeSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState('midnight');

  useEffect(() => {
    if (activeTheme === 'midnight') {
      document.body.removeAttribute('data-theme');
    } else {
      document.body.setAttribute('data-theme', activeTheme);
    }
  }, [activeTheme]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-16 right-0 w-48 p-3 liquid-glass rounded-2xl flex flex-col gap-2 shadow-2xl mb-2"
          >
            <div className="flex justify-between items-center px-2 pb-2 mb-1 border-b border-white/10">
              <span className="text-sm font-bold text-slate-200">App Theme</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setActiveTheme(theme.id)}
                className={cn(
                  "flex items-center justify-between px-3 py-2 rounded-xl transition-all w-full text-left group",
                  activeTheme === theme.id 
                    ? "bg-white/10 text-white" 
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("w-3 h-3 rounded-full shadow-inner", theme.color)} />
                  <span className="text-sm font-medium">{theme.label}</span>
                </div>
                {activeTheme === theme.id && <Check className="w-4 h-4 text-purple-400" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center text-white shadow-lg border border-white/10 hover:bg-white/5 transition-colors group relative"
      >
        <Palette className="w-5 h-5 text-slate-300 group-hover:text-purple-400 transition-colors" />
      </motion.button>
    </div>
  );
};
