import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit because we are sending arrays of messages and stats
  app.use(express.json({ limit: "50mb" }));

  // API Routes
  app.post("/api/analyze", async (req, res) => {
    try {
      const { stats, participants, sampleMessages } = req.body;

      if (!stats || !participants) {
        return res.status(400).json({ error: "Missing required chat data." });
      }

      // Convert the sample messages to a formatted string to pass to the model
      const formattedSample = sampleMessages
        .map((m: any) => `[${m.date} ${m.time}] ${m.sender}: ${m.text}`)
        .join('\n');

      const prompt = `
You are an expert conversational analyst and a highly creative AI.
I am providing you with the overall statistics and a representative sample of a WhatsApp chat between the following participants: ${participants.join(", ")}.

Overall Stats:
Total Messages: ${stats.totalMessages}
Total Active Days: ${stats.totalActiveDays}
Longest Streak: ${stats.longestStreak} days
Messages per participant: ${JSON.stringify(stats.messagesPerUser)}
Top Emojis Used: ${JSON.stringify(stats.topEmojis)}

Here is a sample of their chat history (spanning across their conversation time):
${formattedSample}

Based on this, generate a highly engaging, creative, and fun JSON response containing the following sections. Ensure your tone is fun, modern, and engaging (like a Spotify Wrapped).

Required JSON schema properties:
1. compatibility: object with:
   - score: number (1-100)
   - title: string (e.g., "Chaotic Besties", "Soulmates", "Business Only")
   - description: string (2-3 sentences explaining why)
2. relationshipReplay: array of 3-5 objects representing chapters of their chat history, with:
   - title: string (e.g., "The Awkward Beginning", "The Meme Era")
   - description: string (1-2 sentences summarizing this era)
3. personalities: array of objects representing fun descriptions of participant chat personalities. Each object needs:
   - name: string (participant name)
   - description: string (2-3 sentence fun description, e.g., "The one who always replies with 'lol'", "The midnight philosopher").
4. timeCapsule: array of 3-5 objects highlighting some iconic or favorite messages (you can pull from the sample or generate plausible-sounding hilarious ones based on their style). Each object needs:
   - sender: string
   - text: string
   - context: string (a funny comment about why this was selected)
5. alternateUniverseAwards: array of 3-5 creative awards given to participants. Each object needs:
   - awardName: string (e.g., "CEO of Double Text", "Emoji Economist")
   - winner: string (a participant name)
   - description: string (why they won it)
6. roast: string (A hilarious, slightly savage but loving 2-sentence roast of their overall dynamic).
7. emojiTranslator: array of exactly 3 objects translating their emojis. Each object needs:
   - emojis: string (the emoji or combo of emojis)
   - meaning: string (what it actually means in their chat, e.g., "I am ignoring you but politely")
8. secretDynamic: string (A fun 1-sentence theory on what their dynamic actually is, e.g. "One of you is the tired parent, the other is the feral child.")
9. attachmentStyle: object with:
   - style: string (e.g., "Anxious-Avoidant Dance", "Secure But Chaotic")
   - description: string (why they have this style)
10. toxicityScore: number (1-100, how toxic/savage they are to each other)
11. chaosIndex: string (A short phrase describing their energy level, e.g., "Pure Anarchy", "Zen Garden")
12. eras: array of objects with 'name' and 'description' (Divide their chat history conceptually into 3 distinct "Eras" like Taylor Swift eras based on vibe shifts).
13. redFlags: array of strings (2-3 brutally honest, funny "red flags" based on their texting habits).
14. greenFlags: array of strings (2-3 genuinely sweet "green flags" in their dynamic).
15. sentimentPulse: object with:
    - mood: string (e.g., "Joyful", "Sarcastic", "Serious", "Chaotic", "Melodramatic")
    - description: string (1-2 sentences interpreting the mood based on their emojis)
    - primaryEmoji: string (the single emoji that defines their vibe)
16. smartReplies: array of exactly 3 objects suggesting the best ways to reply to the chat partner based on their style. Each object needs:
    - style: string (e.g., "The Peacemaker", "The Sarcastic Clapback", "The Chaotic Neutral")
    - text: string (the actual suggested reply text)
    - context: string (why this reply works for their specific dynamic)

IMPORTANT: The response MUST be a valid JSON object matching this schema. No markdown formatting outside the JSON, just the JSON.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              compatibility: {
                type: Type.OBJECT,
                properties: {
                  score: { type: Type.NUMBER },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["score", "title", "description"],
              },
              relationshipReplay: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                  },
                  required: ["title", "description"],
                },
              },
              personalities: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                  },
                  required: ["name", "description"],
                },
              },
              timeCapsule: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sender: { type: Type.STRING },
                    text: { type: Type.STRING },
                    context: { type: Type.STRING },
                  },
                  required: ["sender", "text", "context"],
                },
              },
              alternateUniverseAwards: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    awardName: { type: Type.STRING },
                    winner: { type: Type.STRING },
                    description: { type: Type.STRING },
                  },
                  required: ["awardName", "winner", "description"],
                },
              },
              roast: { type: Type.STRING },
              secretDynamic: { type: Type.STRING },
              emojiTranslator: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    emojis: { type: Type.STRING },
                    meaning: { type: Type.STRING },
                  },
                  required: ["emojis", "meaning"],
                },
              },
              attachmentStyle: {
                type: Type.OBJECT,
                properties: {
                  style: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["style", "description"],
              },
              toxicityScore: { type: Type.NUMBER },
              chaosIndex: { type: Type.STRING },
              eras: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                  },
                  required: ["name", "description"],
                }
              },
              redFlags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              greenFlags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              sentimentPulse: {
                type: Type.OBJECT,
                properties: {
                  mood: { type: Type.STRING },
                  description: { type: Type.STRING },
                  primaryEmoji: { type: Type.STRING },
                },
                required: ["mood", "description", "primaryEmoji"],
              },
              smartReplies: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    style: { type: Type.STRING },
                    text: { type: Type.STRING },
                    context: { type: Type.STRING },
                  },
                  required: ["style", "text", "context"],
                }
              },
            },
            required: ["compatibility", "relationshipReplay", "personalities", "timeCapsule", "alternateUniverseAwards", "roast", "secretDynamic", "emojiTranslator", "attachmentStyle", "toxicityScore", "chaosIndex", "eras", "redFlags", "greenFlags", "sentimentPulse", "smartReplies"],
          }
        },
      });

      const responseText = response.text;
      res.json(JSON.parse(responseText || "{}"));
    } catch (error: any) {
      const isRateLimit = error?.status === 429 || 
                          error?.message?.includes("429") || 
                          error?.message?.includes("Quota exceeded");
      
      if (!isRateLimit) {
        console.error("AI Analysis error:", error);
      } else {
        console.log("Rate limit exceeded. Falling back to mock data due to AI error.");
      }

      // Read mock data and return it
      try {
        const mockData = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'mockData.json'), 'utf-8'));
        
        // Dynamically update names based on participants
        const participants = req.body.participants || ["User 1", "User 2"];
        if (participants.length >= 2) {
          mockData.personalities[0].name = participants[0];
          mockData.personalities[1].name = participants[1];
          mockData.timeCapsule[0].sender = participants[0];
          mockData.timeCapsule[1].sender = participants[1];
          mockData.alternateUniverseAwards[0].winner = participants[0];
          mockData.alternateUniverseAwards[1].winner = participants[1];
        }
        
        return res.json(mockData);
      } catch (mockError) {
        console.error("Mock data fallback failed:", mockError);
        res.status(500).json({ error: "Failed to generate AI analysis." });
      }
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
