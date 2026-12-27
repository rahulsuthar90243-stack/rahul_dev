import { FiArrowUp } from "react-icons/fi";

export default function ChatComposer({ value, onChange, onSubmit, disabled }) {
  return (
    <form className="chatbot-composer" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="chatbot-question">
        Ask Kiyut AI
      </label>
      <input
        id="chatbot-question"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ask Kiyut AI anything about Rahul..."
      />
      <button
        className={value.trim() ? "has-text" : ""}
        type="submit"
        aria-label="Send message"
        disabled={!value.trim() || disabled}
      >
        <FiArrowUp />
      </button>
    </form>
  );
}
