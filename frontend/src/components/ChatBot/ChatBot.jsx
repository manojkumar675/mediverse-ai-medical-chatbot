import React from "react";
import { motion } from "framer-motion";
import { FiTrash2, FiMessageCircle } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import { useChat } from "../../hooks/useChat";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

export default function ChatBot() {
  const { language, t } = useLanguage();

  const { messages, isTyping, send, clearChat, messagesEndRef } = useChat(
    language,
    t("chatGreeting")
  );

  const handleSuggestionClick = (suggestion) => {
    send(suggestion);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 mb-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <FiMessageCircle className="text-white text-lg" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 dark:text-white">{t("chatTitle")}</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t("chatSubtitle")} • BERT-Powered
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Online</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={clearChat}
            className="p-2 rounded-xl hover:bg-red-500/10 text-gray-400 hover:text-red-500 transition-colors"
            title="Clear chat"
          >
            <FiTrash2 size={16} />
          </motion.button>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto glass-card p-4 mb-4 space-y-4 scroll-smooth">
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id}
            message={message}
            index={index}
            onSuggestionClick={handleSuggestionClick}
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* IMPORTANT: prop name must be onSend */}
      <ChatInput onSend={send} disabled={isTyping} />
    </div>
  );
}