import React from "react";
import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", hover = true, delay = 0, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`
        glass-card p-6 transition-all duration-300
        hover:shadow-2xl hover:shadow-indigo-500/10
        dark:hover:shadow-indigo-500/20
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}