import KiyutMascot from "./KiyutMascot";

export default function WelcomeState() {
  return (
    <div className="chatbot-welcome">
      <KiyutMascot size="welcome" waving />
      <p>Hii! I'm Kiyut 👋</p>
      <span>Want to know what Rahul can build?</span>
    </div>
  );
}
