import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiNavigation, FiLoader } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import { useGeolocation } from "../../hooks/useGeolocation";
import { findNearbyHospitals } from "../../utils/api";
import HospitalCard from "./HospitalCard";
import MapView from "./MapView";
import AnimatedButton from "../UI/AnimatedButton";

export default function HospitalFinder() {
  const { t } = useLanguage();
  const { location, error: geoError, loading: geoLoading, refresh } = useGeolocation();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [radius, setRadius] = useState(5000);
  const [searched, setSearched] = useState(false);
  const [viewMode, setViewMode] = useState("both"); // "map", "list", "both"

  const searchHospitals = async () => {
    if (!location) return;
    setLoading(true);
    try {
      const result = await findNearbyHospitals(
        location.latitude,
        location.longitude,
        radius
      );
      setHospitals(result.hospitals || []);
      setSearched(true);
    } catch (err) {
      console.error("Search error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (location && !searched) {
      searchHospitals();
    }
  }, [location]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Location Status */}
          <div className="flex items-center gap-2 text-sm">
            <FiNavigation className="text-indigo-500" />
            {geoLoading ? (
              <span className="text-gray-500 dark:text-gray-400">Getting location...</span>
            ) : geoError ? (
              <span className="text-amber-500">Using default location (Hyderabad)</span>
            ) : (
              <span className="text-emerald-500 dark:text-emerald-400">
                📍 {location?.latitude.toFixed(4)}, {location?.longitude.toFixed(4)}
              </span>
            )}
          </div>

          {/* Radius Selector */}
          <div className="flex items-center gap-3 flex-1">
            <label className="text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">
              {t("searchRadius")}:
            </label>
            <input
              type="range"
              min="1000"
              max="20000"
              step="1000"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="flex-1 accent-indigo-500"
            />
            <span className="text-sm font-bold text-indigo-500 min-w-[50px]">
              {radius / 1000} km
            </span>
          </div>

          {/* Search Button */}
          <AnimatedButton
            onClick={searchHospitals}
            disabled={loading || !location}
            icon={loading ? <FiLoader className="animate-spin" /> : <FiSearch />}
          >
            {loading ? t("loading") : t("findHospitals")}
          </AnimatedButton>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 mt-4 justify-center">
          {["both", "map", "list"].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                viewMode === mode
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results */}
      <div className={`grid gap-6 ${viewMode === "both" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
        {/* Map */}
        {(viewMode === "both" || viewMode === "map") && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-4 h-[500px] overflow-hidden"
          >
            {location && (
              <MapView
                center={[location.latitude, location.longitude]}
                hospitals={hospitals}
                radius={radius}
              />
            )}
          </motion.div>
        )}

        {/* Hospital List */}
        {(viewMode === "both" || viewMode === "list") && (
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <FiLoader className="text-4xl text-indigo-500 animate-spin mb-4" />
                <p className="text-gray-500 dark:text-gray-400">{t("loading")}</p>
              </div>
            ) : hospitals.length === 0 && searched ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-3">🏥</p>
                <p className="text-gray-500 dark:text-gray-400">{t("noHospitals")}</p>
                <p className="text-xs text-gray-400 mt-1">Try increasing the search radius</p>
              </div>
            ) : (
              hospitals.map((hospital, index) => (
                <HospitalCard key={hospital.id} hospital={hospital} index={index} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}