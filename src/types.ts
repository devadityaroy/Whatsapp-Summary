export interface Message {
  date: string;
  time: string;
  hour: number;
  timestamp: Date;
  sender: string;
  text: string;
  originalIndex: number;
}

export interface DayStat {
  date: string;
  count: number;
}

export interface UserStat {
  name: string;
  messageCount: number;
  wordCount: number;
  charCount: number;
}

export interface ChatStats {
  totalMessages: number;
  totalWords: number;
  totalCharacters: number;
  participants: string[];
  messagesPerUser: Record<string, number>;
  messagesPerDay: Record<string, number>; // date string -> count
  totalActiveDays: number;
  longestStreak: number;
  mostActiveDay: { date: string; count: number };
  averageMessageLength: number; // in words
  nightOwl: string; // name
  earlyBird: string; // name
  conversationStarter: string; // name
  curiousMind: string; // name
  theNovelist: string; // name
  serialTexter: string; // name
  ghost: string; // name
  topWords: { word: string; count: number }[];
  topEmojis: { emoji: string; count: number }[];
  messagesByMonth: { month: string; count: number }[]; // For timeline graph
  lateNightRatio: number; // percentage of messages sent 12am-5am
  laughCount: Record<string, number>;
  apologyCount: Record<string, number>;
}

export interface AIAnalysis {
  compatibility: {
    score: number;
    title: string;
    description: string;
  };
  relationshipReplay: {
    title: string;
    description: string;
  }[];
  personalities: {
    name: string;
    description: string;
  }[];
  timeCapsule: {
    sender: string;
    text: string;
    context: string;
  }[];
  alternateUniverseAwards: {
    awardName: string;
    winner: string;
    description: string;
  }[];
  roast: string;
  emojiTranslator: {
    emojis: string;
    meaning: string;
  }[];
  secretDynamic: string;
  attachmentStyle: {
    style: string;
    description: string;
  };
  toxicityScore: number;
  chaosIndex: string;
  eras: {
    name: string;
    description: string;
  }[];
  redFlags: string[];
  greenFlags: string[];
  sentimentPulse?: {
    mood: string;
    description: string;
    primaryEmoji: string;
  };
  smartReplies?: {
    style: string;
    text: string;
    context: string;
  }[];
}
