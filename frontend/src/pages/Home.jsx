import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiMessageCircle,
  FiMapPin,
  FiActivity,
  FiGlobe,
  FiArrowRight,
  FiShield,
  FiZap,
  FiHeart,
} from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import HeroScene from "../components/ThreeD/HeroScene";
import GlassCard from "../components/UI/GlassCard";
import AnimatedButton from "../components/UI/AnimatedButton";
import Footer from "../components/Layout/Footer";

export default function Home() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <FiMessageCircle className="text-2xl" />,
      title: t("featureChat"),
      description: t("featureChatDesc"),
      color: "from-indigo-500 to-purple-500",
      shadow: "shadow-indigo-500/30",
      link: "/chat",
    },
    {
      icon: <FiMapPin className="text-2xl" />,
      title: t("featureHospital"),
      description: t("featureHospitalDesc"),
      color: "from-emerald-500 to-teal-500",
      shadow: "shadow-emerald-500/30",
      link: "/hospitals",
    },
    {
      icon: <FiActivity className="text-2xl" />,
      title: t("featureSymptom"),
      description: t("featureSymptomDesc"),
      color: "from-pink-500 to-rose-500",
      shadow: "shadow-pink-500/30",
      link: "/symptoms",
    },
    {
      icon: <FiGlobe className="text-2xl" />,
      title: t("featureMultilingual"),
      description: t("featureMultilingualDesc"),
      color: "from-amber-500 to-orange-500",
      shadow: "shadow-amber-500/30",
      link: "/chat",
    },
  ];

  const stats = [
    { label: "Languages", value: "5+", icon: <FiGlobe /> },
    { label: "Medical Topics", value: "50+", icon: <FiHeart /> },
    { label: "Powered By", value: "BERT", icon: <FiZap /> },
    { label: "Data Privacy", value: "100%", icon: <FiShield /> },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <HeroScene />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-sm"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-gray-700 dark:text-gray-300">
                🧬 BERT-Powered Medical AI
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">{t("heroTitle")}</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              {t("heroSubtitle")}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/chat">
                <AnimatedButton size="lg" icon={<FiMessageCircle />}>
                  {t("getStarted")}
                  <FiArrowRight className="ml-1" />
                </AnimatedButton>
              </Link>
              <Link to="/symptoms">
                <AnimatedButton variant="secondary" size="lg" icon={<FiActivity />}>
                  {t("symptomChecker")}
                </AnimatedButton>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="glass-card p-4 text-center"
              >
                <div className="text-indigo-500 mb-1 flex justify-center">{stat.icon}</div>
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-gray-400/30 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 bg-indigo-500 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="gradient-text">{t("features")}</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Explore our powerful AI-driven healthcare tools designed to make medical information accessible to everyone.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <GlassCard delay={index * 0.1} className="h-full group">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} ${feature.shadow} shadow-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="flex items-center gap-1 mt-4 text-sm font-medium text-indigo-500 group-hover:gap-2 transition-all">
                    <span>Explore</span>
                    <FiArrowRight />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <GlassCard>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold gradient-text mb-2">Tech Stack</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Built with cutting-edge technologies
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: "Bio-BERT", desc: "Medical NLP", emoji: "🧠" },
                { name: "React", desc: "Frontend", emoji: "⚛️" },
                { name: "FastAPI", desc: "Backend", emoji: "⚡" },
                { name: "Three.js", desc: "3D Graphics", emoji: "🎨" },
                { name: "Leaflet", desc: "Maps", emoji: "🗺️" },
                { name: "Tailwind", desc: "Styling", emoji: "💅" },
                { name: "Python", desc: "AI/ML", emoji: "🐍" },
                { name: "OSM", desc: "Map Data", emoji: "🌍" },
              ].map((tech, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="text-center p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-200/20 dark:border-gray-700/20"
                >
                  <div className="text-3xl mb-2">{tech.emoji}</div>
                  <div className="font-bold text-sm text-gray-800 dark:text-white">
                    {tech.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {tech.desc}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <GlassCard className="text-center py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">
                <span className="gradient-text">Ready to Get Started?</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-lg mx-auto">
                Start chatting with our AI medical assistant or find hospitals near you. Available in 5 languages.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/chat">
                  <AnimatedButton size="lg" icon={<FiMessageCircle />}>
                    Start Chatting
                    <FiArrowRight className="ml-1" />
                  </AnimatedButton>
                </Link>
                <Link to="/hospitals">
                  <AnimatedButton variant="secondary" size="lg" icon={<FiMapPin />}>
                    Find Hospitals
                  </AnimatedButton>
                </Link>
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </div>
  );
}