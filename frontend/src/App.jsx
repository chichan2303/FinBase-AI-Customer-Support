import ReactMarkdown from "react-markdown";
import { sendMessage } from "./services/api";
import { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Welcome to FinBase. How can I help you today?"
    }
  ]);

  const suggestedQuestions = [
    "What are the fixed deposit benefits?",
    "What are UPI transaction limits?",
    "What are personal loan foreclosure charges?",
    "Which documents are accepted for KYC?"
  ];

  const handleSend = async (e) => {
  e.preventDefault();

  if (!question.trim() || loading) return;

  const userQuestion = question.trim();

  setMessages((prev) => [
    ...prev,
    { role: "user", text: userQuestion }
  ]);

  setQuestion("");
  setLoading(true);
  setError("");

  try {

    const data = await sendMessage(userQuestion);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.answer,
        sources: data.sources || []
      }
    ]);

  } catch (err) {

    setError(err.message);

  } finally {

    setLoading(false);

  }
};

  return (
    <div className="app-container">

      <header className="header">
        <div>
          <h2>FinBase Support</h2>
          <p>AI-powered financial assistance</p>
        </div>
        <span className="online">● Online</span>
      </header>

      <main className="main-content">

        <section className="welcome-section">
          <h1>How can we help you?</h1>
          <p>
            Ask questions about FinBase financial products and services.
          </p>
        </section>

        
        <section className="category-grid">

  <div
    className="category-card"
    onClick={() => setQuestion("What are the fixed deposit benefits?")}
  >
    <h3>🏦 Fixed Deposits</h3>
    <p>Interest rates and maturity</p>
    <span>Ask about Fixed Deposits →</span>
  </div>

  <div
    className="category-card"
    onClick={() => setQuestion("What are the credit card annual fees and benefits?")}
  >
    <h3>💳 Credit Cards</h3>
    <p>Fees and rewards</p>
    <span>Ask about Credit Cards →</span>
  </div>

  <div
    className="category-card"
    onClick={() => setQuestion("What are the personal loan foreclosure charges?")}
  >
    <h3>💰 Personal Loans</h3>
    <p>EMI and foreclosure</p>
    <span>Ask about Personal Loans →</span>
  </div>

  <div
    className="category-card"
    onClick={() => setQuestion("Which documents are accepted for KYC?")}
  >
    <h3>🔐 KYC & Security</h3>
    <p>Verification and fraud</p>
    <span>Ask about KYC →</span>
  </div>

        </section>


        <section className="chat-section">

          <div className="chat-header">
            <h3>🤖 FinBase Assistant</h3>

            <button
              className="clear-button"
              onClick={() =>
                setMessages([
                  {
                    role: "assistant",
                    text: "Hello! Welcome to FinBase. How can I help you today?"
                  }
            ])
          }
        >
          Clear Chat
      </button>
</div>

          <div className="chat-window">

            {messages.map((message, index) => (
  <div
    key={index}
    className={`message ${message.role}`}
  >
    <div className="markdown-content">
      <ReactMarkdown>
        {message.text}
      </ReactMarkdown>
    </div>

    {message.sources && message.sources.length > 0 && (
      <div className="source-list">
        <strong>Sources:</strong>

        {message.sources.map((source, sourceIndex) => (
          <p key={sourceIndex}>
            📄 {source.document} — Page {source.page}
          </p>
        ))}
      </div>
    )}
  </div>
))}

{loading && (
  <div className="message assistant">
    FinBase is thinking...
  </div>
)}

{error && (
  <p className="error-message">{error}</p>
)}

          </div>

          <div className="suggestions">
            {suggestedQuestions.map((item, index) => (
              <button
                key={index}
                onClick={() => setQuestion(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="chat-input">

            <input
              type="text"
              placeholder="Ask your question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />

            <button type="submit" disabled={loading || !question.trim()}>
              {loading ? "Sending..." : "Send"}
            </button>

          </form>

        </section>

      </main>

    </div>
  );
}

export default App;
