import React from "react";
import { motion } from "framer-motion";
import { FiUser, FiCpu, FiAlertTriangle, FiVolume2 } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import { useLanguage } from "../../context/LanguageContext";

const speechLangMap = {
  en: "en-US",
  te: "te-IN",
  kn: "kn-IN",
  ta: "ta-IN",
  hi: "hi-IN",
};

function pickBestVoice(lang) {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  const target = speechLangMap[lang] || "en-US";

  // 1) exact locale match (best)
  let voice =
    voices.find((v) => v.lang?.toLowerCase() === target.toLowerCase()) ||
    // 2) same base lang (ex: hi from hi-IN / hi-XX)
    voices.find((v) => v.lang?.toLowerCase().startsWith(target.split("-")[0].toLowerCase())) ||
    // 3) fallback english
    voices.find((v) => v.lang?.toLowerCase().startsWith("en")) ||
    null;

  // prefer natural-sounding names if available
  const preferredKeywords = ["Google", "Microsoft", "Natural", "Neural"];
  const better = voices.find(
    (v) =>
      v.lang?.toLowerCase().startsWith((target.split("-")[0] || "en").toLowerCase()) &&
      preferredKeywords.some((k) => v.name?.includes(k))
  );
  if (better) voice = better;

  return voice;
}

function getSpeechTuning(lang) {
  // Adjust per language for better clarity
  switch (lang) {
    case "hi":
      return { rate: 0.9, pitch: 1.0 };
    case "ta":
    case "te":
    case "kn":
      return { rate: 0.88, pitch: 1.0 };
    default:
      return { rate: 0.95, pitch: 1.0 };
  }
}

export default function ChatMessage({ message, index, onSuggestionClick }) {
  const isUser = message.sender === "user";
  const { language } = useLanguage();

  const speakText = (rawText) => {
    if (!window.speechSynthesis) {
      alert("Text-to-speech not supported in this browser.");
      return;
    }

    // stop current speech
    window.speechSynthesis.cancel();

    // remove markdown symbols for cleaner speech
    const text = (rawText || "").replace(/[#*`>\-\n]/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechLangMap[language] || "en-US";

    const tuning = getSpeechTuning(language);
    utterance.rate = tuning.rate;
    utterance.pitch = tuning.pitch;
    utterance.volume = 1;

    const chosenVoice = pickBestVoice(language);
    if (chosenVoice) utterance.voice = chosenVoice;

    window.speechSynthesis.speak(utterance);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 10 }}
        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
          isUser
            ? "bg-gradient-to-br from-indigo-500 to-purple-600 shadow-indigo-500/30"
            : "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/30"
        }`}
      >
        {isUser ? <FiUser className="text-white text-sm" /> : <FiCpu className="text-white text-sm" />}
      </motion.div>

      <div className={`max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={isUser ? "chat-bubble-user p-4" : "chat-bubble-bot p-4"}>
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <ReactMarkdown>{message.text}</ReactMarkdown>
          </div>

          {!isUser && (
            <div className="mt-3">
              <button
                onClick={() => speakText(message.text)}
                className="text-xs px-2 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 flex items-center gap-1"
                title="Speak response"
              >
                <FiVolume2 size={12} />
                Speak
              </button>
            </div>
          )}

          {!isUser && message.disclaimer && (
            <div className="flex items-center gap-1.5 mt-2 text-xs text-amber-600 dark:text-amber-400">
              <FiAlertTriangle size={12} />
              <span>{message.disclaimer}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}