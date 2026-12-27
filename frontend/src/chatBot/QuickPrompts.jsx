const prompts = [
  { label: "🛠️ Tech stack", question: "What technologies does Rahul use?" },
  { label: "🚀 Projects", question: "Tell me about Rahul's projects." },
  { label: "💼 Hire Rahul", question: "How can I contact Rahul about a role?" },
];

export default function QuickPrompts({ onSelect, disabled }) {
  return (
    <nav className="chatbot-prompts" aria-label="Suggested questions">
      {prompts.map((prompt) => (
        <button
          type="button"
          key={prompt.label}
          disabled={disabled}
          onClick={() => onSelect(prompt.question)}
        >
          {prompt.label}
        </button>
      ))}
    </nav>
  );
}
