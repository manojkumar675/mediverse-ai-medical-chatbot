import React from "react";
import { motion } from "framer-motion";
import { FiMessageCircle, FiTrash2 } from "react-icons/fi";

export default function Sidebar({ chatHistory = [], onSelectChat, onClearHistory }) {
  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-72 h-full glass-card !rounded-l-none p-4 flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
          Chat History
        </h3>
        {chatHistory.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClearHistory}
            className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400"
          >
            <FiTrash2 size={14} />
          </motion.button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {chatHistory.length === 0 ? (
          <div className="text-center text-gray-400 dark:text-gray-600 text-sm py-8">
            <FiMessageCircle className="mx-auto text-3xl mb-2 opacity-50" />
            <p>No chat history yet</p>
            <p className="text-xs mt-1">Start a conversation!</p>
          </div>
        ) : (
          chatHistory.map((chat, index) => (
            <motion.button
              key={index}
              whileHover={{ x: 4 }}
              onClick={() => onSelectChat(index)}
              className="w-full text-left p-3 rounded-xl hover:bg-indigo-500/10 transition-colors text-sm text-gray-700 dark:text-gray-300 truncate"
            >
              <div className="flex items-center gap-2">
                <FiMessageCircle className="text-indigo-500 flex-shrink-0" />
                <span className="truncate">{chat.preview}</span>
              </div>
              <span className="text-xs text-gray-400 mt-1 block">{chat.time}</span>
            </motion.button>
          ))
        )}
      </div>
    </motion.aside>
  );
}