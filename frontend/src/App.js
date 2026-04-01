import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Layout/Navbar";
import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";
import HospitalPage from "./pages/HospitalPage";
import SymptomPage from "./pages/SymptomPage";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen gradient-bg transition-colors duration-500">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/hospitals" element={<HospitalPage />} />
                <Route path="/symptoms" element={<SymptomPage />} />
              </Routes>
            </main>
            <Toaster
              position="top-right"
              toastOptions={{
                className:
                  "glass-card !bg-white/90 dark:!bg-gray-800/90 !text-gray-800 dark:!text-white",
                duration: 3000,
              }}
            />
          </div>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;