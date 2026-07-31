import JSZip from "jszip";
import { isValid } from "date-fns";
import { Message } from "../types";

export const extractTxtFromZip = async (file: File): Promise<string> => {
  const zip = new JSZip();
  const loadedZip = await zip.loadAsync(file);

  for (const filename of Object.keys(loadedZip.files)) {
    if (filename.endsWith(".txt") && !filename.includes("__MACOSX") && !filename.startsWith(".")) {
      const uint8array = await loadedZip.files[filename].async("uint8array");
      const decoder = new TextDecoder('utf-8', { fatal: false });
      const fileData = decoder.decode(uint8array);
      return fileData;
    }
  }
  throw new Error("No .txt file found in the ZIP archive.");
};

export const parseChatTxt = (text: string): Message[] => {
  const lines = text.split("\n");
  const messages: Message[] = [];
  
  // Handles iOS and Android WhatsApp exports
  const lineRegex = /^\[?(\d{1,4}[-/.]\d{1,2}[-/.]\d{1,4})[, ]\s*(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[aApP][mM])?)\]?\s*[-]?\s*([^:]+):\s*(.*)/;
  
  for (const line of lines) {
    const match = line.match(lineRegex);
    
    if (match) {
      const [_, dateStr, timeStr, sender, msgText] = match;
      
      const skipKeywords = [
        "added", "left", "changed", "security code",
        "Messages and calls are end-to-end encrypted",
        "<Media omitted>", "image omitted", "video omitted", "audio omitted",
        "GIF omitted", "sticker omitted"
      ];
      
      if (skipKeywords.some(kw => msgText.includes(kw) || sender.includes(kw))) {
        continue;
      }
      
      // Deterministically parse the hour from timeStr
      let hour = 0;
      const timeMatch = timeStr.match(/(\d+):(\d+)\s*([ap]m)?/i);
      if (timeMatch) {
          let h = parseInt(timeMatch[1], 10);
          const isPM = timeMatch[3] && timeMatch[3].toLowerCase() === 'pm';
          const isAM = timeMatch[3] && timeMatch[3].toLowerCase() === 'am';
          if (isPM && h < 12) h += 12;
          if (isAM && h === 12) h = 0;
          hour = h;
      }
      
      let timestamp = new Date(0); // Deterministic fallback
      try {
          const cleanDate = dateStr.replace(/[-.]/g, '/');
          const cleanTime = timeStr.replace(/([ap]m)/i, (m) => m.toUpperCase());
          
          let parts = cleanDate.split('/');
          if (parts.length === 3) {
              if (parts[2].length === 2) parts[2] = '20' + parts[2];
              if (parts[0].length === 4) {
                 // YYYY/MM/DD
                 const d0 = new Date(`${parts[0]}/${parts[1]}/${parts[2]} ${cleanTime}`);
                 if (isValid(d0)) timestamp = d0;
              } else {
                 // Try MM/DD/YYYY
                 const d1 = new Date(`${parts[0]}/${parts[1]}/${parts[2]} ${cleanTime}`);
                 // Try DD/MM/YYYY
                 const d2 = new Date(`${parts[1]}/${parts[0]}/${parts[2]} ${cleanTime}`);
                 
                 // Prefer the one that is valid. If both valid, we pick based on realistic month limits.
                 if (isValid(d1) && d1.getMonth() + 1 === parseInt(parts[0])) {
                     timestamp = d1;
                 } else if (isValid(d2) && d2.getMonth() + 1 === parseInt(parts[1])) {
                     timestamp = d2;
                 } else if (isValid(d1)) {
                     timestamp = d1;
                 } else if (isValid(d2)) {
                     timestamp = d2;
                 }
              }
          }
      } catch (e) {
          // fallback to epoch
      }

      messages.push({
        date: dateStr,
        time: timeStr,
        hour,
        timestamp,
        sender: sender.trim(),
        text: msgText.trim(),
        originalIndex: messages.length,
      });
    } else {
      if (messages.length > 0) {
        messages[messages.length - 1].text += "\n" + line.trim();
      }
    }
  }

  return messages;
};
