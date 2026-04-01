import { useState, useCallback, useRef, useEffect } from "react";
import { sendMessage } from "../utils/api";

export function useChat(language = "en", greeting = "") {
  const getGreeting = useCallback(
    () => greeting || "Hello! I'm MedBot AI 🤖 How can I help you with your health today?",
    [greeting]
  );

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: getGreeting(),
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // ✅ Update greeting when language changes (only if chat has just initial message)
  useEffect(() => {
    setMessages((prev) => {
      if (
        prev.length === 1 &&
        prev[0].sender === "bot"
      ) {
        return [
          {
            ...prev[0],
            text: getGreeting(),
            timestamp: new Date(),
          },
        ];
      }
      return prev;
    });
  }, [language, getGreeting]);

  const send = useCallback(
    async (text) => {
      if (!text.trim()) return;

      const userMessage = {
        id: Date.now(),
        text: text.trim(),
        sender: "user",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      try {
        const response = await sendMessage(text, language);

        const botMessage = {
          id: Date.now() + 1,
          text: response.response,
          sender: "bot",
          timestamp: new Date(),
          intent: response.intent,
          confidence: response.confidence,
          suggestions: response.suggestions || [],
          disclaimer: response.disclaimer,
        };

        setTimeout(() => {
          setMessages((prev) => [...prev, botMessage]);
          setIsTyping(false);
        }, 800 + Math.random() * 1200);
      } catch (error) {
        const errorMessage = {
          id: Date.now() + 1,
          text: "Sorry, I encountered an error. Please try again.",
          sender: "bot",
          timestamp: new Date(),
          intent: "error",
          confidence: 0,
        };
        setMessages((prev) => [...prev, errorMessage]);
        setIsTyping(false);
      }
    },
    [language]
  );

  const clearChat = useCallback(() => {
    setMessages([
      {
        id: Date.now(),
        text: getGreeting(),
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
  }, [getGreeting]);

  return { messages, isTyping, send, clearChat, messagesEndRef };
}