import React from "react";
import { motion } from "framer-motion";
import { FiCpu } from "react-icons/fi";

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex gap-3"
    >
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
        <FiCpu className="text-white text-sm" />
      </div>

      <div className="chat-bubble-bot px-5 py-4">
        <div className="flex items-center gap-1.5">
          <div className="typing-dot w-2.5 h-2.5 bg-indigo-500 rounded-full" />
          <div className="typing-dot w-2.5 h-2.5 bg-purple-500 rounded-full" />
          <div className="typing-dot w-2.5 h-2.5 bg-pink-500 rounded-full" />
        </div>
      </div>
    </motion.div>
  );
}