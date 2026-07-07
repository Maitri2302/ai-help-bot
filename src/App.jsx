import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import MessageBubble from "./components/MessageBubble.jsx";

const API_BASE = import.meta.env.VITE_API_BASE || "";

export default function App() {
  const [services, setServices] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      tokenNumber: "A-001",
      text: "Welcome to Nagrik Desk. Ask me about Aadhaar, PAN, passports, RTI, ration cards, and more — I'll pull the exact steps for you.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const tokenCounter = useRef(1);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/services`)
      .then((res) => res.json())
      .then(setServices)
      .catch(() => setServices([]));
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function nextToken() {
    tokenCounter.current += 1;
    return `A-${String(tokenCounter.current).padStart(3, "0")}`;
  }

  async function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          tokenNumber: nextToken(),
          text: res.ok ? data.reply : data.error || "Something went wrong.",
          sources: data.sources,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          tokenNumber: nextToken(),
          text: "I couldn't reach the server. Is the backend running on port 5000?",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handlePickService(service) {
    sendMessage(`How do I apply for a ${service.title}?`);
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">NG</span>
          <div>
            <h1>Nagrik Desk</h1>
            <p>AI Help Bot for Public Service Information Retrieval</p>
          </div>
        </div>
        <span className="status-pill">
          <span className="status-dot" /> Gemini-powered
        </span>
      </header>

      <div className="app-body">
        <Sidebar
          services={services}
          onPick={handlePickService}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <main className="chat-panel">
          <div className="chat-scroll" ref={scrollRef}>
            {messages.map((m, i) => (
              <MessageBubble key={i} message={m} />
            ))}
            {loading && (
              <div className="message-row from-bot">
                <span className="token-badge">…</span>
                <div className="bubble bubble-bot typing">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              </div>
            )}
          </div>

          <form
            className="chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about a document, scheme, or process…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={loading}>
              Send
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
