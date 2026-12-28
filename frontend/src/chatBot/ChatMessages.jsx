import BotAvatar from "./BotAvatar";

function InlineText({ text }) {
  const tokens = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s),.;!?]+)/g);

  return tokens.map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return <strong key={index}>{token.slice(2, -2)}</strong>;
    }
    if (/^https?:\/\//i.test(token)) {
      return (
        <a key={index} href={token} target="_blank" rel="noopener noreferrer">
          {token}
        </a>
      );
    }
    return token;
  });
}

function FormattedAnswer({ text }) {
  const blocks = [];
  let listItems = [];
  const normalizedText = text
    .replace(/^\*\s+(?=\*\*)/, "- ")
    .replace(/\s+\*\s+(?=\*\*)/g, "\n- ");
  const flushList = () => {
    if (listItems.length) {
      blocks.push({ type: "list", items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of normalizedText.split(/\r?\n/)) {
    const line = rawLine.trim();
    const item = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);
    if (item) {
      listItems.push(item[1]);
      continue;
    }

    flushList();
    if (line) blocks.push({ type: "paragraph", text: line.replace(/^#{1,6}\s+/, "") });
  }
  flushList();

  return blocks.map((block, index) => (
    block.type === "list" ? (
      <ul key={index}>
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}><InlineText text={item} /></li>
        ))}
      </ul>
    ) : (
      <p key={index}><InlineText text={block.text} /></p>
    )
  ));
}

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
            {message.role === "assistant"
              ? <FormattedAnswer text={message.text} />
              : <p>{message.text}</p>}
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
