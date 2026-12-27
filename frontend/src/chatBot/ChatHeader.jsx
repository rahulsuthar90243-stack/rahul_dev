import { FiMinus, FiX } from "react-icons/fi";
import BotAvatar from "./BotAvatar";

export default function ChatHeader({ onClose, onMinimize }) {
  return (
    <header className="chatbot-header">
      <BotAvatar />
      <div className="chatbot-identity">
        <div className="chatbot-name">Kiyut AI ✨</div>
        <p>Rahul's little helper</p>
      </div>
      <div className="chatbot-header-actions">
        <button type="button" onClick={onMinimize} aria-label="Collapse chat">
          <FiMinus />
        </button>
        <button type="button" onClick={onClose} aria-label="Close chat">
          <FiX />
        </button>
      </div>
    </header>
  );
}
