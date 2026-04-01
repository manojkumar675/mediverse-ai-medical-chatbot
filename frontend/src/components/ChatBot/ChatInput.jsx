import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiSend, FiMic, FiMicOff } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

const speechLangMap = {
  en: "en-US",
  te: "te-IN",
  kn: "kn-IN",
  ta: "ta-IN",
  hi: "hi-IN",
};

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = speechLangMap[language] || "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      inputRef.current?.focus();
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [language]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim() || disabled) return;
    if (typeof onSend !== "function") {
      console.error("ChatInput error: onSend is not a function");
      return;
    }

    onSend(text.trim());
    setText("");
    inputRef.current?.focus();
  };

  const toggleListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      alert("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      recognition.lang = speechLangMap[language] || "en-US";
      recognition.start();
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      onSubmit={handleSubmit}
      className="glass-card p-3 flex items-center gap-3"
    >
      <div className="flex-1">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) handleSubmit(e);
          }}
          placeholder={t("typeMessage")}
          disabled={disabled}
          className="w-full px-4 py-3 rounded-xl bg-gray-100/50 dark:bg-gray-800/50 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border border-gray-200/50 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-300 disabled:opacity-50"
        />
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={toggleListening}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
          isListening
            ? "bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse"
            : "bg-gray-200/70 dark:bg-gray-700/70 text-gray-700 dark:text-gray-200"
        }`}
        title={isListening ? "Stop listening" : "Start voice input"}
      >
        {isListening ? <FiMicOff size={18} /> : <FiMic size={18} />}
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        type="submit"
        disabled={!text.trim() || disabled}
        className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:shadow-none"
        title="Send"
      >
        <FiSend size={18} />
      </motion.button>
    </motion.form>
  );
}