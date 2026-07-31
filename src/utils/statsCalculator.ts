import { format, differenceInDays } from "date-fns";
import { Message, ChatStats } from "../types";

const STOP_WORDS = new Set(["the", "and", "a", "to", "of", "in", "i", "is", "that", "it", "on", "you", "this", "for", "but", "with", "are", "have", "be", "at", "or", "as", "was", "so", "if", "out", "not", "we", "my", "your", "they", "just", "like", "what", "about", "me", "do", "can", "will", "all"]);

export const calculateStats = (messages: Message[]): ChatStats => {
  const participantsSet = new Set<string>();
  const messagesPerUser: Record<string, number> = {};
  const messagesPerDay: Record<string, number> = {};
  const messagesByMonthMap: Record<string, number> = {};
  
  let totalWords = 0;
  let totalCharacters = 0;
  
  const wordCounts: Record<string, number> = {};
  const emojiCounts: Record<string, number> = {};
  
  const hourCountsPerUser: Record<string, { [hour: number]: number }> = {};
  const firstMessageOfDayPerUser: Record<string, number> = {};
  
  // Sort messages deterministically
  messages.sort((a, b) => {
    const timeDiff = a.timestamp.getTime() - b.timestamp.getTime();
    if (timeDiff === 0) return a.originalIndex - b.originalIndex;
    return timeDiff;
  });

  let lastMessageTime: Date | null = null;
  
  const laughCount: Record<string, number> = {};
  const apologyCount: Record<string, number> = {};
  let lateNightMessages = 0;
  
  for (const msg of messages) {
    const sender = msg.sender;
    participantsSet.add(sender);
    
    if (laughCount[sender] === undefined) {
      laughCount[sender] = 0;
      apologyCount[sender] = 0;
    }
    
    messagesPerUser[sender] = (messagesPerUser[sender] || 0) + 1;
    totalCharacters += msg.text.length;

    if (msg.hour < 5 || msg.hour >= 23) {
      lateNightMessages++;
    }

    const lowerText = msg.text.toLowerCase();
    if (lowerText.match(/\b(haha|lol|lmao|lmfao)\b/) || lowerText.includes('💀') || lowerText.includes('😭') || lowerText.includes('😂')) {
      laughCount[sender]++;
    }
    if (lowerText.match(/\b(sorry|my bad|apologies|apologize)\b/)) {
      apologyCount[sender]++;
    }
    
    const words = lowerText.match(/\b[\w']+\b/g) || [];
    totalWords += words.length;
    
    for (const word of words) {
        if (!STOP_WORDS.has(word) && word.length > 2) {
            wordCounts[word] = (wordCounts[word] || 0) + 1;
        }
    }
    
    const emojis = msg.text.match(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu) || [];
    for (const emoji of emojis) {
        emojiCounts[emoji] = (emojiCounts[emoji] || 0) + 1;
    }
    
    let formattedDate = msg.date;
    try {
        if (msg.timestamp.getTime() !== 0) {
            formattedDate = format(msg.timestamp, "yyyy-MM-dd");
        }
    } catch(e) {}
    
    messagesPerDay[formattedDate] = (messagesPerDay[formattedDate] || 0) + 1;
    
    try {
      if (msg.timestamp.getTime() !== 0) {
        const monthStr = format(msg.timestamp, "MMM yyyy");
        messagesByMonthMap[monthStr] = (messagesByMonthMap[monthStr] || 0) + 1;
      }
    } catch(e) {}
    
    if (!hourCountsPerUser[sender]) {
        hourCountsPerUser[sender] = {};
    }
    const hour = msg.hour;
    hourCountsPerUser[sender][hour] = (hourCountsPerUser[sender][hour] || 0) + 1;
    
    if (lastMessageTime) {
        const diffMs = msg.timestamp.getTime() - lastMessageTime.getTime();
        if (diffMs > 8 * 60 * 60 * 1000) {
            firstMessageOfDayPerUser[sender] = (firstMessageOfDayPerUser[sender] || 0) + 1;
        }
    }
    lastMessageTime = msg.timestamp;
  }
  
  const dates = Object.keys(messagesPerDay).sort();
  let longestStreak = 0;
  let currentStreak = 0;
  
  for (let i = 0; i < dates.length; i++) {
      if (i === 0) {
          currentStreak = 1;
      } else {
          try {
              const diff = differenceInDays(new Date(dates[i]), new Date(dates[i-1]));
              if (diff === 1) {
                  currentStreak++;
              } else {
                  currentStreak = 1;
              }
          } catch(e) {
              currentStreak = 1;
          }
      }
      if (currentStreak > longestStreak) {
          longestStreak = currentStreak;
      }
  }
  
  let mostActiveDay = { date: "", count: 0 };
  // Sort dates so ties are broken by chronological order
  for (const date of dates) {
      if (messagesPerDay[date] > mostActiveDay.count) {
          mostActiveDay = { date, count: messagesPerDay[date] };
      }
  }
  
  let maxNightOwlTexts = -1;
  let nightOwl = "";
  let maxEarlyBirdTexts = -1;
  let earlyBird = "";
  
  const users = Array.from(participantsSet).sort(); // Alphabetical tie-breaking guarantees consistency
  if (users.length > 0) {
      nightOwl = users[0];
      earlyBird = users[0];
  }
  
  for (const sender of users) {
      const hours = hourCountsPerUser[sender] || {};
      let nightTexts = (hours[0]||0) + (hours[1]||0) + (hours[2]||0) + (hours[3]||0) + (hours[4]||0);
      let earlyTexts = (hours[5]||0) + (hours[6]||0) + (hours[7]||0) + (hours[8]||0) + (hours[9]||0);
      
      if (nightTexts > maxNightOwlTexts) {
          maxNightOwlTexts = nightTexts;
          nightOwl = sender;
      }
      if (earlyTexts > maxEarlyBirdTexts) {
          maxEarlyBirdTexts = earlyTexts;
          earlyBird = sender;
      }
  }
  
  let maxStarters = -1;
  let conversationStarter = users.length > 0 ? users[0] : "";
  for (const sender of users) {
      const count = firstMessageOfDayPerUser[sender] || 0;
      if (count > maxStarters) {
          maxStarters = count;
          conversationStarter = sender;
      }
  }
  
  let maxQuestions = -1;
  let curiousMind = users.length > 0 ? users[0] : "";
  for (const sender of users) {
      const qs = messages.filter(m => m.sender === sender && m.text.includes("?")).length;
      if (qs > maxQuestions) {
          maxQuestions = qs;
          curiousMind = sender;
      }
  }

  let maxAvgLength = -1;
  let theNovelist = users.length > 0 ? users[0] : "";
  for (const sender of users) {
      const userMsgs = messages.filter(m => m.sender === sender);
      const userWords = userMsgs.reduce((acc, m) => acc + (m.text.match(/\b[\w']+\b/g)?.length || 0), 0);
      const avg = userWords / (userMsgs.length || 1);
      if (avg > maxAvgLength) {
          maxAvgLength = avg;
          theNovelist = sender;
      }
  }

  let maxConsecutive = 0;
  let currentConsecutive = 0;
  let lastSender = "";
  let serialTexter = users.length > 0 ? users[0] : "";
  
  const responseTimes: Record<string, number[]> = {};
  users.forEach(u => responseTimes[u] = []);

  let lastMsg: Message | null = null;
  
  for (const msg of messages) {
      if (msg.sender === lastSender) {
          currentConsecutive++;
      } else {
          if (currentConsecutive > maxConsecutive) {
              maxConsecutive = currentConsecutive;
              serialTexter = lastSender;
          }
          currentConsecutive = 1;
          
          if (lastMsg && lastMsg.timestamp.getTime() !== 0 && msg.timestamp.getTime() !== 0) {
              const diffMinutes = (msg.timestamp.getTime() - lastMsg.timestamp.getTime()) / (1000 * 60);
              // Only count if it's less than 24 hours (otherwise it's just a new conversation)
              if (diffMinutes > 0 && diffMinutes < (24 * 60)) {
                  responseTimes[msg.sender].push(diffMinutes);
              }
          }
          
          lastSender = msg.sender;
      }
      lastMsg = msg;
  }
  if (currentConsecutive > maxConsecutive) {
      serialTexter = lastSender;
  }
  
  let maxAvgResponseTime = -1;
  let ghost = users.length > 0 ? users[0] : "";
  for (const sender of users) {
      const times = responseTimes[sender];
      if (times.length > 0) {
          const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
          if (avgTime > maxAvgResponseTime) {
              maxAvgResponseTime = avgTime;
              ghost = sender;
          }
      }
  }
  
  // Stable sort for words and emojis using alphabetical tiebreaker if counts match
  const topWords = Object.entries(wordCounts)
      .sort((a, b) => b[1] !== a[1] ? b[1] - a[1] : a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([word, count]) => ({ word, count }));
      
  const topEmojis = Object.entries(emojiCounts)
      .sort((a, b) => b[1] !== a[1] ? b[1] - a[1] : a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([emoji, count]) => ({ emoji, count }));
      
  const messagesByMonth = Object.entries(messagesByMonthMap)
      .map(([month, count]) => ({ month, count }));

  return {
    totalMessages: messages.length,
    totalWords,
    totalCharacters,
    participants: users,
    messagesPerUser,
    messagesPerDay,
    totalActiveDays: dates.length,
    longestStreak,
    mostActiveDay,
    averageMessageLength: totalWords / (messages.length || 1),
    nightOwl,
    earlyBird,
    conversationStarter,
    curiousMind,
    theNovelist,
    serialTexter,
    ghost,
    topWords,
    topEmojis,
    messagesByMonth,
    lateNightRatio: messages.length > 0 ? (lateNightMessages / messages.length) * 100 : 0,
    laughCount,
    apologyCount
  };
};
