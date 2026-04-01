import React from "react";
import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiGlobe, FiAlertCircle, FiNavigation } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

export default function HospitalCard({ hospital, index }) {
  const { t } = useLanguage();

  const openDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}`;
    window.open(url, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ x: 4, scale: 1.01 }}
      className="glass-card p-4 cursor-pointer group"
      onClick={openDirections}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-800 dark:text-white truncate">
              {hospital.name}
            </h3>
            {hospital.emergency && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 text-xs font-medium flex-shrink-0">
                <FiAlertCircle size={10} />
                {t("emergency")}
              </span>
            )}
          </div>

          {hospital.address && (
            <div className="flex items-center gap-1.5 mt-1.5 text-sm text-gray-500 dark:text-gray-400">
              <FiMapPin size={12} className="flex-shrink-0" />
              <span className="truncate">{hospital.address}</span>
            </div>
          )}

          <div className="flex items-center gap-4 mt-2">
            {hospital.distance && (
              <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                📍 {hospital.distance} {t("km")}
              </span>
            )}

            {hospital.phone && (
              <a
                href={`tel:${hospital.phone}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <FiPhone size={10} />
                {hospital.phone}
              </a>
            )}

            {hospital.website && (
              <a
                href={hospital.website}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
              >
                <FiGlobe size={10} />
                {t("website")}
              </a>
            )}
          </div>
        </div>

        <motion.div
          whileHover={{ scale: 1.2 }}
          className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
        >
          <FiNavigation size={16} />
        </motion.div>
      </div>
    </motion.div>
  );
}