import React from "react";
import { motion } from "framer-motion";
import ChatBot from "../components/ChatBot/ChatBot";
import Footer from "../components/Layout/Footer";

export default function ChatPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <ChatBot />
      </div>
      <Footer />
    </motion.div>
  );
}