import KiyutMascot from "./KiyutMascot";

export default function BotAvatar({ small = false }) {
  return (
    <span
      className={`chatbot-avatar${small ? " chatbot-avatar--small" : ""}`}
      aria-hidden="true"
    >
      <KiyutMascot size="avatar" />
    </span>
  );
}
