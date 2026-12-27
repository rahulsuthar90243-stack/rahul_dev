import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import BotAvatar from "./BotAvatar";
import ChatComposer from "./ChatComposer";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import QuickPrompts from "./QuickPrompts";
import WelcomeState from "./WelcomeState";
import "./chatBot.css";

function getReply(question) {
  const query = question.toLowerCase();
  if (/contact|hire|role|email|reach/.test(query))
    return {
      text: "Rahul is open to Full Stack Developer and automation opportunities. You can get in touch through the contact section.",
      link: "#contact",
      linkLabel: "Contact Rahul",
    };
  if (/stack|technolog|skill|language/.test(query))
    return {
      text: "Rahul works with React, JavaScript, Tailwind CSS, Node.js, Express, MongoDB, Python, FastAPI, Docker, Git, and n8n.",
      link: "#skills",
      linkLabel: "See the tech stack",
    };
  if (/project|work|build|app|automation|ai/.test(query))
    return {
      text: "Rahul builds full stack web apps and practical AI automations. Projects include Knowva AI, a document Q&A assistant, Axiora, and APIForge.",
      link: "#projects",
      linkLabel: "Explore projects",
    };
  if (/about|experience|who/.test(query))
    return {
      text: "Rahul Suthar is a full stack developer with hands-on automation experience. He builds web apps and AI workflows that solve practical problems.",
      link: "#about",
      linkLabel: "About Rahul",
    };
  return {
    text: "I can help you explore Rahul's projects, tech stack, background, or contact details. What would you like to know?",
  };
}

export default function ChatBot() {
  const [homeVisible, setHomeVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const messageId = useRef(0);
  const messagesRef = useRef(null);
  const replyTimer = useRef(null);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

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

  const sendMessage = (text) => {
    const cleanText = text.trim();
    if (!cleanText || typing) return;
    const id = ++messageId.current;
    setMessages((current) => [
      ...current,
      { id: `user-${id}`, role: "user", text: cleanText },
    ]);
    setInput("");
    setTyping(true);
    replyTimer.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: `reply-${id}`, role: "assistant", ...getReply(cleanText) },
      ]);
      setTyping(false);
    }, 650);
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
