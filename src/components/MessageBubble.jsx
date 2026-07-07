export default function MessageBubble({ message }) {
  const { role, text, sources, tokenNumber } = message;
  const isBot = role === "bot";

  return (
    <div className={`message-row ${isBot ? "from-bot" : "from-user"}`}>
      {isBot && <span className="token-badge">TOKEN {tokenNumber}</span>}
      <div className={`bubble ${isBot ? "bubble-bot" : "bubble-user"}`}>
        <p>{text}</p>
        {sources && sources.length > 0 && (
          <div className="sources">
            <span className="sources-label">Referenced counters</span>
            <ul>
              {sources.map((s, i) => (
                <li key={i}>
                  <a href={s.officialLink} target="_blank" rel="noreferrer">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
