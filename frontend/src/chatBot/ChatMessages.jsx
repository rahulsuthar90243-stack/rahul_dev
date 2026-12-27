import BotAvatar from "./BotAvatar";

export default function ChatMessages({
  messages,
  onLink,
  typing,
  containerRef,
}) {
  return (
    <div className="chatbot-messages" ref={containerRef} aria-live="polite">
      {messages.map((message) => (
        <div
          className={`chatbot-message-row${message.role === "user" ? " is-user" : ""}`}
          key={message.id}
        >
          {message.role === "assistant" && <BotAvatar small />}
          <div
            className={`chatbot-bubble${message.role === "user" ? " chatbot-bubble--user" : ""}`}
          >
            <p>{message.text}</p>
            {message.link && (
              <a
                className="chatbot-inline-link"
                href={message.link}
                onClick={onLink}
              >
                {message.linkLabel || "Explore more"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      ))}
      {typing && (
        <div className="chatbot-message-row">
          <BotAvatar small />
          <div
            className="chatbot-typing"
            role="status"
            aria-label="Kiyut is typing"
          >
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
    </div>
  );
}
