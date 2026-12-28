import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import BotAvatar from "./BotAvatar";
import ChatComposer from "./ChatComposer";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import QuickPrompts from "./QuickPrompts";
import WelcomeState from "./WelcomeState";
import { API_ENDPOINTS } from "../config/api";
import "./chatBot.css";

export default function ChatBot() {
  const [homeVisible, setHomeVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const messageId = useRef(0);
  const messagesRef = useRef(null);

  useEffect(() => {
    const homeSection = document.getElementById("home");
    if (!homeSection) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible =
          entry.isIntersecting && entry.intersectionRatio >= 0.5;
        setHomeVisible(isVisible);
        if (!isVisible) setOpen(false);
      },
      { threshold: [0, 0.5, 1] },
    );

    observer.observe(homeSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const messageList = messagesRef.current;
    if (open && messageList) {
      messageList.scrollTo({
        top: messageList.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, open, typing]);

  const sendMessage = async (text) => {
    const cleanText = text.trim();
    if (!cleanText || typing) return;
    const id = ++messageId.current;
    setMessages((current) => [
      ...current,
      { id: `user-${id}`, role: "user", text: cleanText },
    ]);
    setInput("");
    setTyping(true);

    try {
      const response = await fetch(API_ENDPOINTS.chat, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: cleanText }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success || typeof result.answer !== "string") {
        throw new Error(
          typeof result?.message === "string"
            ? result.message
            : `Chat request failed (${response.status})`,
        );
      }

      setMessages((current) => [
        ...current,
        { id: `reply-${id}`, role: "assistant", text: result.answer },
      ]);
    } catch (error) {
      const isNetworkError = error instanceof TypeError;
      setMessages((current) => [
        ...current,
        {
          id: `reply-${id}`,
          role: "assistant",
          text: isNetworkError
            ? "I couldn't reach the answer service. Please try again in a moment."
            : error.message,
        },
      ]);
      console.error("Chat request failed:", error);
    } finally {
      setTyping(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  if (!homeVisible) return null;

  return (
    <div className="chatbot-root">
      {open && (
        <section className="chatbot-panel" aria-label="Kiyut AI chat">
          <ChatHeader
            onClose={() => setOpen(false)}
            onMinimize={() => setOpen(false)}
          />
          {messages.length === 0 ? (
            <WelcomeState />
          ) : (
            <ChatMessages
              containerRef={messagesRef}
              messages={messages}
              onLink={() => setOpen(false)}
              typing={typing}
            />
          )}
          {messages.length > 0 && typing && (
            <div className="chatbot-typing-accessible" aria-live="polite">
              Kiyut is typing
            </div>
          )}
          <QuickPrompts onSelect={sendMessage} disabled={typing} />
          <ChatComposer
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            disabled={typing}
          />
        </section>
      )}
      <button
        className={`chatbot-launcher${open ? " chatbot-launcher--open" : ""}`}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close Kiyut AI chat" : "Ask Kiyut AI"}
      >
        {open ? (
          <FiX />
        ) : (
          <>
            <BotAvatar small />
            <span>Ask Kiyut AI</span>
            <i />
          </>
        )}
      </button>
    </div>
  );
}
