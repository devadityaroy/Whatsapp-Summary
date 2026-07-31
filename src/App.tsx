import { useState, useEffect } from 'react';
import { UploadZip } from './components/UploadZip';
import { Dashboard } from './components/Dashboard';
import { extractTxtFromZip, parseChatTxt } from './utils/chatParser';
import { calculateStats } from './utils/statsCalculator';
import { ChatStats, AIAnalysis } from './types';
import { AlertCircle } from 'lucide-react';

import { InteractiveBackground } from './components/InteractiveBackground';
import { ThemeSelector } from './components/ThemeSelector';

import { DashboardSkeleton } from './components/DashboardSkeleton';

export default function App() {
  const [stats, setStats] = useState<ChatStats | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const processFile = async (file: File) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const text = await extractTxtFromZip(file);
      const messages = parseChatTxt(text);
      
      if (messages.length === 0) {
        throw new Error("Could not find valid WhatsApp messages in the file.");
      }

      const localStats = calculateStats(messages);
      
      const sampleSize = 200;
      const step = Math.max(1, Math.floor(messages.length / sampleSize));
      const sampleMessages = [];

      for (let i = 0; i < messages.length; i += step) {
        sampleMessages.push({
          date: messages[i].date,
          time: messages[i].time,
          sender: messages[i].sender,
          text: messages[i].text.substring(0, 200),
        });
        if (sampleMessages.length >= sampleSize) break;
      }

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stats: {
            totalMessages: localStats.totalMessages,
            totalActiveDays: localStats.totalActiveDays,
            longestStreak: localStats.longestStreak,
            messagesPerUser: localStats.messagesPerUser,
            topEmojis: localStats.topEmojis.slice(0, 10),
          },
          participants: localStats.participants,
          sampleMessages
        })
      });

      if (!res.ok) {
        throw new Error("Failed to get AI analysis. Please try again.");
      }

      const aiData = await res.json();
      
      // Artificial delay to show the cool loading screen
      await new Promise(resolve => setTimeout(resolve, 3000));

      setStats(localStats);
      setAiAnalysis(aiData);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setStats(null);
    setAiAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen text-zinc-50 font-sans selection:bg-purple-600/30 transition-colors duration-500 relative overflow-hidden bg-transparent">
      {/* Premium Ambient Background with better colors and movement */}
      <InteractiveBackground />
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {error && (
          <div className="w-full max-w-2xl mx-auto mt-8 px-4 relative z-50">
            <div className="p-4 rounded-xl liquid-glass border border-red-500/30 flex items-center space-x-3 text-red-200 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400" />
              <p className="font-medium text-sm">{error}</p>
            </div>
          </div>
        )}
        
        {isLoading ? (
          <DashboardSkeleton />
        ) : (!stats || !aiAnalysis) ? (
          <UploadZip onFileProcessed={processFile} />
        ) : (
          <>
            <Dashboard stats={stats} aiAnalysis={aiAnalysis} onReset={reset} />
            <ThemeSelector />
          </>
        )}
      </div>
    </div>
  );
}
