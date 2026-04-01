import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiX, FiActivity, FiAlertTriangle, FiLoader, FiTrash2 } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import { analyzeSymptoms } from "../../utils/api";
import GlassCard from "../UI/GlassCard";
import AnimatedButton from "../UI/AnimatedButton";

const COMMON_SYMPTOMS = [
  "headache", "fever", "cough", "fatigue", "nausea",
  "sore throat", "body aches", "shortness of breath",
  "dizziness", "chest pain", "diarrhea", "vomiting",
  "runny nose", "joint pain", "blurred vision",
  "stomach pain", "skin rash", "muscle weakness",
];

export default function SymptomChecker() {
  const { language, t } = useLanguage();
  const [symptoms, setSymptoms] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const addSymptom = (symptom) => {
    const s = symptom.trim().toLowerCase();
    if (s && !symptoms.includes(s)) {
      setSymptoms((prev) => [...prev, s]);
      setInputValue("");
    }
  };

  const removeSymptom = (symptom) => {
    setSymptoms((prev) => prev.filter((s) => s !== symptom));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSymptom(inputValue);
    }
  };

  const handleAnalyze = async () => {
    if (symptoms.length === 0) return;
    setLoading(true);
    try {
      const result = await analyzeSymptoms(symptoms, language);
      setResults(result);
    } catch (error) {
      console.error("Analysis error:", error);
    }
    setLoading(false);
  };

  const clearAll = () => {
    setSymptoms([]);
    setResults(null);
  };

  const severityColors = {
    low: { bg: "bg-emerald-500/10", text: "text-emerald-500", label: "Low" },
    medium: { bg: "bg-amber-500/10", text: "text-amber-500", label: "Medium" },
    high: { bg: "bg-orange-500/10", text: "text-orange-500", label: "High" },
    critical: { bg: "bg-red-500/10", text: "text-red-500", label: "Critical" },
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Input Section */}
      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
            <FiActivity className="text-white text-lg" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 dark:text-white">{t("symptomChecker")}</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Add your symptoms for AI-powered analysis
            </p>
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("enterSymptom")}
            className="flex-1 px-4 py-3 rounded-xl bg-gray-100/50 dark:bg-gray-800/50 text-gray-800 dark:text-white placeholder-gray-400 border border-gray-200/50 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          />
          <AnimatedButton onClick={() => addSymptom(inputValue)} icon={<FiPlus />}>
            {t("addSymptom")}
          </AnimatedButton>
        </div>

        {/* Common Symptoms Quick-Add */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
            Common symptoms (click to add):
          </p>
          <div className="flex flex-wrap gap-2">
            {COMMON_SYMPTOMS.map((symptom) => (
              <motion.button
                key={symptom}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addSymptom(symptom)}
                disabled={symptoms.includes(symptom)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  symptoms.includes(symptom)
                    ? "bg-indigo-500/20 text-indigo-500 border-indigo-500/30 opacity-50"
                    : "border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-400 hover:bg-indigo-500/10 hover:text-indigo-500 hover:border-indigo-500/30"
                }`}
              >
                {symptom}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Selected Symptoms */}
        <AnimatePresence>
          {symptoms.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Selected symptoms ({symptoms.length}):
                </p>
                <button
                  onClick={clearAll}
                  className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1"
                >
                  <FiTrash2 size={12} />
                  {t("clear")}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom) => (
                  <motion.span
                    key={symptom}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm"
                  >
                    {symptom}
                    <button
                      onClick={() => removeSymptom(symptom)}
                      className="hover:text-red-500 transition-colors"
                    >
                      <FiX size={14} />
                    </button>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analyze Button */}
        <AnimatedButton
          onClick={handleAnalyze}
          disabled={symptoms.length === 0 || loading}
          variant="primary"
          size="lg"
          className="w-full"
          icon={loading ? <FiLoader className="animate-spin" /> : <FiActivity />}
        >
          {loading ? t("loading") : t("analyzeSymptoms")}
        </AnimatedButton>
      </GlassCard>

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Severity Banner */}
            <GlassCard delay={0.1}>
              <div className={`flex items-center gap-3 p-3 rounded-xl ${severityColors[results.severity]?.bg}`}>
                <FiAlertTriangle className={`text-2xl ${severityColors[results.severity]?.text}`} />
                <div>
                  <p className={`font-bold ${severityColors[results.severity]?.text}`}>
                    {t("severity")}: {severityColors[results.severity]?.label}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {results.recommendation}
                  </p>
                </div>
              </div>
            </GlassCard>

            {/* Conditions */}
            <GlassCard delay={0.2}>
              <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <FiActivity className="text-indigo-500" />
                {t("possibleConditions")}
              </h3>

              <div className="space-y-3">
                {results.possible_conditions?.map((condition, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-200/30 dark:border-gray-700/30"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-800 dark:text-white">
                        {condition.name}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${severityColors[condition.severity]?.bg} ${severityColors[condition.severity]?.text}`}>
                          {condition.severity}
                        </span>
                        <span className="text-sm font-bold text-indigo-500">
                          {condition.match_percentage}%
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {condition.description}
                    </p>

                    {/* Match Progress Bar */}
                    <div className="w-full bg-gray-200/50 dark:bg-gray-700/50 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${condition.match_percentage}%` }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                        className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-2 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20"
            >
              <FiAlertTriangle className="text-amber-500 flex-shrink-0" />
              <p className="text-sm text-amber-700 dark:text-amber-400">
                {results.disclaimer || t("disclaimer")}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}