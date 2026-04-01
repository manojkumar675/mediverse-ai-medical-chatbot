import React from "react";
import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import HospitalFinder from "../components/HospitalFinder/HospitalFinder";
import Footer from "../components/Layout/Footer";

export default function HospitalPage() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
            <FiMapPin className="text-indigo-500" />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              OpenStreetMap Powered
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="gradient-text">{t("hospitalTitle")}</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {t("hospitalSubtitle")}
          </p>
        </motion.div>

        <HospitalFinder />
      </div>
      <Footer />
    </motion.div>
  );
}