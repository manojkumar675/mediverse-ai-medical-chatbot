import React from "react";
import { motion } from "framer-motion";
import { FiHeart, FiGithub } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="glass-card !rounded-none border-x-0 border-b-0 mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>Built with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <FiHeart className="text-red-500" />
            </motion.span>
            <span>using BERT & React</span>
          </div>

          <div className="text-sm text-center text-gray-500 dark:text-gray-500">
            {t("disclaimer")}
          </div>

          <a
            href="https://github.com/manojkumar675"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-500 transition-colors"
          >
            <FiGithub />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </motion.footer>
  );
}